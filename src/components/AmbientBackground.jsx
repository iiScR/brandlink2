import { useEffect, useRef } from 'react'

/**
 * AmbientBackground — full-screen organic blob animation
 *
 * Replicates a dark canvas with large, softly blurred blobs
 * drifting in slow, dreamlike motion. Sits behind all page content.
 */

const BLOBS = [
  {
    // Left lavender-white blob
    color: 'rgba(180, 170, 210, 0.55)',
    size: '55vw',
    top: '20%',
    left: '-10%',
    blur: '100px',
    anim: 'floatA',
    duration: '22s',
    delay: '0s',
  },
  {
    // Bottom-center lavender
    color: 'rgba(180, 170, 210, 0.45)',
    size: '48vw',
    top: '65%',
    left: '30%',
    blur: '120px',
    anim: 'floatB',
    duration: '28s',
    delay: '-8s',
  },
  {
    // Top-center teal-gray
    color: 'rgba(100, 130, 150, 0.5)',
    size: '50vw',
    top: '-15%',
    left: '35%',
    blur: '110px',
    anim: 'floatC',
    duration: '25s',
    delay: '-4s',
  },
  {
    // Upper-right pale lilac
    color: 'rgba(200, 190, 220, 0.5)',
    size: '42vw',
    top: '5%',
    left: '65%',
    blur: '90px',
    anim: 'floatD',
    duration: '20s',
    delay: '-12s',
  },
  {
    // Lower-right pale lilac / soft blue
    color: 'rgba(190, 200, 230, 0.45)',
    size: '45vw',
    top: '55%',
    left: '70%',
    blur: '105px',
    anim: 'floatE',
    duration: '24s',
    delay: '-6s',
  },
  {
    // Center-left subtle depth blob
    color: 'rgba(140, 130, 180, 0.3)',
    size: '38vw',
    top: '40%',
    left: '15%',
    blur: '130px',
    anim: 'floatF',
    duration: '30s',
    delay: '-15s',
  },
]

export default function AmbientBackground() {
  const styleRef = useRef(null)

  useEffect(() => {
    // Inject keyframes once on mount
    if (styleRef.current) return

    const style = document.createElement('style')
    style.textContent = `
      @keyframes floatA {
        0%, 100%   { transform: translate(0, 0) scale(1); }
        25%        { transform: translate(8vw, -6vh) scale(1.08); }
        50%        { transform: translate(-4vw, 4vh) scale(0.95); }
        75%        { transform: translate(6vw, 8vh) scale(1.03); }
      }
      @keyframes floatB {
        0%, 100%   { transform: translate(0, 0) scale(1); }
        33%        { transform: translate(-6vw, -8vh) scale(1.05); }
        66%        { transform: translate(4vw, 6vh) scale(0.97); }
      }
      @keyframes floatC {
        0%, 100%   { transform: translate(0, 0) scale(1); }
        20%        { transform: translate(-8vw, 6vh) scale(1.06); }
        40%        { transform: translate(4vw, -4vh) scale(0.94); }
        60%        { transform: translate(-2vw, 8vh) scale(1.02); }
        80%        { transform: translate(6vw, -2vh) scale(0.98); }
      }
      @keyframes floatD {
        0%, 100%   { transform: translate(0, 0) scale(1); }
        30%        { transform: translate(-10vw, 4vh) scale(1.07); }
        60%        { transform: translate(2vw, -10vh) scale(0.96); }
      }
      @keyframes floatE {
        0%, 100%   { transform: translate(0, 0) scale(1); }
        25%        { transform: translate(6vw, 6vh) scale(1.04); }
        50%        { transform: translate(-8vw, -4vh) scale(0.95); }
        75%        { transform: translate(2vw, -8vh) scale(1.06); }
      }
      @keyframes floatF {
        0%, 100%   { transform: translate(0, 0) scale(1); }
        33%        { transform: translate(5vw, -6vh) scale(1.03); }
        66%        { transform: translate(-5vw, 6vh) scale(0.98); }
      }
    `
    document.head.appendChild(style)
    styleRef.current = style

    return () => {
      if (styleRef.current) {
        document.head.removeChild(styleRef.current)
        styleRef.current = null
      }
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        backgroundColor: '#05050f',
      }}
    >
      {BLOBS.map((blob, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: blob.top,
            left: blob.left,
            width: blob.size,
            height: blob.size,
            borderRadius: '50%',
            background: blob.color,
            filter: `blur(${blob.blur})`,
            animation: `${blob.anim} ${blob.duration} ease-in-out infinite`,
            animationDelay: blob.delay,
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Subtle vignette overlay for depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 0%, rgba(5,5,15,0.55) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
