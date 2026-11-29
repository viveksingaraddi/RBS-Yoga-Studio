import { ImageResponse } from 'next/og';

/**
 * File-based Open Graph image.
 *
 * Generated at build time by Next instead of hot-linking a third-party photo,
 * so share cards are on-brand, cached by the CDN, and never break when an
 * external host changes. Runs in the Node runtime on purpose — declaring the
 * edge runtime would force this route to be rendered per-request instead of
 * prerendered as a static asset.
 */
export const alt = 'RBS Yoga Studio — The Art of Strength, Balance & Wellness';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background: 'linear-gradient(135deg, #173F34 0%, #0F2A23 55%, #1E3029 100%)',
          color: '#F8F6F0',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            fontSize: '26px',
            letterSpacing: '8px',
            textTransform: 'uppercase',
            color: '#B69B73',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              border: '2px solid #B69B73',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              letterSpacing: '0px',
            }}
          >
            R
          </div>
          RBS Yoga Studio
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '92px',
              lineHeight: 1.05,
              maxWidth: '940px',
              color: '#F8F6F0',
            }}
          >
            <div>Find Your Balance.</div>
            <span style={{ color: '#C7B08D', fontStyle: 'italic' }}>Discover Your Strength.</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontSize: '28px',
              color: '#D2DAD0',
            }}
          >
            <div style={{ width: '90px', height: '3px', background: '#B69B73' }} />
            Guided by Master Sangu · M.Sc. Yoga · 10+ Years
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: '24px',
            color: '#829285',
          }}
        >
          <div>Hatha · Pranayama · Meditation</div>
          <div>rbsyogastudio.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
