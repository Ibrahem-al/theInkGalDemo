import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { galleryItems, categories, type GalleryCategory, type GalleryItem } from '../../config/gallery'

/* ------------------------------------------------------------------ */
/*  Horizontal auto-scrolling row                                      */
/* ------------------------------------------------------------------ */
function ScrollRow({
  items,
  direction = 'left',
  speed = 30,
  onClickItem,
}: {
  items: GalleryItem[]
  direction?: 'left' | 'right'
  speed?: number
  onClickItem: (item: GalleryItem) => void
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const isDragging = useRef(false)
  const dragStartX = useRef(0)
  const dragStartScroll = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track || items.length === 0) return

    const timer = setTimeout(() => {
      const children = Array.from(track.children) as HTMLElement[]
      const totalWidth = children.reduce((acc, el) => acc + el.offsetWidth + 12, 0)
      const halfWidth = totalWidth / 3 // we triple the items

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
      tweenRef.current = tween

      const slowDown = () => gsap.to(tween, { timeScale: 0.15, duration: 0.8, ease: 'power2.out' })
      const speedUp = () => gsap.to(tween, { timeScale: 1, duration: 0.8, ease: 'power2.out' })

      track.addEventListener('mouseenter', slowDown)
      track.addEventListener('mouseleave', speedUp)

      return () => {
        tween.kill()
        track.removeEventListener('mouseenter', slowDown)
        track.removeEventListener('mouseleave', speedUp)
      }
    }, 150)

    return () => clearTimeout(timer)
  }, [direction, speed, items])

  /* Drag-to-scroll */
  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = false
    dragStartX.current = e.clientX
    const track = trackRef.current
    if (track && tweenRef.current) {
      dragStartScroll.current = gsap.getProperty(track, 'x') as number
    }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!(e.buttons & 1)) return
    const dx = e.clientX - dragStartX.current
    if (Math.abs(dx) > 5) isDragging.current = true
    const track = trackRef.current
    if (track && tweenRef.current) {
      tweenRef.current.pause()
      gsap.set(track, { x: dragStartScroll.current + dx })
    }
  }

  const onPointerUp = () => {
    if (tweenRef.current) {
      tweenRef.current.resume()
    }
  }

  const handleClick = (item: GalleryItem) => {
    if (!isDragging.current) onClickItem(item)
  }

  const tripled = [...items, ...items, ...items]

  return (
    <div
      style={{ overflow: 'hidden', padding: '6px 0', cursor: 'grab' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          gap: '12px',
          width: 'max-content',
          userSelect: 'none',
        }}
      >
        {tripled.map((item, i) => (
          <div
            key={`${item.id}-${i}`}
            className="gallery-card"
            onClick={() => handleClick(item)}
            style={{
              flex: '0 0 auto',
              width: 'clamp(220px, 22vw, 320px)',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                width: '100%',
                height: 'auto',
                aspectRatio:
                  item.aspect === 'tall'
                    ? '3/4'
                    : item.aspect === 'wide'
                    ? '4/3'
                    : '1/1',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                pointerEvents: 'none',
              }}
            />

            {/* Hover overlay */}
            <div
              className="gallery-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(13,13,13,0.9) 0%, rgba(13,13,13,0.25) 45%, transparent 100%)',
                opacity: 0,
                transition: 'opacity 0.4s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '16px',
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.63rem',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                }}
              >
                {item.category}
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.7rem',
                  color: 'var(--color-text-mid)',
                  marginTop: '2px',
                }}
              >
                by {item.artist}
              </span>
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(201, 169, 110, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(201, 169, 110, 0.3)',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1.5">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Gallery Section                                               */
/* ------------------------------------------------------------------ */
export default function GallerySection() {
  const [active, setActive] = useState<GalleryCategory>('All')
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)
  const [direction, setDirection] = useState(0)

  const filtered =
    active === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === active)

  const currentIndex = lightbox ? filtered.findIndex((i) => i.id === lightbox.id) : -1

  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (currentIndex === -1) return
      setDirection(dir)
      const next = (currentIndex + dir + filtered.length) % filtered.length
      setLightbox(filtered[next])
    },
    [currentIndex, filtered]
  )

  useEffect(() => {
    if (!lightbox) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') navigate(1)
      if (e.key === 'ArrowLeft') navigate(-1)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, navigate])

  const openLightbox = (item: GalleryItem) => {
    setDirection(0)
    setLightbox(item)
  }

  const slideVariants = {
    enter: (d: number) => ({
      x: d === 0 ? 0 : d > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.92,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({
      x: d > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.92,
    }),
  }

  // Split into two rows for the wheel effect
  const row1 = filtered.filter((_, i) => i % 2 === 0)
  const row2 = filtered.filter((_, i) => i % 2 === 1)

  return (
    <section
      id="gallery"
      className="section-pad"
      style={{ backgroundColor: 'var(--color-ink)', overflow: 'hidden' }}
    >
      {/* Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <span className="label" style={{ display: 'block', marginBottom: '14px' }}>
            Portfolio
          </span>
          <h2>
            Featured{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>Work</span>
          </h2>
        </div>

        {/* Filter Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: 'clamp(36px, 5vw, 60px)',
          }}
        >
          {categories.map((cat) => {
            const isActive = active === cat
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.68rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '10px 22px',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--color-gold)' : 'var(--color-border)',
                  backgroundColor: isActive ? 'var(--color-gold)' : 'transparent',
                  color: isActive ? 'var(--color-ink)' : 'var(--color-text-mid)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.4)'
                    e.currentTarget.style.color = 'var(--color-text)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.color = 'var(--color-text-mid)'
                  }
                }}
              >
                {cat}
                <span style={{ marginLeft: '6px', fontSize: '0.6rem', opacity: 0.5 }}>
                  {cat === 'All'
                    ? galleryItems.length
                    : galleryItems.filter((i) => i.category === cat).length}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ===== Horizontal scrolling rows ===== */}
      <ScrollRow items={row1} direction="left" speed={25} onClickItem={openLightbox} />
      <div style={{ height: '12px' }} />
      <ScrollRow items={row2} direction="right" speed={20} onClickItem={openLightbox} />

      {/* Edge fade masks */}
      <style>{`
        .gallery-card:hover img {
          transform: scale(1.06);
        }
        .gallery-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>

      {/* ========== LIGHTBOX ========== */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={() => setLightbox(null)}
          >
            {/* Backdrop */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(6, 6, 6, 0.95)',
                backdropFilter: 'blur(30px)',
                WebkitBackdropFilter: 'blur(30px)',
              }}
            />

            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                zIndex: 10,
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '50%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: 'var(--color-text-mid)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(201, 169, 110, 0.15)'
                e.currentTarget.style.borderColor = 'var(--color-gold)'
                e.currentTarget.style.color = 'var(--color-gold)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                e.currentTarget.style.color = 'var(--color-text-mid)'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1) }}
              style={{
                position: 'absolute',
                left: 'clamp(12px, 3vw, 40px)',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '50%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: 'var(--color-text-mid)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(201, 169, 110, 0.12)'
                e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.4)'
                e.currentTarget.style.color = 'var(--color-gold)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.color = 'var(--color-text-mid)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); navigate(1) }}
              style={{
                position: 'absolute',
                right: 'clamp(12px, 3vw, 40px)',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '50%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: 'var(--color-text-mid)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(201, 169, 110, 0.12)'
                e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.4)'
                e.currentTarget.style.color = 'var(--color-gold)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.color = 'var(--color-text-mid)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                zIndex: 5,
                maxWidth: '85vw',
                maxHeight: '85vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={lightbox.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                  src={lightbox.src.replace('w=600', 'w=1200').replace('h=900', 'h=1600').replace('h=800', 'h=1200').replace('h=600', 'h=1200')}
                  alt={lightbox.alt}
                  style={{
                    maxWidth: '85vw',
                    maxHeight: 'calc(85vh - 80px)',
                    objectFit: 'contain',
                    borderRadius: '2px',
                  }}
                />
              </AnimatePresence>

              {/* Info bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                style={{
                  marginTop: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                    padding: '6px 14px',
                    border: '1px solid rgba(201, 169, 110, 0.25)',
                  }}
                >
                  {lightbox.category}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.78rem',
                    color: 'var(--color-text-mid)',
                  }}
                >
                  by {lightbox.artist}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.72rem',
                    color: 'var(--color-text-dim)',
                  }}
                >
                  {currentIndex + 1} / {filtered.length}
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
