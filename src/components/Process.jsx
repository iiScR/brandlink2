import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const steps = [
  {
    num: '01',
    title: 'Discovery & Strategy',
    description: 'We learn your brand, goals, and audience. Deep market research and competitive analysis shape our foundation.',
  },
  {
    num: '02',
    title: '3D & Motion Design',
    description: 'Cinematic animations crafted to your story. Every transition, every scroll, every interaction is intentional.',
  },
  {
    num: '03',
    title: 'Launch & Scale',
    description: 'Your site goes live, we optimize continuously. Performance tuning, A/B testing, and ongoing support.',
  },
]

export default function Process() {
  const sectionRef = useRef()
  const progressRef = useRef()
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const progress = self.progress
            const stepIndex = Math.min(Math.floor(progress * 3), 2)
            setActiveStep(stepIndex)
            if (progressRef.current) {
              progressRef.current.style.height = `${progress * 100}%`
            }
          },
        },
      })

      // Step content crossfade
      const stepEls = sectionRef.current.querySelectorAll('.process-step-content')
      stepEls.forEach((el, i) => {
        if (i === 0) {
          gsap.set(el, { opacity: 1, y: 0 })
        } else {
          gsap.set(el, { opacity: 0, y: 40 })
        }
      })

      stepEls.forEach((el, i) => {
        if (i > 0) {
          tl.to(stepEls[i - 1], { opacity: 0, y: -40, duration: 0.3 }, i - 0.7)
            .fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, i - 0.4)
        }
      })

      return () => tl.kill()
    })

    // Mobile: simple scroll reveal
    mm.add('(max-width: 767px)', () => {
      gsap.from('.process-step-mobile', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full min-h-[100dvh]">
      {/* Desktop pinned layout */}
      <div className="hidden md:flex max-w-[1200px] mx-auto px-6 h-[100dvh]">
        {/* Left sticky column */}
        <div className="w-[35%] flex flex-col justify-center pr-12 relative">
          <div className="absolute left-[36px] top-[20%] bottom-[20%] w-[2px] rounded-full bg-white/10">
            <div
              ref={progressRef}
              className="w-full bg-accent rounded-full transition-none"
              style={{ height: '0%' }}
            />
          </div>
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`flex items-center gap-6 transition-opacity duration-500 ${
                  i === activeStep ? 'opacity-100' : 'opacity-30'
                }`}
              >
                <div
                  className={`w-[74px] h-[74px] rounded-full flex items-center justify-center font-heading text-[28px] font-bold shrink-0 transition-colors duration-500 ${
                    i === activeStep
                      ? 'bg-accent text-white shadow-[0_0_30px_rgba(0,113,227,0.3)]'
                      : 'bg-white/10 text-white/40'
                  }`}
                >
                  {step.num}
                </div>
                <span className="font-heading text-lg font-bold text-white">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right content column */}
        <div className="w-[65%] flex items-center relative">
          {steps.map((step, i) => (
            <div
              key={i}
              className="process-step-content absolute inset-0 flex flex-col justify-center"
            >
              <span className="font-heading text-sm font-bold text-accent uppercase tracking-[0.1em] mb-4">
                Step {step.num}
              </span>
              <h3 className="font-heading text-[clamp(28px,3vw,40px)] font-bold text-white mb-6 leading-tight">
                {step.title}
              </h3>
              <p className="font-body text-lg leading-relaxed max-w-[480px] text-white/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden py-[120px] px-6 max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.02em] text-white mb-4">
            Our Process
          </h2>
          <p className="font-body text-lg max-w-[520px] mx-auto text-white/60">
            Simple, proven, and built for results.
          </p>
        </div>
        <div className="space-y-12">
          {steps.map((step, i) => (
            <div key={i} className="process-step-mobile">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-heading text-lg font-bold">
                  {step.num}
                </div>
                <h3 className="font-heading text-xl font-bold text-white">{step.title}</h3>
              </div>
              <p className="font-body leading-relaxed pl-16 text-white/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
