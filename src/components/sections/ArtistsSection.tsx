import { motion } from 'framer-motion'
import { artists } from '../../config/artists'

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
}

export default function ArtistsSection() {
  return (
    <section
      id="artists"
      className="section-pad"
      style={{ backgroundColor: 'var(--color-ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 80px)' }}>
          <span className="label" style={{ display: 'block', marginBottom: '14px' }}>
            Meet the Team
          </span>
          <h2>
            Our <span style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>Artists</span>
          </h2>
        </div>

        {/* Artists Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
          }}
        >
          {artists.map((artist, i) => (
            <motion.div
              key={artist.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              style={{
                position: 'relative',
                backgroundColor: 'var(--color-surface)',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '1px solid transparent',
                transition: 'border-color 0.4s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent'
              }}
            >
              {/* Image */}
              <div
                style={{
                  position: 'relative',
                  height: '320px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={artist.image}
                  alt={artist.name}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                  onError={(e) => {
                    // Gradient fallback if image fails
                    const parent = e.currentTarget.parentElement
                    if (parent) {
                      parent.style.background = `linear-gradient(135deg, var(--color-surface-raised), var(--color-ink-light))`
                      e.currentTarget.style.display = 'none'
                      const initials = document.createElement('div')
                      initials.textContent = artist.name.split(' ').map(n => n[0]).join('')
                      initials.style.cssText = `
                        position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
                        font-family:'Playfair Display',Georgia,serif;font-size:3rem;color:var(--color-gold);opacity:0.5;
                      `
                      parent.appendChild(initials)
                    }
                  }}
                />
                {/* Hover gradient overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(13,13,13,0.8) 0%, transparent 50%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              {/* Info */}
              <div style={{ padding: '20px' }}>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: '1.15rem',
                    fontWeight: 500,
                    color: 'var(--color-text)',
                    marginBottom: '4px',
                  }}
                >
                  {artist.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.72rem',
                    fontWeight: 400,
                    color: 'var(--color-gold)',
                    letterSpacing: '0.08em',
                    marginBottom: '12px',
                  }}
                >
                  {artist.role}
                </p>

                {/* Specialties */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {artist.specialties.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.62rem',
                        fontWeight: 400,
                        letterSpacing: '0.06em',
                        color: 'var(--color-text-mid)',
                        border: '1px solid var(--color-border)',
                        padding: '4px 10px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Social links */}
                <div
                  style={{
                    display: 'flex',
                    gap: '12px',
                    marginTop: '14px',
                  }}
                >
                  {artist.social.instagram && (
                    <a
                      href={artist.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${artist.name} Instagram`}
                      style={{ color: 'var(--color-text-dim)', transition: 'color 0.3s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-dim)')}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="5" />
                        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                      </svg>
                    </a>
                  )}
                  {artist.social.tiktok && (
                    <a
                      href={artist.social.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${artist.name} TikTok`}
                      style={{ color: 'var(--color-text-dim)', transition: 'color 0.3s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-dim)')}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.83a8.28 8.28 0 004.84 1.55V6.93a4.84 4.84 0 01-1.08-.24z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
