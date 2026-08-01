import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, Wallet, Menu, X, ChevronDown, LogOut, User, LayoutDashboard, Heart } from 'lucide-react'
import { clsx } from 'clsx'
import { useApp } from '../../context/AppContext'
import Avatar from '../ui/Avatar'
import { mockCreators } from '../../data/mockData'

const navLinks = [
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'Collections', to: '/collections' },
  { label: 'Creators', to: '/creators' },
  { label: 'Activity', to: '/activity' },
]

const Navbar: React.FC = () => {
  const {
    isWalletConnected, walletInfo, disconnectWallet,
    notifications, unreadCount, markAllRead, markRead,
    searchQuery, setSearchQuery, setShowWalletModal,
    isMobileMenuOpen, setIsMobileMenuOpen,
  } = useApp()

  const [isScrolled, setIsScrolled] = useState(false)
  const [showNotifs, setShowNotifs] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [isSearchVisible, setIsSearchVisible] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery)}`)
      setIsSearchVisible(false)
    }
  }

  const currentUser = mockCreators[0]

  return (
    <header className={clsx(
      'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
      isScrolled ? 'bg-dark/90 backdrop-blur-xl border-b border-dark-border shadow-lg' : 'bg-transparent'
    )}>
      <nav className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-neon-cyan flex items-center justify-center">
            <span className="text-white font-black text-sm">N</span>
          </div>
          <span className="text-white font-bold text-xl font-display tracking-tight">
            NFT<span className="text-gradient-purple-cyan">rix</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                isActive ? 'text-white bg-primary-600/20' : 'text-white/60 hover:text-white hover:bg-white/5'
              )}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Search bar (desktop) */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-xs lg:max-w-sm">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search NFTs, collections..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-dark-surface border border-dark-border rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </form>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Mobile search */}
          <button
            onClick={() => { setIsSearchVisible(!isSearchVisible); setTimeout(() => searchRef.current?.focus(), 100) }}
            className="md:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifs(!showNotifs); setShowUserMenu(false) }}
              className="relative p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all"
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
              )}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-dark-surface border border-dark-border rounded-2xl shadow-2xl overflow-hidden"
                >
                  <div className="flex items-center justify-between p-4 border-b border-dark-border">
                    <span className="font-bold text-white">Notifications</span>
                    <button onClick={markAllRead} className="text-primary-400 text-xs hover:text-primary-300">Mark all read</button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map(n => (
                      <button
                        key={n.id}
                        onClick={() => markRead(n.id)}
                        className={clsx(
                          'w-full flex gap-3 p-3 hover:bg-white/5 transition-colors text-left',
                          !n.isRead && 'bg-primary-600/5'
                        )}
                      >
                        <div className="w-8 h-8 rounded-full bg-primary-600/20 flex items-center justify-center flex-shrink-0 text-sm">
                          {n.type === 'bid' ? '⚡' : n.type === 'sale' ? '💰' : n.type === 'follow' ? '👤' : n.type === 'like' ? '❤️' : '🔔'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-xs font-semibold">{n.title}</p>
                          <p className="text-white/50 text-xs line-clamp-2 mt-0.5">{n.message}</p>
                        </div>
                        {!n.isRead && <span className="w-2 h-2 rounded-full bg-primary-500 mt-1 flex-shrink-0" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Wallet / User */}
          {isWalletConnected ? (
            <div className="relative">
              <button
                onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifs(false) }}
                className="flex items-center gap-2 px-3 py-1.5 bg-dark-surface border border-dark-border rounded-xl hover:border-primary-500/50 transition-all"
              >
                <Avatar src={currentUser.avatar} alt={currentUser.name} size="xs" />
                <span className="text-white text-sm font-medium hidden sm:block">{walletInfo?.address}</span>
                <ChevronDown size={14} className="text-white/40" />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-56 bg-dark-surface border border-dark-border rounded-2xl shadow-2xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-dark-border">
                      <p className="text-white font-semibold text-sm">{currentUser.name}</p>
                      <p className="text-white/50 text-xs mt-0.5">{walletInfo?.balance} {walletInfo?.currency}</p>
                    </div>
                    {[
                      { icon: User, label: 'Profile', to: `/profile/${currentUser.id}` },
                      { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
                      { icon: Heart, label: 'Favorites', to: '/favorites' },
                    ].map(({ icon: Icon, label, to }) => (
                      <Link
                        key={label}
                        to={to}
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm"
                      >
                        <Icon size={16} />
                        {label}
                      </Link>
                    ))}
                    <div className="border-t border-dark-border">
                      <button
                        onClick={() => { disconnectWallet(); setShowUserMenu(false) }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all text-sm"
                      >
                        <LogOut size={16} />
                        Disconnect Wallet
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={() => setShowWalletModal(true)}
              className="btn-primary py-2 px-4 text-sm hidden sm:flex"
            >
              <Wallet size={16} />
              Connect Wallet
            </button>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile search overlay */}
      <AnimatePresence>
        {isSearchVisible && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-surface border-b border-dark-border px-4 py-3"
          >
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                ref={searchRef}
                type="text"
                placeholder="Search NFTs, collections..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 bg-dark border border-dark-border rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary-500"
              />
              <button type="submit" className="btn-primary py-2 px-4 text-sm">Go</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark-surface border-b border-dark-border"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => clsx(
                    'block px-4 py-3 rounded-xl text-sm font-medium transition-all',
                    isActive ? 'text-white bg-primary-600/20' : 'text-white/60 hover:text-white hover:bg-white/5'
                  )}
                >
                  {link.label}
                </NavLink>
              ))}
              {!isWalletConnected && (
                <button
                  onClick={() => { setShowWalletModal(true); setIsMobileMenuOpen(false) }}
                  className="btn-primary w-full mt-2 text-sm"
                >
                  <Wallet size={16} />
                  Connect Wallet
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click-outside handler */}
      {(showNotifs || showUserMenu) && (
        <div className="fixed inset-0 z-[-1]" onClick={() => { setShowNotifs(false); setShowUserMenu(false) }} />
      )}
    </header>
  )
}

export default Navbar
