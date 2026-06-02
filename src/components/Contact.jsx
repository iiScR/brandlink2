import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

export default function Contact() {
  const sectionRef = useRef()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-content', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section ref={sectionRef} className="w-full py-[120px]">
      <div className="contact-content max-w-[640px] mx-auto px-6 text-center">
        <h2 className="font-heading text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.02em] text-text mb-4">
          Let's create something extraordinary.
        </h2>
        <p className="font-body text-text-secondary text-lg mb-12">
          Tell us about your project.
        </p>

        <form onSubmit={handleSubmit} className="text-left space-y-5">
          <div>
            <label htmlFor="name" className="block font-heading text-sm font-bold text-text mb-2 tracking-[0.02em]">Name</label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="font-body w-full px-4 py-3.5 rounded-[12px] border border-border bg-bg-alt text-text text-[15px] transition-all"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-heading text-sm font-bold text-text mb-2 tracking-[0.02em]">Email</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="font-body w-full px-4 py-3.5 rounded-[12px] border border-border bg-bg-alt text-text text-[15px] transition-all"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block font-heading text-sm font-bold text-text mb-2 tracking-[0.02em]">Message</label>
            <textarea
              id="message"
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="font-body w-full px-4 py-3.5 rounded-[12px] border border-border bg-bg-alt text-text text-[15px] transition-all resize-none"
              placeholder="Tell us about your project..."
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-accent text-white font-heading text-sm font-bold uppercase tracking-[0.05em] rounded-[980px] flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,113,227,0.25)] hover:shadow-[0_0_50px_rgba(0,113,227,0.4)] transition-shadow"
          >
            {submitted ? 'Message Sent!' : 'Send Message'}
            <Send className="w-4 h-4" />
          </motion.button>
        </form>
      </div>
    </section>
  )
}
