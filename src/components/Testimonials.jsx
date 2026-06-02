import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StaggeredCards from './StaggeredCards'
import { Quote, Zap, Globe, Shield } from 'lucide-react'

const testimonials = [
  {
    title: 'Game-changing platform',
    description: 'The 3D scroll effects completely transformed how our users engage with content. Engagement up 340%.',
    author: 'Sarah Chen, CEO',
    icon: <Quote className="w-5 h-5" />,
  },
  {
    title: 'Worth every penny',
    description: 'Our conversion rate doubled within the first month. The cinematic quality is unmatched in the industry.',
    author: 'Marcus Webb, Founder',
    icon: <Zap className="w-5 h-5" />,
  },
  {
    title: 'Seamless collaboration',
    description: 'The team understood our vision immediately and delivered beyond expectations. Truly world-class work.',
    author: 'Elena Rossi, CMO',
    icon: <Globe className="w-5 h-5" />,
  },
  {
    title: 'Future-proof design',
    description: 'Two years later and our site still feels cutting edge. The 3D elements age incredibly well.',
    author: 'James Park, CTO',
    icon: <Shield className="w-5 h-5" />,
  },
]

export default function Testimonials() {
  const sectionRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="testimonials-header text-center mb-16">
          <h2 className="font-heading text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.02em] text-text mb-4">
            Client Stories
          </h2>
          <p className="font-body text-text-secondary text-lg max-w-[520px] mx-auto">
            What our partners say about working with us.
          </p>
        </div>
        <StaggeredCards data={testimonials} columns={4} cardStyle="glass" />
      </div>
    </section>
  )
}
