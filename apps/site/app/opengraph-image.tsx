import { ImageResponse } from 'next/og';

export const alt = 'Klyr: buy a home in Ontario, get thousands back';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The card shown when someone shares a Klyr link: the promise and the number. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F6F5F1', padding: '64px 72px', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: 'linear-gradient(180deg,#4A72FF,#2350F0)', display: 'flex' }} />
          <span style={{ fontSize: 44, fontWeight: 800, color: '#0B1220', letterSpacing: -1 }}>klyr</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 92, fontWeight: 800, color: '#0B1220', letterSpacing: -3, lineHeight: 1 }}>Buy a home.</span>
          <span style={{ fontSize: 92, fontWeight: 800, color: '#047857', letterSpacing: -3, lineHeight: 1 }}>Get thousands back.</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ fontSize: 32, color: '#4A5263' }}>60–80% of the buyer commission, after closing</span>
          <span style={{ fontSize: 28, color: '#2350F0', fontWeight: 700 }}>Ontario</span>
        </div>
      </div>
    ),
    size,
  );
}
