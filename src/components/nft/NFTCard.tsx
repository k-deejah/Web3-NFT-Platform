import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye, Clock, Zap } from 'lucide-react'
import { clsx } from 'clsx'
import type { NFT } from '../../types'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { useApp } from '../../context/AppContext'

interface NFTCardProps {
  nft: NFT
  index?: number
  variant?: 'default' | 'compact' | 'featured'
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, index = 0 }) => {
  const { favorites, toggleFavorite } = useApp()
  const [imgError, setImgError] = useState(false)
  const isFavorited = favorites.includes(nft.id)

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(nft.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      <Link to={`/nft/${nft.id}`} className="nft-card block group">
        {/* Image */}
        <div className="relative overflow-hidden aspect-square bg-dark-surface">
          <img
            src={imgError ? `https://picsum.photos/seed/${nft.id}/400/400` : nft.image}
            alt={nft.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {nft.isTrending && (
              <Badge variant="warning">
                <Zap size={10} /> Trending
              </Badge>
            )}
            {nft.highestBid && (
              <Badge variant="info">
                <Clock size={10} /> Live Bid
              </Badge>
            )}
          </div>

          {/* Favorite button */}
          <button
            onClick={handleFavorite}
            className={clsx(
              'absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200',
              isFavorited
                ? 'bg-red-500/80 text-white'
                : 'bg-black/40 text-white/70 hover:bg-red-500/80 hover:text-white opacity-0 group-hover:opacity-100'
            )}
            aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart size={14} fill={isFavorited ? 'currentColor' : 'none'} />
          </button>

          {/* Bottom overlay info */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1 text-white/70 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye size={12} />
            <span>{nft.views.toLocaleString()}</span>
          </div>
        </div>

        {/* Card body */}
        <div className="p-4 space-y-3">
          {/* Creator */}
          <div className="flex items-center gap-2">
            <Avatar src={nft.creator.avatar} alt={nft.creator.name} size="xs" isVerified={nft.creator.isVerified} />
            <span className="text-white/50 text-xs truncate">{nft.creator.username}</span>
          </div>

          {/* Name */}
          <h3 className="font-bold text-white text-sm leading-snug line-clamp-1 group-hover:text-primary-400 transition-colors">
            {nft.name}
          </h3>

          {/* Price row */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/40 text-xs mb-0.5">
                {nft.highestBid ? 'Highest Bid' : 'Price'}
              </p>
              <p className="text-white font-bold text-sm flex items-center gap-1">
                <span className="text-neon-cyan">◆</span>
                {nft.highestBid ?? nft.price} {nft.currency}
              </p>
            </div>

            <div className="flex items-center gap-1 text-white/40 text-xs">
              <Heart size={12} />
              <span>{nft.likes}</span>
            </div>
          </div>

          {/* Buy / Bid button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full py-2 rounded-xl text-sm font-semibold transition-all duration-200 bg-primary-600/20 hover:bg-primary-600 text-primary-400 hover:text-white border border-primary-500/20 hover:border-primary-500 opacity-0 group-hover:opacity-100 focus:opacity-100"
            onClick={(e) => e.preventDefault()}
          >
            {nft.highestBid ? '⚡ Place Bid' : '🛒 Buy Now'}
          </motion.button>
        </div>
      </Link>
    </motion.div>
  )
}

export default NFTCard
