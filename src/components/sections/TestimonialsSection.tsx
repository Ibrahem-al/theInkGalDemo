import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { testimonials } from '../../config/testimonials'

function ReviewCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div
      style={{
        flex: '0 0 auto',
        width: 'clamp(300px, 28vw, 380px)',
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        padding: 'clamp(22px, 2.5vw, 32px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '200px',
        transition: 'border-color 0.4s ease, transform 0.4s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.25)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Stars */}
      <div style={{ display: 'flex', gap: '3px', marginBottom: '14px' }}>
        {Array.from({ length: t.rating }).map((_, si) => (
          <svg key={si} width="13" height="13" viewBox="0 0 24 24" fill="var(--color-gold)">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.85rem',
          lineHeight: 1.7,
          color: 'var(--color-text-mid)',
          fontStyle: 'italic',
          flex: 1,
        }}
      >
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Attribution */}
      <div style={{ marginTop: '18px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Avatar circle */}
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-surface-raised), var(--color-border))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--color-gold)',
            flexShrink: 0,
          }}
        >
          {t.name[0]}
        </div>
        <div>
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '0.9rem',
              fontWeight: 500,
              color: 'var(--color-text)',
              display: 'block',
            }}
          >
            {t.name}
          </span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.65rem',
              letterSpacing: '0.08em',
              color: 'var(--color-gold-dim)',
              textTransform: 'uppercase',
            }}
          >
            {t.style} &middot; {t.artist}
          </span>
        </div>
      </div>
    </div>
  )
}

function MarqueeRow({
  items,
  direction = 'left',
  speed = 35,
}: {
  items: (typeof testimonials)[number][]
  direction?: 'left' | 'right'
  speed?: number
}) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Wait for layout
    const timer = setTimeout(() => {
      const children = Array.from(track.children) as HTMLElement[]
      const totalWidth = children.reduce((acc, el) => acc + el.offsetWidth + 16, 0)
      const halfWidth = totalWidth / 2

      if (halfWidth < 10) return

      const startX = direction === 'right' ? -halfWidth : 0
      const endX = direction === 'right' ? 0 : -halfWidth

      gsap.set(track, { x: startX })
      const tween = gsap.to(track, {
        x: endX,
        duration: halfWidth / speed,
        ease: 'none',
        repeat: -1,
      })

      const pause = () => gsap.to(tween, { timeScale: 0, duration: 0.6, ease: 'power2.out' })
      const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.6, ease: 'power2.out' })

      track.addEventListener('mouseenter', pause)
      track.addEventListener('mouseleave', resume)

      return () => {
        tween.kill()
        track.removeEventListener('mouseenter', pause)
        track.removeEventListener('mouseleave', resume)
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [direction, speed])

  // Triple to ensure seamless coverage
  const tripled = [...items, ...items, ...items]

  return (
    <div style={{ overflow: 'hidden', padding: '8px 0' }}>
      <div
        ref={trackRef}
        style={{ display: 'flex', gap: '16px', width: 'max-content' }}
      >
        {tripled.map((t, i) => (
          <ReviewCard key={`${t.id}-${i}`} t={t} />
        ))}
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  // Split reviews into two rows
  const row1 = testimonials.filter((_, i) => i % 2 === 0)
  const row2 = testimonials.filter((_, i) => i % 2 === 1)

  return (
    <section
      id="testimonials"
      className="section-pad"
      style={{
        backgroundColor: 'var(--color-ink-light)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 'clamp(40px, 5vw, 64px)',
          padding: '0 24px',
        }}
      >
        <span className="label" style={{ display: 'block', marginBottom: '14px' }}>
          Testimonials
        </span>
        <h2>
          What Our{' '}
          <span style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>
            Clients
          </span>{' '}
          Say
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.88rem',
            color: 'var(--color-text-dim)',
            marginTop: '14px',
            maxWidth: '500px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Real stories from the people who sit in our chairs.
        </p>
      </div>

      {/* Row 1 - scrolls left */}
      <MarqueeRow items={row1} direction="left" speed={30} />

      {/* Row 2 - scrolls right (opposite direction) */}
      <div style={{ marginTop: '16px' }}>
        <MarqueeRow items={row2} direction="right" speed={25} />
      </div>
    </section>
  )
}
