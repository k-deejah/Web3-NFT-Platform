import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SlidersHorizontal, Search, X, Grid, List } from 'lucide-react'
import { mockNFTs, CATEGORIES } from '../data/mockData'
import NFTGrid from '../components/nft/NFTGrid'
import type { Category, SortOption } from '../types'

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'recently_listed', label: 'Recently Listed' },
  { value: 'price_low_high', label: 'Price: Low to High' },
  { value: 'price_high_low', label: 'Price: High to Low' },
  { value: 'most_liked', label: 'Most Liked' },
  { value: 'trending', label: 'Trending' },
]

const MarketplacePage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const urlCategory = searchParams.get('category') as Category | null
  const urlSearch = searchParams.get('search') || ''

  const [category, setCategory] = useState<Category>(urlCategory || 'All')
  const [sortBy, setSortBy] = useState<SortOption>('recently_listed')
  const [search, setSearch] = useState(urlSearch)
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading] = useState(false)

  const filtered = useMemo(() => {
    let result = [...mockNFTs]

    if (category !== 'All') result = result.filter(n => n.category === category)
    if (search) result = result.filter(n =>
      n.name.toLowerCase().includes(search.toLowerCase()) ||
      n.creator.name.toLowerCase().includes(search.toLowerCase()) ||
      n.collection.toLowerCase().includes(search.toLowerCase())
    )
    if (priceMin) result = result.filter(n => n.price >= parseFloat(priceMin))
    if (priceMax) result = result.filter(n => n.price <= parseFloat(priceMax))

    switch (sortBy) {
      case 'price_low_high': return result.sort((a, b) => a.price - b.price)
      case 'price_high_low': return result.sort((a, b) => b.price - a.price)
      case 'most_liked': return result.sort((a, b) => b.likes - a.likes)
      case 'trending': return result.sort((a, b) => b.views - a.views)
      default: return result
    }
  }, [category, sortBy, search, priceMin, priceMax])

  const clearFilters = () => {
    setCategory('All'); setSortBy('recently_listed'); setSearch(''); setPriceMin(''); setPriceMax('')
  }
  const hasFilters = category !== 'All' || search || priceMin || priceMax

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black font-display text-white mb-2">
          NFT <span className="text-gradient-purple-cyan">Marketplace</span>
        </h1>
        <p className="text-white/50">Discover, collect and trade extraordinary NFTs</p>
      </div>

      {/* Search + Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search NFTs, collections, creators..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-9"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
              <X size={16} />
            </button>
          )}
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as SortOption)}
          className="input-field w-full sm:w-52 cursor-pointer"
          aria-label="Sort by"
        >
          {sortOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn-secondary px-4 flex items-center gap-2 whitespace-nowrap ${showFilters ? 'border-primary-500 text-primary-400' : ''}`}
        >
          <SlidersHorizontal size={16} />
          Filters
          {hasFilters && <span className="w-2 h-2 rounded-full bg-primary-500" />}
        </button>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-dark-surface border border-dark-border rounded-2xl p-6 mb-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="text-white/50 text-sm font-medium mb-2 block">Price Range (ETH)</label>
              <div className="flex gap-2">
                <input
                  type="number" placeholder="Min" value={priceMin} onChange={e => setPriceMin(e.target.value)}
                  className="input-field w-full text-sm" min="0" step="0.1"
                />
                <input
                  type="number" placeholder="Max" value={priceMax} onChange={e => setPriceMax(e.target.value)}
                  className="input-field w-full text-sm" min="0" step="0.1"
                />
              </div>
            </div>
            <div>
              <label className="text-white/50 text-sm font-medium mb-2 block">Blockchain</label>
              <select className="input-field w-full text-sm cursor-pointer">
                <option>All Chains</option>
                <option>Ethereum</option>
                <option>Polygon</option>
                <option>Solana</option>
              </select>
            </div>
            <div>
              <label className="text-white/50 text-sm font-medium mb-2 block">Status</label>
              <select className="input-field w-full text-sm cursor-pointer">
                <option>All</option>
                <option>Buy Now</option>
                <option>On Auction</option>
                <option>New</option>
              </select>
            </div>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="mt-4 text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1">
              <X size={14} /> Clear all filters
            </button>
          )}
        </motion.div>
      )}

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              category === cat
                ? 'bg-primary-600 text-white shadow-neon-purple'
                : 'bg-dark-surface border border-dark-border text-white/60 hover:text-white hover:border-primary-500/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-white/50 text-sm">
          <span className="text-white font-semibold">{filtered.length}</span> results
          {search && <> for "<span className="text-primary-400">{search}</span>"</>}
        </p>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg bg-primary-600/20 text-primary-400 border border-primary-500/20">
            <Grid size={16} />
          </button>
          <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <List size={16} />
          </button>
        </div>
      </div>

      <NFTGrid nfts={filtered} isLoading={isLoading} cols={4} />
    </div>
  )
}

export default MarketplacePage
