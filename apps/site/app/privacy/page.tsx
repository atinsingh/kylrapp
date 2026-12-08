import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { BROKERAGE, PRIVACY_EMAIL } from '@/lib/links';

export const metadata: Metadata = { title: 'Privacy · Klyr', description: 'What Klyr collects on this website, why, where it is kept and how to have it removed.', alternates: { canonical: '/privacy' } };

/** What this website does with personal information, in plain language. Matches the code: change both together. */
export default function PrivacyPage() {
  const contact = PRIVACY_EMAIL
    ? <>email <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a></>
    : <>send us a note through the <Link href="/#talk">contact form</Link> and say it’s a privacy request</>;
  return (
    <LegalPage title="Privacy" updated="December 8, 2026">
      <p>{BROKERAGE.name} (“Klyr”, “we”) is an Ontario real estate brokerage. This page explains what we collect on this website and what we do with it. It follows Canada’s privacy law for businesses (PIPEDA).</p>

      <h2>What we collect</h2>
      <p>Only what you type into the “Talk to an agent” form:</p>
      <ul>
        <li>your name and email address, and your phone number if you give it;</li>
        <li>what you want to do (buy, sell, rent or lease out), and the area, timing and message if you add them;</li>
        <li>whether you ticked the box to get our emails, and when;</li>
        <li>the page you sent it from, and the campaign name in the link you arrived on (for example, an ad you clicked).</li>
      </ul>
      <p>The site doesn’t use advertising cookies or trackers. If we turn on page-view counting, it uses our host’s cookie-free analytics, which counts visits without identifying you.</p>

      <h2>Why</h2>
      <p>To have a licensed agent reply to your request. We don’t sell your information or share it with anyone outside Klyr. We email you news and tips only if you ticked that box, and every such email lets you unsubscribe.</p>

      <h2>Where it’s kept, and for how long</h2>
      <p>Your request is received and stored in Canada, in Montreal, with our hosting provider. Only Klyr staff who answer requests can see it. We delete it after two years, or sooner if you ask.</p>

      <h2>Your choices</h2>
      <p>You can ask to see what we hold about you, correct it, or have it deleted, and you can withdraw your consent to our emails at any time. To do any of these, {contact}. We answer within 30 days.</p>
      <p>If you’re not satisfied with our answer, you can complain to the <a href="https://www.priv.gc.ca/" rel="noopener">Office of the Privacy Commissioner of Canada</a>.</p>

      <h2>When you become a client</h2>
      <p>If you go on to work with Klyr, the Klyr app collects more (for example, the identity check real estate law requires) and explains it when it asks. This page covers the website only.</p>
    </LegalPage>
  );
}
