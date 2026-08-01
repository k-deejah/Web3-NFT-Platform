import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { HOW_IT_WORKS } from '../../data/mockData'

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-tag mx-auto">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white mt-2">
            How to Sell Your{' '}
            <span className="text-gradient-purple-cyan">NFT Files.</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto text-lg">
            List your NFTs and reach millions of collectors worldwide in just a few simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="absolute top-14 left-1/4 right-1/4 h-px bg-gradient-to-r from-primary-500/0 via-primary-500/50 to-primary-500/0 hidden lg:block" />

          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="card p-6 h-full group hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300">
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {step.icon}
                  </div>
                  <span className="text-5xl font-black text-white/5 font-display">{step.step}</span>
                </div>

                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-primary-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow between steps (desktop) */}
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="absolute top-14 -right-3 z-10 hidden lg:flex items-center">
                  <div className="w-6 h-6 rounded-full bg-dark-surface border border-primary-500/40 flex items-center justify-center">
                    <ArrowRight size={12} className="text-primary-400" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/marketplace" className="btn-primary px-10 py-4 text-base">
            Start Creating Now
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
