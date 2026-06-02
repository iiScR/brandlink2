import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Box, ScrollText, Target } from 'lucide-react'

const services = [
  {
    icon: Box,
    title: '3D & WebGL',
    description: 'Immersive product visualizations that feel tangible',
  },
  {
    icon: ScrollText,
    title: 'Cinematic Scroll',
    description: 'Story-driven animations that guide your narrative',
  },
  {
    icon: Target,
    title: 'Conversion Design',
    description: 'Every interaction serves a business goal',
  },
]

function TiltCard({ children, className }) {
  const cardRef = useRef()
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)')

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -4
    const rotateY = ((x - centerX) / centerX) * 4
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`)
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)')
  }

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transform, transition: 'transform 0.15s ease-out' }}
    >
      {children}
    </div>
  )
}

export default function Services() {
  const sectionRef = useRef()
  const cardsRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 85%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.02em] text-text mb-4">
            What We Do
          </h2>
          <p className="font-body text-text-secondary text-lg max-w-[520px] mx-auto">
            Three pillars of digital craftsmanship.
          </p>
        </div>
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <TiltCard
              key={i}
              className="service-card glass-card rounded-[24px] p-8 transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(0,0,0,0.1)] hover:border-accent/30 cursor-default"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-bg-alt mb-6 group-hover:bg-accent/10 transition-colors">
                <service.icon className="w-6 h-6 text-text-secondary" />
              </div>
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.01em] text-text mb-3">
                {service.title}
              </h3>
              <p className="font-body text-text-secondary leading-relaxed">
                {service.description}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
