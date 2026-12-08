import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { BROKERAGE } from '@/lib/links';

export const metadata: Metadata = { title: 'Terms · Klyr', description: 'The terms for using the Klyr website and its calculators.', alternates: { canonical: '/terms' } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="December 8, 2026">
      <p>This website is run by {BROKERAGE.name}, an Ontario real estate brokerage. By using it you agree to these terms.</p>

      <h2>Estimates are estimates</h2>
      <p>The calculators use published rates and stated assumptions (for example, the commission a seller offers the buyer’s brokerage). They’re a guide, not financial, legal or tax advice, and the actual amounts depend on the home and your deal. Your lawyer confirms the final figures before closing.</p>

      <h2>Cash back and fees</h2>
      <p>Buyer cash back is a share of the commission the seller offers the buyer’s brokerage, paid after closing. The exact amount, and any seller or landlord fee, are set out in the written agreement you sign with us. That agreement governs, not this website.</p>

      <h2>Contacting us doesn’t make you a client</h2>
      <p>Sending the contact form doesn’t create a brokerage relationship. Under Ontario’s Trust in Real Estate Services Act, we represent you only after you sign a written agreement with us, and we give you the RECO Information Guide before that.</p>

      <h2>Your information</h2>
      <p>How we handle what you send us is explained on the <Link href="/privacy">privacy page</Link>.</p>

      <h2>The usual</h2>
      <p>We work to keep this site accurate and available but can’t promise it’s error-free or always online. These terms are governed by the laws of Ontario and Canada.</p>
    </LegalPage>
  );
}
