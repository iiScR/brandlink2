import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const stats = [
  { value: 500, suffix: 'M+', label: 'Client capital raised' },
  { value: 2, suffix: 'x', label: 'Repeat engagement' },
  { value: 35, suffix: '%', label: 'Avg conversion lift' },
  { value: 5.0, suffix: '', label: 'Clutch rating', isFloat: true },
]

function AnimatedStat({ target, suffix, isFloat }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const hasAnimated = useRef(false)

  useEffect(() => {
    const obj = { val: 0 }
    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          onUpdate: () => {
            setCount(isFloat ? obj.val.toFixed(1) : Math.floor(obj.val))
          },
        })
      },
    })
  }, [target, isFloat])

  return (
    <span ref={ref} className="font-heading text-[clamp(40px,5vw,56px)] font-bold text-accent">
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  const sectionRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-item flex flex-col items-center text-center p-8 rounded-[24px] bg-white/80"
            >
              <AnimatedStat target={stat.value} suffix={stat.suffix} isFloat={stat.isFloat} />
              <span className="font-heading text-xs font-bold text-text-secondary mt-3 tracking-[0.05em] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
