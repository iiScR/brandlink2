import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    title: 'FinTech Platform',
    description: '45% increase in user engagement with immersive data visualization.',
    color: '#111111',
  },
  {
    title: 'SaaS Dashboard',
    description: 'Redesigned with 3D data visualization and cinematic transitions.',
    color: '#141418',
  },
  {
    title: 'E-commerce Experience',
    description: 'Cinematic product storytelling that drives conversions.',
    color: '#0E0E12',
  },
]

function TiltProjectCard({ project, index }) {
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
    const rotateX = ((y - centerY) / centerY) * -3
    const rotateY = ((x - centerX) / centerX) * 3
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`)
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)')
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[70vw] max-w-[900px] h-full rounded-[24px] overflow-hidden group cursor-pointer shrink-0"
      style={{
        backgroundColor: project.color,
        border: '1px solid rgba(255,255,255,0.08)',
        transform: transform,
        transition: 'transform 0.2s ease-out',
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[60%] h-[65%] rounded-xl bg-bg-dark border border-border-light flex items-center justify-center shadow-2xl">
          <span className="font-heading text-4xl font-bold text-text-light/10">{project.title}</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="font-heading text-[28px] font-bold text-text-light mb-2">{project.title}</h3>
        <p className="font-body text-text-muted mb-4">{project.description}</p>
        <span className="inline-flex items-center text-accent font-heading font-bold text-sm uppercase tracking-[0.05em] group-hover:gap-2 transition-all">
          View case study <ArrowRight className="w-4 h-4 ml-1" />
        </span>
      </div>
    </div>
  )
}

export default function Showcase() {
  const sectionRef = useRef()
  const headerRef = useRef()
  const containerRef = useRef()
  const trackRef = useRef()

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const container = containerRef.current
      if (!track || !container) return

      const scrollWidth = track.scrollWidth - container.offsetWidth
      if (scrollWidth <= 0) return

      const tween = gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })

      return () => tween.kill()
    })

    return () => mm.revert()
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="showcase" className="w-full overflow-hidden">
      <div ref={headerRef} className="pt-[120px] px-6 max-w-[1200px] mx-auto mb-8">
        <h2 className="font-heading text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.02em] text-text-light mb-4">
          Selected Work
        </h2>
        <p className="font-body text-text-muted text-lg max-w-[520px]">
          Cinematic websites for brands that refuse to be ignored.
        </p>
      </div>

      {/* Desktop: Horizontal scroll */}
      <div ref={containerRef} className="hidden md:block relative h-[70vh] overflow-hidden">
        <div ref={trackRef} className="flex items-center h-full gap-8 px-6 w-max">
          {projects.map((project, i) => (
            <TiltProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>

      {/* Mobile: Vertical cards */}
      <div className="md:hidden px-6 pb-[120px] space-y-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="relative w-full h-[400px] rounded-[24px] overflow-hidden group cursor-pointer"
            style={{
              backgroundColor: project.color,
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[70%] h-[60%] rounded-xl bg-bg-dark border border-border-light flex items-center justify-center shadow-xl">
                <span className="font-heading text-3xl font-bold text-text-light/10">{project.title}</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="font-heading text-xl font-bold text-text-light mb-2">{project.title}</h3>
              <p className="font-body text-text-muted text-sm mb-3">{project.description}</p>
              <span className="inline-flex items-center text-accent font-heading font-bold text-xs uppercase tracking-[0.05em]">
                View case study <ArrowRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
