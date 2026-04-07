import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image slide from left
      gsap.from(imageRef.current, {
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })

      // Text content stagger from right
      if (textRef.current) {
        gsap.from(textRef.current.children, {
          x: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
      }

      // Stats counter animation
      if (statsRef.current) {
        const statNumbers = statsRef.current.querySelectorAll('[data-count]')
        statNumbers.forEach((el) => {
          const target = parseInt(el.getAttribute('data-count') || '0')
          gsap.from(el, {
            textContent: 0,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            onUpdate: function () {
              const val = Math.ceil(parseFloat((el as HTMLElement).textContent || '0'))
              ;(el as HTMLElement).textContent = val.toLocaleString()
            },
            onComplete: function () {
              ;(el as HTMLElement).textContent = target.toLocaleString()
            },
          })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-pad"
      style={{
        backgroundColor: 'var(--color-ink-light)',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'center',
        }}
        className="about-grid"
      >
        {/* Image */}
        <div
          ref={imageRef}
          style={{
            position: 'relative',
            aspectRatio: '4/5',
            overflow: 'hidden',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=800&h=1000&fit=crop&q=80"
            alt="The Ink Galleria studio interior"
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Gold corner accent */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: '40%',
              height: '40%',
              border: '1px solid rgba(201, 169, 110, 0.3)',
              borderTop: 'none',
              borderLeft: 'none',
              transform: 'translate(12px, 12px)',
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* Text Content */}
        <div ref={textRef}>
          <span className="label" style={{ marginBottom: '16px', display: 'block' }}>
            Our Story
          </span>

          <h2
            style={{
              marginBottom: '24px',
              lineHeight: 1.15,
            }}
          >
            Quality Over Volume.
            <br />
            <span style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>
              Authenticity Over Trend.
            </span>
          </h2>

          <p style={{ marginBottom: '20px', fontSize: '0.95rem' }}>
            When Shae Buckner turned down a full-ride scholarship to Memphis
            College of Art, people thought she was making a mistake. Six years
            later, those same people are sitting in her chair at The Ink Galleria
            — a studio she built from the ground up in the heart of downtown
            Tupelo.
          </p>

          <p style={{ marginBottom: '40px', fontSize: '0.95rem' }}>
            This isn't your average tattoo shop. Step inside and you'll find a
            space that feels more like a gallery than a parlor — local art on the
            walls, a calm atmosphere that puts first-timers at ease, and five
            artists who treat every piece of skin like a canvas worth respecting.
            Across from the courthouse and the Lyric Theater, The Ink Galleria is
            where Tupelo comes to turn ideas into permanent art.
          </p>

          {/* Stats */}
          <div
            ref={statsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
              borderTop: '1px solid var(--color-border)',
              paddingTop: '32px',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  fontWeight: 500,
                  color: 'var(--color-gold)',
                  display: 'flex',
                  alignItems: 'baseline',
                }}
              >
                <span data-count="18">0</span>
                <span style={{ fontSize: '0.6em', marginLeft: '2px' }}>K+</span>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-mid)',
                  marginTop: '4px',
                  display: 'block',
                }}
              >
                Followers
              </span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  fontWeight: 500,
                  color: 'var(--color-gold)',
                }}
              >
                <span data-count="5">0</span>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-mid)',
                  marginTop: '4px',
                  display: 'block',
                }}
              >
                Artists
              </span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  fontWeight: 500,
                  color: 'var(--color-gold)',
                }}
              >
                <span data-count="6">0</span>
                <span style={{ fontSize: '0.6em', marginLeft: '2px' }}>+</span>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-mid)',
                  marginTop: '4px',
                  display: 'block',
                }}
              >
                Years of Craft
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
