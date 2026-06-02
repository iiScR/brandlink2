import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Smoothly animates page background color as user scrolls through sections.
 * Also toggles a dark-mode state for sections on black backgrounds.
 *
 * @param {React.RefObject} bgRef - ref to the fixed background div
 * @param {Array} sections - array of { ref, color, dark? } objects
 * @returns {boolean} isDark
 */
export function useScrollBackground(bgRef, sections) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    let ctx

    const timer = setTimeout(() => {
      if (!bgRef.current) return

      ctx = gsap.context(() => {
        sections.forEach((section, i) => {
          if (!section.ref.current) return

          const prevColor = i > 0 ? sections[i - 1].color : section.color

          // Smooth background color transition
          gsap.fromTo(
            bgRef.current,
            { backgroundColor: prevColor },
            {
              backgroundColor: section.color,
              scrollTrigger: {
                trigger: section.ref.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )

          // Toggle dark mode for black-background sections
          if (section.dark) {
            ScrollTrigger.create({
              trigger: section.ref.current,
              start: 'top 60%',
              end: 'bottom 40%',
              onEnter: () => setIsDark(true),
              onLeave: () => setIsDark(false),
              onEnterBack: () => setIsDark(true),
              onLeaveBack: () => setIsDark(false),
            })
          }
        })
      })
    }, 100)

    return () => {
      clearTimeout(timer)
      if (ctx) ctx.revert()
    }
  }, [])

  return isDark
}
