import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { mockCreators } from '../data/mockData'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'

const CreatorsPage: React.FC = () => {
  const [search, setSearch] = useState('')

  const filtered = mockCreators.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.username.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-white">
            Top <span className="text-gradient-purple-cyan">Creators</span>
          </h1>
          <p className="text-white/50 mt-2">The most talented artists shaping the Web3 art world.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search creators..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((creator, i) => (
          <motion.div
            key={creator.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link to={`/profile/${creator.id}`} className="card card-hover block overflow-hidden group">
              {/* Cover */}
              <div className="h-28 bg-gradient-to-br from-primary-900 to-dark overflow-hidden relative">
                <img
                  src={creator.coverImage}
                  alt=""
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card/80 to-transparent" />
              </div>

              <div className="px-5 pb-5">
                {/* Avatar (overlapping cover) */}
                <div className="-mt-7 mb-3">
                  <Avatar src={creator.avatar} alt={creator.name} size="xl" isVerified={creator.isVerified} ring className="ring-dark-card" />
                </div>

                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-white font-bold text-lg group-hover:text-primary-400 transition-colors">{creator.name}</h3>
                    <p className="text-white/40 text-sm">{creator.username}</p>
                  </div>
                  {creator.isVerified && <Badge variant="info">Verified</Badge>}
                </div>

                <p className="text-white/50 text-sm line-clamp-2 mb-4">{creator.bio}</p>

                <div className="grid grid-cols-3 gap-3 p-3 bg-dark rounded-xl">
                  {[
                    { label: 'Volume', value: `${creator.totalVolume.toFixed(0)} ETH` },
                    { label: 'Items', value: creator.totalNFTs },
                    { label: 'Followers', value: creator.followers >= 1000 ? `${(creator.followers / 1000).toFixed(1)}k` : creator.followers },
                  ].map(({ label, value }) => (
                    <div key={label} className="text-center">
                      <p className="text-white font-bold text-sm">{value}</p>
                      <p className="text-white/40 text-xs">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {!filtered.length && (
        <div className="text-center py-20">
          <p className="text-white/50">No creators match your search</p>
        </div>
      )}
    </div>
  )
}

export default CreatorsPage
