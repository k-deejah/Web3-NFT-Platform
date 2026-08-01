import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, ChevronRight, TrendingUp } from 'lucide-react'
import { mockCreators } from '../../data/mockData'
import Avatar from '../ui/Avatar'

const TopCreators: React.FC = () => {
  const sorted = [...mockCreators].sort((a, b) => b.totalVolume - a.totalVolume)

  return (
    <section className="container mx-auto px-4 lg:px-8 py-20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <div className="section-tag">
            <Award size={14} />
            Top Artists
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
            Top <span className="text-gradient-purple-cyan">Creators</span>
          </h2>
          <p className="text-white/50 mt-2">The most prolific artists on the platform this month.</p>
        </div>
        <Link to="/creators" className="btn-secondary text-sm px-5 py-2.5 flex items-center gap-2 flex-shrink-0">
          View All <ChevronRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((creator, i) => (
          <motion.div
            key={creator.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <Link to={`/profile/${creator.id}`} className="card card-hover flex items-center gap-4 p-4 group">
              {/* Rank */}
              <span className={`text-lg font-black w-6 text-center flex-shrink-0 ${i < 3 ? 'text-neon-cyan' : 'text-white/30'}`}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`}
              </span>

              <Avatar src={creator.avatar} alt={creator.name} size="lg" isVerified={creator.isVerified} ring />

              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-sm truncate group-hover:text-primary-400 transition-colors">
                  {creator.name}
                </h3>
                <p className="text-white/40 text-xs truncate">{creator.username}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp size={11} className="text-neon-cyan" />
                  <span className="text-neon-cyan text-xs font-semibold">{creator.totalVolume.toFixed(1)} ETH</span>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-white/40 text-xs">NFTs</p>
                <p className="text-white font-bold text-sm">{creator.totalNFTs}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default TopCreators
