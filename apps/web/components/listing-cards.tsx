import Link from 'next/link';
import { money } from '@klyr/core';
import type { ListingCard } from '@klyr/api-client';
import { CompareToggle } from './compare-controls';
import { PhotoStrip } from './photo-strip';
import { SaveButton } from './save-button';

const viewed = (iso: string) => 'Viewed ' + new Date(iso).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });

/**
 * Search result cards. The price leads, as on any listing site; Klyr's difference sits right under it as a
 * labelled chip, so "$5,511" never reads as the price of the home.
 */
export function ListingCards({ homes }: { homes: ListingCard[] }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))' }}>
      {homes.map(l => (
        <li key={l.id} className="k-home">
          <PhotoStrip photos={l.photos} address={l.address} sample={l.samplePhotos} href={`/listings/${l.id}`} />
          <Link href={`/listings/${l.id}`} className="k-home-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <span className="k-home-price">{money(l.price)}</span>
              {l.viewedAt && <span className="k-note" style={{ fontSize: 12, fontWeight: 600 }}>{viewed(l.viewedAt)}</span>}
            </div>
            <div style={{ fontWeight: 600 }}>{l.address}, {l.city}</div>
            <div className="k-note" style={{ fontSize: 14 }}>{l.beds} bed · {l.baths} bath · {l.type} · {money(l.monthly)}/mo</div>
            <div className="k-closing">
              {l.allIn < 0
                ? <><strong>You get {money(-l.allIn)} back</strong> at closing</>
                : <><strong>{money(l.allIn)} to close</strong> after {money(l.cashBack)} cash back</>}
            </div>
          </Link>
          <div className="k-home-foot">
            <span>Listing brokerage: {l.listingBrokerage}</span>
            <span style={{ display: 'flex', flex: 'none' }}>
              <CompareToggle id={l.id} address={l.address} />
              <SaveButton id={l.id} saved={l.saved} address={l.address} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
