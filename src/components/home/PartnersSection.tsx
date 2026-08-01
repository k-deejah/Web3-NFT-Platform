import React from 'react'
import { motion } from 'framer-motion'
import { PARTNER_LOGOS } from '../../data/mockData'

const PartnersSection: React.FC = () => {
  // Duplicate for infinite scroll effect
  const logos = [...PARTNER_LOGOS, ...PARTNER_LOGOS]

  return (
    <section className="py-16 border-y border-dark-border bg-dark-surface/50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 mb-8 text-center">
        <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Trusted Partners & Integrations</p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: [0, -50 * PARTNER_LOGOS.length] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex gap-12 items-center"
          style={{ width: 'max-content' }}
        >
          {logos.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="flex items-center gap-3 px-6 py-3 bg-dark-card border border-dark-border rounded-xl text-white/40 hover:text-white hover:border-primary-500/30 transition-all duration-200 cursor-pointer flex-shrink-0"
            >
              <span className="text-2xl">{logo.icon}</span>
              <span className="text-sm font-semibold whitespace-nowrap">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default PartnersSection
