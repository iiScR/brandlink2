import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ onComplete }) {
  const wrapperRef = useRef()
  const progressRef = useRef()
  const [started, setStarted] = useState(false)
  const hasCompleted = useRef(false)

  const safeComplete = () => {
    if (hasCompleted.current) return
    hasCompleted.current = true
    onComplete?.()
  }

  useEffect(() => {
    // Safety timeout — always completes after 4s max
    const safetyTimer = setTimeout(safeComplete, 4000)

    // Small delay to let React paint first frame
    const startTimer = setTimeout(() => setStarted(true), 50)

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapperRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: safeComplete,
        })
      },
    })

    tl.from('.logo-letter', { opacity: 0, y: 20, duration: 0.4, stagger: 0.05, ease: 'power3.out' }, 0.4)
      .from('.preloader-tagline', { opacity: 0, y: 15, duration: 0.5, ease: 'power3.out' }, 0.9)
      .fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, duration: 2, ease: 'power2.inOut' }, 1.2)

    return () => {
      clearTimeout(safetyTimer)
      clearTimeout(startTimer)
      tl.kill()
    }
  }, [onComplete])

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at center, #1A1A2E 0%, #0A0A0A 70%)',
      }}
    >
      {/* Animated ambient orbs (CSS only) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[15%] w-64 h-64 rounded-full bg-[#0071E3] opacity-10 blur-[100px] animate-pulse" />
        <div className="absolute bottom-[25%] right-[10%] w-80 h-80 rounded-full bg-[#00A8E8] opacity-8 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#0071E3] opacity-5 blur-[140px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-heading text-[clamp(32px,5vw,56px)] font-bold text-white tracking-[-0.02em] mb-3">
          {'BrandLink'.split('').map((char, i) => (
            <span key={i} className="logo-letter inline-block">{char}</span>
          ))}
        </h1>

        <p className="preloader-tagline font-body text-sm md:text-base text-white/50 tracking-[0.15em] uppercase mb-10">
          Cinematic Web Experiences
        </p>

        <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-accent origin-left rounded-full"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  )
}
