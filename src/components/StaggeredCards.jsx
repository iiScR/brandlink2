import { motion } from 'framer-motion'

/**
 * StaggeredCards — Slush.app-style card reveal
 *
 * Cards fade up one after another as the section scrolls into view.
 * Uses Framer Motion's whileInView + staggerChildren for the effect.
 *
 * @param {Array} data — array of card objects: { title, description, icon?, author? }
 * @param {number} columns — grid columns on desktop (default: 3)
 * @param {string} cardStyle — "glass" | "solid" (default: "glass")
 */

export default function StaggeredCards({ data = [], columns = 3, cardStyle = 'glass' }) {
  // Container animation config — staggerChildren controls the delay between each card
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1, // 0.1s delay between each card
      },
    },
  }

  // Single card animation config
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  // Grid classes based on columns prop
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  }

  // Card background based on style prop
  const bgClass =
    cardStyle === 'glass'
      ? 'bg-white/70 backdrop-blur-[16px] border border-black/[0.06]'
      : 'bg-white border border-black/[0.06]'

  return (
    <motion.div
      className={`grid grid-cols-1 ${gridCols[columns] || 'md:grid-cols-3'} gap-6`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} // trigger once when 20% visible
    >
      {data.map((card, i) => (
        <motion.div
          key={i}
          variants={cardVariants}
          className={`${bgClass} rounded-[20px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:border-accent/40 cursor-default`}
        >
          {/* Optional icon */}
          {card.icon && (
            <div className="mb-4">
              {typeof card.icon === 'string' ? (
                <img src={card.icon} alt="" className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-bg-alt text-text-secondary">
                  {card.icon}
                </div>
              )}
            </div>
          )}

          {/* Title */}
          {card.title && (
            <h3 className="font-heading text-lg font-bold text-text mb-2 leading-snug">
              {card.title}
            </h3>
          )}

          {/* Description */}
          {card.description && (
            <p className="font-body text-text-secondary text-[15px] leading-relaxed">
              {card.description}
            </p>
          )}

          {/* Optional author */}
          {card.author && (
            <div className="mt-4 pt-4 border-t border-black/[0.04]">
              <span className="font-heading text-sm font-bold text-text">{card.author}</span>
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}

/* ───────── Example Usage ─────────

import StaggeredCards from './components/StaggeredCards'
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

// In your JSX:
<StaggeredCards data={testimonials} columns={3} cardStyle="glass" />

*/
