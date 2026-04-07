import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { studio } from '../../config/studio'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-pad"
      style={{ backgroundColor: 'var(--color-ink)' }}
    >
      <div
        ref={contentRef}
        style={{ maxWidth: '1100px', margin: '0 auto' }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 72px)' }}>
          <span className="label" style={{ display: 'block', marginBottom: '14px' }}>
            Get In Touch
          </span>
          <h2>
            Ready to Get{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>
              Inked
            </span>
            ?
          </h2>
        </div>

        {/* Two columns */}
        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(40px, 6vw, 80px)',
            alignItems: 'start',
          }}
        >
          {/* Left: Info */}
          <div>
            {/* Address */}
            <div style={{ marginBottom: '32px' }}>
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '12px',
                }}
              >
                Visit Us
              </h3>
              <p style={{ fontSize: '1rem', color: 'var(--color-text)', marginBottom: '4px' }}>
                {studio.address.street}
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--color-text)', marginBottom: '8px' }}>
                {studio.address.city}, {studio.address.state}
              </p>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-dim)', fontStyle: 'italic' }}>
                {studio.address.landmark}
              </p>
            </div>

            {/* Hours */}
            <div style={{ marginBottom: '32px' }}>
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '12px',
                }}
              >
                Hours
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {studio.hours.map((h) => (
                  <div
                    key={h.days}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid var(--color-border)',
                      paddingBottom: '8px',
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', color: 'var(--color-text-mid)' }}>
                      {h.days}
                    </span>
                    <span style={{ fontSize: '0.88rem', color: 'var(--color-text)' }}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p
                style={{
                  marginTop: '12px',
                  fontSize: '0.78rem',
                  color: 'var(--color-gold-dim)',
                }}
              >
                Walk-ins welcome {studio.walkIns}
              </p>
            </div>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a
                href={`tel:${studio.phoneRaw}`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.05rem',
                  color: 'var(--color-text)',
                  transition: 'color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                {studio.phone}
              </a>
              <a
                href={`mailto:${studio.email}`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.92rem',
                  color: 'var(--color-text-mid)',
                  transition: 'color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-mid)')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22,4 12,13 2,4" />
                </svg>
                {studio.email}
              </a>
            </div>
          </div>

          {/* Right: Map placeholder + CTA */}
          <div>
            <div
              style={{
                width: '100%',
                aspectRatio: '4/3',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                marginBottom: '28px',
                position: 'relative',
              }}
            >
              {/* Stylized map graphic */}
              <div
                style={{
                  textAlign: 'center',
                  color: 'var(--color-text-dim)',
                }}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-gold-dim)"
                  strokeWidth="1"
                  style={{ marginBottom: '12px', opacity: 0.6 }}
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: '1rem',
                    color: 'var(--color-text-mid)',
                    marginBottom: '4px',
                  }}
                >
                  Downtown Tupelo
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.75rem',
                    color: 'var(--color-text-dim)',
                  }}
                >
                  209 Court Street
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href={`tel:${studio.phoneRaw}`}
              style={{
                display: 'block',
                textAlign: 'center',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-ink)',
                backgroundColor: 'var(--color-gold)',
                padding: '18px 40px',
                transition: 'all 0.4s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-gold-bright)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-gold)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Book a Consultation
            </a>

            <p
              style={{
                textAlign: 'center',
                marginTop: '14px',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.75rem',
                color: 'var(--color-text-dim)',
              }}
            >
              Or walk in between 4–9 PM
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
