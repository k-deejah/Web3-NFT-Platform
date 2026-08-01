import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TrendingUp, CheckCircle } from 'lucide-react'
import { mockCollections } from '../data/mockData'
import Avatar from '../components/ui/Avatar'

const CollectionsPage: React.FC = () => {
  const [sort, setSort] = useState('volume')

  const sorted = [...mockCollections].sort((a, b) => {
    if (sort === 'volume') return b.totalVolume - a.totalVolume
    if (sort === 'floor') return b.floorPrice - a.floorPrice
    if (sort === 'items') return b.items - a.items
    return 0
  })

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-white">
            Top <span className="text-gradient-purple-cyan">Collections</span>
          </h1>
          <p className="text-white/50 mt-2">Discover the most popular NFT collections on the platform.</p>
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="input-field w-full sm:w-48 cursor-pointer"
          aria-label="Sort collections"
        >
          <option value="volume">By Volume</option>
          <option value="floor">By Floor Price</option>
          <option value="items">By Items</option>
        </select>
      </div>

      {/* Table header */}
      <div className="hidden md:grid grid-cols-[40px_2fr_1fr_1fr_1fr_1fr] gap-4 px-4 py-2 text-white/40 text-xs font-semibold uppercase tracking-wider mb-2">
        <span>#</span>
        <span>Collection</span>
        <span>Floor Price</span>
        <span>Total Volume</span>
        <span>Items</span>
        <span>Owners</span>
      </div>

      <div className="space-y-3">
        {sorted.map((col, i) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={`/collections`}
              className="card card-hover grid grid-cols-1 md:grid-cols-[40px_2fr_1fr_1fr_1fr_1fr] gap-4 p-4 items-center"
            >
              <span className={`text-lg font-black w-8 ${i < 3 ? 'text-neon-cyan' : 'text-white/30'}`}>
                {i + 1}
              </span>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={col.image} alt={col.name} className="w-14 h-14 rounded-xl object-cover" onError={e => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${col.id}/100/100` }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-bold text-sm">{col.name}</h3>
                    {col.isVerified && <CheckCircle size={14} className="text-neon-cyan" />}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Avatar src={col.creator.avatar} alt={col.creator.name} size="xs" />
                    <span className="text-white/40 text-xs">{col.creator.username}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-white/40 text-xs md:hidden">Floor</p>
                <p className="text-white font-bold text-sm flex items-center gap-1">
                  <span className="text-neon-cyan">◆</span> {col.floorPrice} ETH
                </p>
              </div>

              <div>
                <p className="text-white/40 text-xs md:hidden">Volume</p>
                <div className="flex items-center gap-1">
                  <TrendingUp size={12} className="text-green-400" />
                  <p className="text-white font-bold text-sm">{col.totalVolume.toFixed(1)} ETH</p>
                </div>
              </div>

              <div>
                <p className="text-white/40 text-xs md:hidden">Items</p>
                <p className="text-white font-semibold text-sm">{col.items.toLocaleString()}</p>
              </div>

              <div>
                <p className="text-white/40 text-xs md:hidden">Owners</p>
                <p className="text-white font-semibold text-sm">{col.owners.toLocaleString()}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default CollectionsPage
