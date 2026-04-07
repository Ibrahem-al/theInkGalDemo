import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete,
          })
        },
      })

      // Split title into characters
      if (titleRef.current) {
        const text = titleRef.current.textContent || ''
        titleRef.current.innerHTML = text
          .split('')
          .map((char) =>
            char === ' '
              ? '<span style="display:inline-block;width:0.3em">&nbsp;</span>'
              : `<span style="display:inline-block;opacity:0;transform:translateY(30px)">${char}</span>`
          )
          .join('')

        const chars = titleRef.current.querySelectorAll('span')

        tl.to(chars, {
          opacity: 1,
          y: 0,
          duration: 0.06,
          stagger: 0.04,
          ease: 'power3.out',
        })
      }

      // Draw the gold line
      tl.to(
        lineRef.current,
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.inOut',
        },
        '-=0.3'
      )

      // Fade in subtitle
      tl.to(
        subRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        },
        '-=0.4'
      )

      // Hold for a beat
      tl.to({}, { duration: 0.6 })
    }, containerRef)

    return () => ctx.revert()
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0D0D0D',
      }}
    >
      <div
        ref={titleRef}
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
          fontWeight: 500,
          color: '#F0EDE8',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        Ink Galleria
      </div>

      <div
        ref={lineRef}
        style={{
          width: 'clamp(60px, 15vw, 120px)',
          height: '1px',
          backgroundColor: '#C9A96E',
          marginTop: '16px',
          transformOrigin: 'center',
          transform: 'scaleX(0)',
        }}
      />

      <div
        ref={subRef}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.7rem',
          fontWeight: 400,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#9A9590',
          marginTop: '14px',
          opacity: 0,
          transform: 'translateY(10px)',
        }}
      >
        Fine Art Tattoo Studio
      </div>
    </div>
  )
}
