import { Body, Controller, Delete, Get, HttpCode, Inject, Injectable, Module, NotFoundException, Param, ParseUUIDPipe, Post, Query, UseGuards } from '@nestjs/common';
import { and, count, desc, eq, gt } from 'drizzle-orm';
import { LEAD_STATUSES, LeadRequest, LeadUpdate, type LeadStatus } from '@klyr/contracts';
import { config } from '../config.js';
import { RateLimit } from '../common/rate-limit.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { DB, type Db } from '../db/db.module.js';
import { auditLog, leads, users } from '../db/schema.js';
import { Auth, AuthGuard, type AuthContext } from '../identity/auth.guard.js';
import { MAILER, type Mailer } from '../identity/mailer.js';
import { Roles, RolesGuard } from '../identity/roles.guard.js';

const SIGN = 'Klyr Realty Inc., Brokerage';
const INTENT = { buy: 'buying a home', sell: 'selling a home', sell_buy: 'selling and buying', rent: 'renting a home', lease: 'leasing out a home' } as const;
const DAY = 86_400_000;

@Injectable()
export class LeadsService {
  constructor(@Inject(DB) private readonly db: Db, @Inject(MAILER) private readonly mailer: Mailer) {}

  /** A request from the marketing site. Bots that fill the hidden field get the same answer and nothing is kept. */
  async create(input: LeadRequest) {
    const b = LeadRequest.parse(input);
    if (b.website) return { received: true };
    // The same person pressing the button twice is one lead, not two.
    const [recent] = await this.db.select({ id: leads.id }).from(leads)
      .where(and(eq(leads.email, b.email), eq(leads.intent, b.intent), gt(leads.createdAt, new Date(Date.now() - DAY)))).limit(1);
    if (recent) return { received: true };
    const [lead] = await this.db.insert(leads).values({
      name: b.name, email: b.email, phone: b.phone, intent: b.intent, area: b.area, timeline: b.timeline, message: b.message,
      marketingConsentAt: b.marketingConsent ? new Date() : null, source: b.source, utm: b.utm ?? null,
    }).returning();
    await this.mailer.send({
      to: b.email, subject: 'We got your details · Klyr',
      text: `Hi ${b.name.split(' ')[0]},\n\nThanks for asking about ${INTENT[b.intent]}. A licensed Klyr agent will reply within one business day.\n\nWe use your details only to answer this request. To have them removed, reply to this email.\n\n${SIGN}`,
    });
    if (config.leadsInbox) {
      await this.mailer.send({
        to: config.leadsInbox, subject: `New lead · ${INTENT[b.intent]}${b.area ? ` · ${b.area}` : ''}`,
        text: `${b.name} asked about ${INTENT[b.intent]}. Open Klyr Admin → Leads to reply.\n\nLead ${lead!.id}`,
      });
    }
    return { received: true };
  }

  async list(status?: LeadStatus) {
    const rows = await this.db.select({ l: leads, handler: users.legalName }).from(leads).leftJoin(users, eq(users.id, leads.handledBy))
      .where(status ? eq(leads.status, status) : undefined).orderBy(desc(leads.createdAt)).limit(200);
    const counts = await this.db.select({ status: leads.status, n: count() }).from(leads).groupBy(leads.status);
    return {
      counts: Object.fromEntries(LEAD_STATUSES.map(s => [s, Number(counts.find(c => c.status === s)?.n ?? 0)])) as Record<LeadStatus, number>,
      leads: rows.map(({ l, handler }) => ({ ...l, marketingConsent: !!l.marketingConsentAt, handledByName: handler })),
    };
  }

  async update(adminId: string, id: string, b: LeadUpdate) {
    const [row] = await this.db.update(leads).set({ status: b.status, note: b.note ?? null, handledBy: adminId, handledAt: new Date() }).where(eq(leads.id, id)).returning({ id: leads.id });
    if (!row) throw new NotFoundException();
    await this.db.insert(auditLog).values({ actorId: adminId, action: 'lead_update', entity: 'lead', entityId: id, data: { status: b.status } });
    return this.list();
  }

  /** Removes a lead for good: the person asked, or it's spam. The audit log keeps that it happened, not who they were. */
  async remove(adminId: string, id: string) {
    const [row] = await this.db.delete(leads).where(eq(leads.id, id)).returning({ id: leads.id });
    if (!row) throw new NotFoundException();
    await this.db.insert(auditLog).values({ actorId: adminId, action: 'lead_delete', entity: 'lead', entityId: id });
    return this.list();
  }

}

@Controller('leads')
class LeadsController {
  constructor(@Inject(LeadsService) private readonly leadsService: LeadsService) {}
  @Post() @RateLimit('lead') @HttpCode(202) create(@Body(new ZodPipe(LeadRequest)) b: LeadRequest) { return this.leadsService.create(b); }
}

@UseGuards(AuthGuard, RolesGuard)
@Roles('broker_of_record', 'ops', 'admin')
@Controller('admin/leads')
class LeadsAdminController {
  constructor(@Inject(LeadsService) private readonly leadsService: LeadsService) {}
  @Get() list(@Query('status') status?: string) { return this.leadsService.list(LEAD_STATUSES.find(s => s === status)); }
  @Post(':id') @HttpCode(200) update(@Auth() a: AuthContext, @Param('id', ParseUUIDPipe) id: string, @Body(new ZodPipe(LeadUpdate)) b: LeadUpdate) { return this.leadsService.update(a.userId, id, b); }
  @Delete(':id') remove(@Auth() a: AuthContext, @Param('id', ParseUUIDPipe) id: string) { return this.leadsService.remove(a.userId, id); }
}

@Module({ controllers: [LeadsController, LeadsAdminController], providers: [LeadsService], exports: [LeadsService] })
export class LeadsModule {}
