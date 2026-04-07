import { motion } from 'framer-motion'

const services = [
  {
    title: 'Custom Tattoos',
    description:
      'Every piece starts with a conversation. Bring your vision — a sketch, an idea, or just a feeling — and our artists will craft a design that\'s entirely yours. We specialize in fine line, blackwork, ornamental, botanical, portrait, and color realism.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Walk-Ins Welcome',
    description:
      'No appointment? No problem. We set aside time every day from 4 to 9 PM for walk-ins. It\'s a great way to meet the artists, explore flash designs, and leave with something spontaneous. Downtown Tupelo foot traffic always welcome.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Touch-Ups & Cover-Ups',
    description:
      'Old ink that needs new life? We do cover-ups that transform — not just conceal. And for our existing clients, touch-ups are part of the commitment to making sure every piece ages as beautifully as it started.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section-pad"
      style={{
        backgroundColor: '#161412',
        borderTop: '1px solid rgba(201, 169, 110, 0.08)',
        borderBottom: '1px solid rgba(201, 169, 110, 0.08)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 72px)' }}>
          <span
            className="label"
            style={{
              display: 'block',
              marginBottom: '14px',
            }}
          >
            What We Do
          </span>
          <h2>
            Our{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>
              Services
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              style={{
                backgroundColor: 'var(--color-surface)',
                padding: 'clamp(28px, 4vw, 40px)',
                border: '1px solid var(--color-border)',
                transition: 'all 0.4s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.3)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ color: 'var(--color-gold)', marginBottom: '20px' }}>
                {service.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.25rem',
                  fontWeight: 500,
                  color: 'var(--color-text)',
                  marginBottom: '14px',
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                  color: 'var(--color-text-mid)',
                }}
              >
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Pricing note */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '48px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.82rem',
            color: 'var(--color-text-dim)',
            fontStyle: 'italic',
          }}
        >
          Pricing varies by complexity, size, and placement. Consultations are always free.
        </p>
      </div>
    </section>
  )
}
