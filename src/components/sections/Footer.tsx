import { studio } from '../../config/studio'
import { scrollToSection } from '../../hooks/useSmoothScroll'

const footerLinks = [
  { label: 'About', id: 'about' },
  { label: 'Artists', id: 'artists' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-ink)',
        borderTop: '1px solid var(--color-border)',
        padding: 'clamp(48px, 6vw, 80px) clamp(20px, 5vw, 80px) 32px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr',
          gap: '48px',
          marginBottom: '48px',
        }}
        className="footer-grid"
      >
        {/* Left: Brand */}
        <div>
          <h3
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '1.2rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text)',
              marginBottom: '12px',
            }}
          >
            The Ink Galleria
          </h3>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.85rem',
              color: 'var(--color-text-mid)',
              lineHeight: 1.6,
              maxWidth: '300px',
            }}
          >
            Fine art tattoo studio in downtown Tupelo, Mississippi.
            Where art meets ink — quality over volume, authenticity over trend.
          </p>
        </div>

        {/* Center: Navigation */}
        <div>
          <h4
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              marginBottom: '20px',
            }}
          >
            Navigate
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {footerLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.82rem',
                  color: 'var(--color-text-mid)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: 0,
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-mid)')}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Social */}
        <div>
          <h4
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              marginBottom: '20px',
            }}
          >
            Follow Us
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <a
              href={studio.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.82rem',
                color: 'var(--color-text-mid)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-mid)')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </a>
            <a
              href={studio.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.82rem',
                color: 'var(--color-text-mid)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-mid)')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.83a8.28 8.28 0 004.84 1.55V6.93a4.84 4.84 0 01-1.08-.24z" />
              </svg>
              TikTok
            </a>
            <a
              href={`mailto:${studio.email}`}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.82rem',
                color: 'var(--color-text-mid)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-mid)')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="22,4 12,13 2,4" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          borderTop: '1px solid var(--color-border)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.72rem',
            color: 'var(--color-text-dim)',
          }}
        >
          &copy; {new Date().getFullYear()} The Ink Galleria. All rights reserved.
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.72rem',
            color: 'var(--color-text-dim)',
            letterSpacing: '0.05em',
          }}
        >
          Tupelo, Mississippi
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  )
}
