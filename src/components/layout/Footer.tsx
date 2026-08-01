import React from 'react'
import { Link } from 'react-router-dom'
import { Twitter, Instagram, Github, Youtube, Mail } from 'lucide-react'

const Footer: React.FC = () => {
  const links = {
    Marketplace: [
      { label: 'All NFTs', to: '/marketplace' },
      { label: 'Art', to: '/marketplace?category=Art' },
      { label: 'Gaming', to: '/marketplace?category=Gaming' },
      { label: 'Music', to: '/marketplace?category=Music' },
      { label: 'Photography', to: '/marketplace?category=Photography' },
    ],
    Platform: [
      { label: 'Collections', to: '/collections' },
      { label: 'Creators', to: '/creators' },
      { label: 'Activity', to: '/activity' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
    Company: [
      { label: 'About Us', to: '#' },
      { label: 'Careers', to: '#' },
      { label: 'Blog', to: '#' },
      { label: 'Press Kit', to: '#' },
    ],
    Support: [
      { label: 'Help Center', to: '#' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Privacy Policy', to: '#' },
      { label: 'Terms of Service', to: '#' },
    ],
  }

  const socials = [
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Instagram, href: '#', label: 'Instagram' },
    { Icon: Github, href: '#', label: 'GitHub' },
    { Icon: Youtube, href: '#', label: 'YouTube' },
    { Icon: Mail, href: '#', label: 'Email' },
  ]

  return (
    <footer className="bg-dark-surface border-t border-dark-border mt-20">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-neon-cyan flex items-center justify-center">
                <span className="text-white font-black">N</span>
              </div>
              <span className="text-white font-bold text-2xl font-display">
                NFT<span className="text-gradient-purple-cyan">rix</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              The premier Web3 NFT marketplace. Discover, collect, and sell extraordinary digital art and collectibles.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-dark border border-dark-border flex items-center justify-center text-white/50 hover:text-white hover:border-primary-500 hover:bg-primary-600/10 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-sm mb-4">{heading}</h4>
              <ul className="space-y-3">
                {items.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="text-white/50 text-sm hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-10 border-t border-dark-border">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Stay in the loop</h4>
              <p className="text-white/50 text-sm">Get the latest on NFT drops, market trends, and creator spotlights.</p>
            </div>
            <form
              className="flex gap-2 w-full lg:w-auto"
              onSubmit={e => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field max-w-xs"
                aria-label="Email address"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} NFTrix. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
