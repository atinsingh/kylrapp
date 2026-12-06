import { APP_GUARD } from '@nestjs/core';
import { RateLimitGuard } from './common/rate-limit.js';
import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module.js';
import { ComplianceModule } from './compliance/compliance.module.js';
import { DbModule } from './db/db.module.js';
import { DealsModule } from './deals/deals.module.js';
import { EstimatesModule } from './estimates/estimates.module.js';
import { HealthModule } from './health/health.module.js';
import { IdentityModule } from './identity/identity.module.js';
import { NotifyModule } from './notify/notify.module.js';
import { OffersModule } from './offers/offers.module.js';
import { PlatformModule } from './admin/platform.module.js';
import { QuotesModule } from './quotes/quotes.module.js';
import { RentingModule } from './renting/renting.module.js';
import { SellingModule } from './selling/selling.module.js';
import { LeadsModule } from './leads/leads.module.js';
import { ListingsModule } from './listings/listings.module.js';
import { ProModule } from './pro/pro.module.js';
import { StorageModule } from './storage/file-store.js';

/**
 * Modular monolith. Planned modules (docs/ARCHITECTURE.md §4):
 * money, marketplace, messaging, notifications, ai, audit.
 */
@Module({
  providers: [{ provide: APP_GUARD, useClass: RateLimitGuard }],
  imports: [DbModule, StorageModule, IdentityModule, NotifyModule, HealthModule, ListingsModule, EstimatesModule, DealsModule, ComplianceModule, ProModule, AdminModule, OffersModule, SellingModule, RentingModule, QuotesModule, PlatformModule, LeadsModule],
})
export class AppModule {}
