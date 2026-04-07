import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { scrollToSection } from '../../hooks/useSmoothScroll'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.15,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-20% 0',
          y: bgY,
          backgroundImage:
            'url(https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=1920&h=1280&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(13,13,13,0.7) 0%, rgba(13,13,13,0.5) 50%, rgba(13,13,13,0.85) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 24px',
          opacity: contentOpacity,
        }}
      >
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 500,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#C9A96E',
            marginBottom: '20px',
          }}
        >
          Tupelo, Mississippi
        </motion.p>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(2.8rem, 7vw, 6rem)',
            fontWeight: 500,
            color: '#F0EDE8',
            lineHeight: 1.05,
            letterSpacing: '0.02em',
            marginBottom: '8px',
          }}
        >
          The Ink
          <br />
          <span style={{ fontStyle: 'italic', color: '#C9A96E' }}>Galleria</span>
        </motion.h1>

        {/* Gold line */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            width: '60px',
            height: '1px',
            backgroundColor: '#C9A96E',
            margin: '24px auto',
          }}
        />

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.85rem, 1.5vw, 1.05rem)',
            fontWeight: 300,
            color: '#9A9590',
            letterSpacing: '0.08em',
            marginBottom: '40px',
          }}
        >
          Where Art Meets Ink
        </motion.p>

        <motion.button
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          onClick={() => scrollToSection('gallery')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.72rem',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#C9A96E',
            background: 'none',
            border: '1px solid rgba(201, 169, 110, 0.5)',
            padding: '16px 40px',
            cursor: 'pointer',
            transition: 'all 0.4s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#C9A96E'
            e.currentTarget.style.color = '#0D0D0D'
            e.currentTarget.style.borderColor = '#C9A96E'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'none'
            e.currentTarget.style.color = '#C9A96E'
            e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.5)'
          }}
        >
          Explore Our Work
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.6rem',
            fontWeight: 400,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#5A5550',
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '30px',
            backgroundColor: '#5A5550',
          }}
        />
      </motion.div>
    </section>
  )
}
