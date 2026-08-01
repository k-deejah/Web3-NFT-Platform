import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity as ActivityIcon } from 'lucide-react'
import { mockActivities } from '../data/mockData'
import Avatar from '../components/ui/Avatar'
import { Link } from 'react-router-dom'

const typeColors: Record<string, string> = {
  sale: 'bg-green-500/20 text-green-400 border-green-500/20',
  bid: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/20',
  mint: 'bg-primary-500/20 text-primary-400 border-primary-500/20',
  transfer: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20',
  list: 'bg-pink-500/20 text-pink-400 border-pink-500/20',
}

const typeIcons: Record<string, string> = {
  sale: '💰', bid: '⚡', mint: '🎨', transfer: '↗️', list: '📋'
}

const ActivityPage: React.FC = () => {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? mockActivities : mockActivities.filter(a => a.type === filter)

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <ActivityIcon size={24} className="text-primary-400" />
            <h1 className="text-3xl font-black font-display text-white">Activity Feed</h1>
          </div>
          <p className="text-white/50">Real-time marketplace transactions and events</p>
        </div>

        <div className="flex gap-2">
          {['all', 'sale', 'bid', 'mint', 'transfer', 'list'].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${filter === type ? 'bg-primary-600 text-white' : 'bg-dark-surface border border-dark-border text-white/60 hover:text-white'}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((activity, i) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            {/* NFT Image */}
            <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={activity.nft.image}
                alt={activity.nft.name}
                className="w-full h-full object-cover"
                onError={e => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${activity.nft.id}/100/100` }}
              />
            </div>

            {/* Event icon */}
            <div className="w-10 h-10 rounded-full bg-dark flex items-center justify-center text-lg flex-shrink-0 hidden sm:flex">
              {typeIcons[activity.type]}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Link to={`/nft/${activity.nft.id}`} className="text-white font-bold text-sm hover:text-primary-400 truncate">
                  {activity.nft.name}
                </Link>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${typeColors[activity.type]}`}>
                  {activity.type}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-white/40 text-xs">
                {activity.from && (
                  <div className="flex items-center gap-1">
                    <span>From</span>
                    <Avatar src={activity.from.avatar} alt={activity.from.name} size="xs" />
                    <span className="text-white/60">{activity.from.name}</span>
                  </div>
                )}
                {activity.to && (
                  <div className="flex items-center gap-1">
                    <span>To</span>
                    <Avatar src={activity.to.avatar} alt={activity.to.name} size="xs" />
                    <span className="text-white/60">{activity.to.name}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="text-right flex-shrink-0">
              {activity.price && (
                <p className="text-neon-cyan font-black text-lg">{activity.price} ETH</p>
              )}
              <p className="text-white/30 text-xs">{new Date(activity.timestamp).toLocaleString()}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {!filtered.length && (
        <div className="text-center py-20">
          <p className="text-white/50">No activity of this type yet</p>
        </div>
      )}
    </div>
  )
}

export default ActivityPage
