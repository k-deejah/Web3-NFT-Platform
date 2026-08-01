import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, TrendingUp, Users, Layers } from 'lucide-react'
import { mockMarketStats, mockNFTs } from '../../data/mockData'
import Avatar from '../ui/Avatar'

const stats = [
  { icon: Layers, label: 'Total NFTs', value: mockMarketStats.totalNFTs },
  { icon: Users, label: 'Creators', value: mockMarketStats.totalCreators },
  { icon: TrendingUp, label: 'Total Volume', value: mockMarketStats.totalVolume },
  { icon: Zap, label: 'Total Sales', value: mockMarketStats.totalSales },
]

const HeroSection: React.FC = () => {
  const featuredNFT = mockNFTs[9] // Matrix Mind

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-600 rounded-full blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-neon-cyan rounded-full blur-[100px] opacity-15 animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-neon-pink rounded-full blur-[80px] opacity-10 animate-pulse" style={{ animationDelay: '4s' }} />
        <div className="bg-grid absolute inset-0 opacity-30" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-24 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="section-tag mb-6">
                <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                The Premier Web3 NFT Marketplace
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-display leading-[1.05] tracking-tight mb-6">
                Buy, Create &{' '}
                <span className="block">Sell</span>
                <span className="text-gradient-purple-cyan">Unique NFTs</span>
                <span className="block text-white/80 text-4xl sm:text-5xl lg:text-6xl mt-1">File.</span>
              </h1>

              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
                Discover extraordinary digital art, collect rare NFTs, and connect with the world's most innovative creators in one seamless Web3 experience.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/marketplace" className="btn-primary text-base px-8 py-4">
                  <Zap size={18} />
                  Explore NFTs
                </Link>
                <Link to="/marketplace?create=true" className="btn-secondary text-base px-8 py-4">
                  Create NFT
                </Link>
              </div>

              {/* Recent bidders */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {mockNFTs.slice(0, 4).map((nft, i) => (
                    <Avatar
                      key={nft.id}
                      src={nft.creator.avatar}
                      alt={nft.creator.name}
                      size="sm"
                      ring
                      className={`ring-dark ${i === 0 ? 'z-40' : i === 1 ? 'z-30' : i === 2 ? 'z-20' : 'z-10'}`}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">22,000+ creators</p>
                  <p className="text-white/50 text-xs">joined this month</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Featured NFT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/30 to-neon-cyan/20 blur-3xl rounded-3xl" />

              {/* Main NFT card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative gradient-border rounded-3xl p-1 shadow-neon-purple"
              >
                <div className="bg-dark-card rounded-[22px] overflow-hidden w-72 sm:w-80">
                  <div className="relative">
                    <img
                      src={featuredNFT.image}
                      alt={featuredNFT.name}
                      className="w-full aspect-square object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-primary-600/80 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                        ⚡ Live Auction
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Avatar src={featuredNFT.creator.avatar} alt={featuredNFT.creator.name} size="xs" isVerified />
                      <span className="text-white/50 text-xs">{featuredNFT.creator.username}</span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-4">{featuredNFT.name}</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/40 text-xs mb-1">Current Bid</p>
                        <p className="text-neon-cyan font-black text-xl">
                          {featuredNFT.highestBid} ETH
                        </p>
                      </div>
                      <Link
                        to={`/nft/${featuredNFT.id}`}
                        className="px-5 py-2 bg-primary-600 hover:bg-primary-500 text-white text-sm font-bold rounded-xl transition-all hover:shadow-neon-purple"
                      >
                        Bid Now
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating stat cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-16 top-1/3 glass rounded-2xl px-4 py-3 shadow-card hidden sm:block"
              >
                <p className="text-white/50 text-xs">Highest Sale</p>
                <p className="text-white font-bold text-lg">8.0 ETH</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -right-10 bottom-1/4 glass rounded-2xl px-4 py-3 shadow-card hidden sm:block"
              >
                <p className="text-white/50 text-xs">Total Views</p>
                <p className="text-white font-bold text-lg">{featuredNFT.views.toLocaleString()}</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 lg:p-8 glass rounded-2xl"
        >
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Icon size={16} className="text-primary-400" />
                <span className="text-white/50 text-xs">{label}</span>
              </div>
              <p className="text-white font-black text-2xl lg:text-3xl">{value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
