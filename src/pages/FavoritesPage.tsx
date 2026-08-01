import React from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { mockNFTs } from '../data/mockData'
import { useApp } from '../context/AppContext'
import NFTGrid from '../components/nft/NFTGrid'
import EmptyState from '../components/ui/EmptyState'

const FavoritesPage: React.FC = () => {
  const { favorites } = useApp()
  const favoriteNFTs = mockNFTs.filter(nft => favorites.includes(nft.id))

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Heart size={28} className="text-neon-pink" fill="currentColor" />
          <h1 className="text-3xl sm:text-4xl font-black font-display text-white">
            My <span className="text-gradient-pink-purple">Favorites</span>
          </h1>
        </div>
        <p className="text-white/50">Your personal NFT watchlist — {favoriteNFTs.length} items saved</p>
      </div>

      {favoriteNFTs.length === 0 ? (
        <EmptyState
          type="favorites"
          action={<Link to="/marketplace" className="btn-primary">Explore NFTs</Link>}
        />
      ) : (
        <NFTGrid nfts={favoriteNFTs} cols={4} />
      )}
    </div>
  )
}

export default FavoritesPage
