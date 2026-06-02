/**
 * ContainerScroll — Goldsand.fi-style scroll-triggered card animation
 *
 * As the user scrolls, a card scales down, tilts forward (rotateX),
 * and slides up while header text fades away.
 *
 * @param {React.ReactNode} titleComponent — header text/node that moves up on scroll
 * @param {React.ReactNode} children — content inside the card (image, video, etc.)
 * @param {string} theme — "dark" | "light" (default: "dark")
 */

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ContainerScroll({ titleComponent, children, theme = 'dark' }) {
  const containerRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile on mount + resize
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // Track scroll progress within this container (0 → 1)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Card transforms — linked to scroll progress
  const rotateX = useTransform(scrollYProgress, [0, 1], [20, 0])
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? [0.9, 0.7] : [1.05, 1]
  )
  const translateY = useTransform(scrollYProgress, [0, 1], [0, -100])

  // Header text fade + move up
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.3], [0, -60])

  // Theme classes
  const isDark = theme === 'dark'
  const cardBg = isDark ? 'bg-[#222222]' : 'bg-white'
  const cardBorder = isDark ? 'border-[#6C6C6C]' : 'border-gray-200'
  const innerBg = isDark ? 'bg-zinc-900' : 'bg-gray-100'
  const textColor = isDark ? 'text-white' : 'text-text'

  return (
    <div
      ref={containerRef}
      className="relative flex items-start justify-center"
      style={{ height: isMobile ? '60rem' : '80rem', perspective: '1000px' }}
    >
      {/* Header text — fades and moves up on scroll */}
      <motion.div
        className="absolute top-0 left-0 right-0 z-20 flex flex-col items-center pt-20 px-6"
        style={{ opacity: headerOpacity, y: headerY }}
      >
        <div className={`max-w-[800px] text-center ${textColor}`}>
          {titleComponent}
        </div>
      </motion.div>

      {/* Card container — scales, rotates, and moves on scroll */}
      <motion.div
        className={`relative w-full max-w-[1280px] mx-auto px-6 ${isMobile ? 'mt-32' : 'mt-40'}`}
        style={{
          rotateX,
          scale,
          translateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card frame */}
        <div
          className={`relative rounded-[30px] ${cardBg} ${cardBorder} overflow-hidden`}
          style={{
            height: isMobile ? '30rem' : '40rem',
            borderWidth: '4px',
            boxShadow: isDark
              ? '0 0 0 1px rgba(255,255,255,0.1), 0 20px 50px rgba(0,0,0,0.5), 0 40px 80px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
              : '0 0 0 1px rgba(0,0,0,0.05), 0 20px 50px rgba(0,0,0,0.08), 0 40px 80px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.8)',
          }}
        >
          {/* Inner content area */}
          <div
            className={`absolute inset-2 rounded-[20px] ${innerBg} overflow-hidden`}
          >
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
