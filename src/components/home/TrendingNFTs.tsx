import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TrendingUp, ChevronRight } from 'lucide-react'
import { mockNFTs, CATEGORIES } from '../../data/mockData'
import NFTCard from '../nft/NFTCard'
import type { Category } from '../../types'

const TrendingNFTs: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const categories = CATEGORIES.slice(0, 7) // Show first 7

  const filtered = activeCategory === 'All'
    ? mockNFTs.filter(n => n.isTrending || n.isFeatured)
    : mockNFTs.filter(n => n.category === activeCategory)

  return (
    <section className="container mx-auto px-4 lg:px-8 py-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <div className="section-tag">
            <TrendingUp size={14} />
            Most Popular NFTs
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
            Trending <span className="text-gradient-purple-cyan">NFTs</span>
          </h2>
          <p className="text-white/50 mt-2 max-w-md">
            Explore the hottest digital assets right now, curated by our community.
          </p>
        </div>
        <Link
          to="/marketplace"
          className="btn-secondary text-sm px-5 py-2.5 flex items-center gap-2 flex-shrink-0"
        >
          View All <ChevronRight size={16} />
        </Link>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-neon-purple'
                : 'bg-dark-surface border border-dark-border text-white/60 hover:text-white hover:border-primary-500/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* NFT Grid */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {(filtered.length ? filtered : mockNFTs).slice(0, 8).map((nft, i) => (
          <NFTCard key={nft.id} nft={nft} index={i} />
        ))}
      </motion.div>

      {/* Load more */}
      <div className="text-center mt-10">
        <Link to="/marketplace" className="btn-secondary px-8 py-3">
          Load More NFTs
        </Link>
      </div>
    </section>
  )
}

export default TrendingNFTs
