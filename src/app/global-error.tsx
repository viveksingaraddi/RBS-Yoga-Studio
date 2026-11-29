'use client';

/**
 * Last-resort boundary: renders when the root layout itself fails, so it must
 * provide its own <html> and <body> (the root layout is not available here).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F8F6F0',
          color: '#1E3029',
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '32rem' }}>
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#B69B73',
              fontWeight: 600,
              marginBottom: '16px',
            }}
          >
            RBS Yoga Studio
          </p>
          <h1 style={{ fontSize: '2rem', color: '#173F34', margin: '0 0 16px' }}>
            The studio is temporarily unavailable
          </h1>
          <p style={{ lineHeight: 1.6, color: '#68776B', margin: '0 0 24px' }}>
            We could not load the application shell. Please reload the page — if the
            problem persists, contact the studio directly.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: '#173F34',
              color: '#F8F6F0',
              border: 0,
              padding: '14px 28px',
              fontSize: '11px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reload
          </button>
          {error?.digest ? (
            <p style={{ fontSize: '11px', color: '#68776B', marginTop: '20px' }}>
              Reference: {error.digest}
            </p>
          ) : null}
        </div>
      </body>
    </html>
  );
}
