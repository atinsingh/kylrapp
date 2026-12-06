import Link from 'next/link';
import { SIGN_IN, START } from '@/lib/links';

export function Logo({ size = 30 }: { size?: number }) {
  return <img src="/klyr-mark.png" alt="" width={size} height={size} style={{ borderRadius: size * 0.22 }} />;
}

/** Sticky, translucent header: the logo, four links and the one action. */
export function SiteHeader() {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="brand" aria-label="Klyr home"><Logo />klyr</Link>
        <nav className="nav" aria-label="Main">
          <Link href="/#buy">Buy</Link>
          <Link href="/#sell">Sell</Link>
          <Link href="/#rent">Rent</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/#faq">Questions</Link>
          <Link href="/#talk">Talk to us</Link>
        </nav>
        <div className="hdr-cta">
          {SIGN_IN && <a href={SIGN_IN} className="signin">Sign in</a>}
          <a href={START} className="btn small">Get started</a>
        </div>
      </div>
    </header>
  );
}
