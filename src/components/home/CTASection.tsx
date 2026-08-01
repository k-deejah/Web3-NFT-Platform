import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const CTASection: React.FC = () => {
  const { setShowWalletModal } = useApp()

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary-600/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="section-tag mx-auto">
            <Mail size={14} />
            Get in Touch
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display text-white mt-4 mb-6">
            Get in <span className="text-gradient-purple-cyan">Touch</span>
          </h2>
          <p className="text-white/50 text-lg mb-10 leading-relaxed">
            Have questions about NFTrix? Want to collaborate or list your collection?
            We'd love to hear from you.
          </p>

          {/* Contact form */}
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-8"
            onSubmit={e => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address..."
              className="input-field flex-1"
              aria-label="Email address"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              <Send size={16} />
              Get Started
            </button>
          </form>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowWalletModal(true)}
              className="btn-gradient px-8 py-4 text-base"
            >
              Connect Your Wallet
            </button>
            <Link to="/marketplace" className="btn-secondary px-8 py-4 text-base">
              Browse Collections
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-8 mt-12 flex-wrap">
            {[
              { label: 'Gas-free minting', icon: '⚡' },
              { label: 'Instant settlement', icon: '🔒' },
              { label: '24/7 support', icon: '💬' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2 text-white/50 text-sm">
                <span>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
