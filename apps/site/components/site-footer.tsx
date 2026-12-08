import Link from 'next/link';
import { BROKERAGE_LINE, SIGN_IN, START } from '@/lib/links';
import { Logo } from './site-header';

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 320 }}>
            <Link href="/" className="brand" style={{ color: '#fff' }}><Logo size={28} /><span style={{ color: '#fff' }}>klyr</span></Link>
            <p style={{ margin: 0 }}>Buy, sell or rent in Ontario with a licensed agent, and keep more of the money.</p>
          </div>
          <div>
            <h4>Klyr</h4>
            <ul>
              <li><Link href="/">Buy</Link></li>
              <li><Link href="/sell">Sell</Link></li>
              <li><Link href="/rent">Rent and lease out</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4>Your account</h4>
            <ul>
              <li><a href={START}>Get started</a></li>
              {SIGN_IN && <li><a href={SIGN_IN}>Sign in</a></li>}
              <li><Link href="/#talk">Talk to an agent</Link></li>
            </ul>
          </div>
          <div>
            <h4>Trust</h4>
            <ul>
              <li><a href="https://www.reco.on.ca/" rel="noopener">RECO</a></li>
              <li><Link href="/#faq">How cash back works</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="ftr-legal">
          <p style={{ margin: '0 0 8px' }}>{BROKERAGE_LINE}. Klyr serves Ontario only. Estimates use published assumptions and the figures on each listing; your lawyer confirms the final amounts.</p>
          <p style={{ margin: 0 }}>Cash back is a share of the commission the seller offers the buyer’s brokerage, paid to you after closing and disclosed to your lender. MLS® and the associated logos are trademarks of The Canadian Real Estate Association.</p>
        </div>
      </div>
    </footer>
  );
}
