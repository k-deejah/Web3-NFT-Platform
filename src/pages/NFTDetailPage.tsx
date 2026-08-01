import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye, Clock, Shield, ChevronRight, ExternalLink, Copy, Check, Zap } from 'lucide-react'
import { mockNFTs } from '../data/mockData'
import { useApp } from '../context/AppContext'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import NFTCard from '../components/nft/NFTCard'

const NFTDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { favorites, toggleFavorite, setShowWalletModal, isWalletConnected } = useApp()
  const navigate = useNavigate()

  const nft = mockNFTs.find(n => n.id === id)
  const [bidAmount, setBidAmount] = useState('')
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<'details' | 'bids' | 'history'>('details')
  const [imgError, setImgError] = useState(false)

  if (!nft) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-white/50 text-xl">NFT not found</p>
        <button onClick={() => navigate('/marketplace')} className="btn-primary mt-4">Back to Marketplace</button>
      </div>
    )
  }

  const isFavorited = favorites.includes(nft.id)
  const related = mockNFTs.filter(n => n.collection === nft.collection && n.id !== nft.id).slice(0, 4)

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleBuyOrBid = () => {
    if (!isWalletConnected) { setShowWalletModal(true); return }
    // Simulate
  }

  const mockBids = [
    { user: nft.creator, amount: nft.highestBid ?? nft.price, time: '2 hours ago' },
    { user: { ...nft.creator, name: 'Anonymous Bidder', avatar: 'https://picsum.photos/seed/bid1/50/50' }, amount: (nft.highestBid ?? nft.price) - 0.2, time: '5 hours ago' },
    { user: { ...nft.creator, name: 'Crypto Whale', avatar: 'https://picsum.photos/seed/bid2/50/50' }, amount: (nft.highestBid ?? nft.price) - 0.5, time: '1 day ago' },
  ]

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
        <Link to="/" className="hover:text-white">Home</Link>
        <ChevronRight size={14} />
        <Link to="/marketplace" className="hover:text-white">Marketplace</Link>
        <ChevronRight size={14} />
        <span className="text-white">{nft.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left — Image */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="sticky top-24 space-y-4">
            <div className="relative rounded-3xl overflow-hidden aspect-square bg-dark-surface gradient-border">
              <img
                src={imgError ? `https://picsum.photos/seed/${nft.id}/600/600` : nft.image}
                alt={nft.name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
              {nft.isTrending && (
                <div className="absolute top-4 left-4">
                  <Badge variant="warning"><Zap size={10} /> Trending</Badge>
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={() => toggleFavorite(nft.id)} className={`p-2.5 rounded-xl backdrop-blur-md transition-all ${isFavorited ? 'bg-red-500/80' : 'bg-black/40 hover:bg-red-500/60'}`}>
                  <Heart size={16} className="text-white" fill={isFavorited ? 'white' : 'none'} />
                </button>
                <button onClick={handleCopy} className="p-2.5 rounded-xl bg-black/40 backdrop-blur-md hover:bg-white/20 transition-all">
                  {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} className="text-white" />}
                </button>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/70 text-sm">
                <Eye size={14} />
                <span>{nft.views.toLocaleString()} views</span>
              </div>
            </div>

            {/* Attributes */}
            <div className="card p-5">
              <h4 className="text-white font-bold mb-4">Properties</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {nft.attributes.map(attr => (
                  <div key={attr.trait_type} className="bg-primary-600/10 border border-primary-500/20 rounded-xl p-3 text-center">
                    <p className="text-primary-400 text-xs font-semibold uppercase mb-1">{attr.trait_type}</p>
                    <p className="text-white font-bold text-sm">{attr.value}</p>
                    {attr.rarity && <p className="text-white/40 text-xs mt-1">{attr.rarity}% have this</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — Info */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <div className="space-y-6">
            {/* Collection & name */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Link to={`/collections`} className="text-primary-400 text-sm hover:text-primary-300 font-semibold">{nft.collection}</Link>
                {nft.isVerified && <Badge variant="info">Verified</Badge>}
                <Badge variant="gray">{nft.blockchain}</Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black font-display text-white mb-2">{nft.name}</h1>
              <p className="text-white/50 text-sm">Token ID: <span className="text-white font-mono">{nft.tokenId}</span></p>
            </div>

            {/* Creator & Owner */}
            <div className="grid grid-cols-2 gap-4">
              {[{ label: 'Creator', user: nft.creator }, { label: 'Owner', user: nft.owner }].map(({ label, user }) => (
                <Link key={label} to={`/profile/${user.id}`} className="card p-4 flex items-center gap-3 hover:border-primary-500/30 transition-all">
                  <Avatar src={user.avatar} alt={user.name} size="md" isVerified={user.isVerified} />
                  <div>
                    <p className="text-white/40 text-xs">{label}</p>
                    <p className="text-white font-semibold text-sm">{user.name}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Price / Bid */}
            <div className="card p-6">
              {nft.highestBid ? (
                <>
                  <div className="flex items-center gap-3 mb-2">
                    <Clock size={16} className="text-neon-cyan" />
                    <span className="text-white/60 text-sm">Auction ends soon</span>
                  </div>
                  <div className="flex items-end gap-3 mb-6">
                    <div>
                      <p className="text-white/40 text-xs mb-1">Current Bid</p>
                      <p className="text-neon-cyan font-black text-4xl">{nft.highestBid} <span className="text-xl">ETH</span></p>
                    </div>
                    <p className="text-white/40 text-sm pb-2">≈ ${(nft.highestBid * 2380).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-3 mb-3">
                    <input
                      type="number"
                      placeholder={`Min bid: ${(nft.highestBid + 0.1).toFixed(1)} ETH`}
                      value={bidAmount}
                      onChange={e => setBidAmount(e.target.value)}
                      className="input-field flex-1 text-sm"
                    />
                    <button onClick={handleBuyOrBid} className="btn-primary px-6 whitespace-nowrap">
                      Place Bid
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-white/40 text-xs mb-1">Price</p>
                  <p className="text-white font-black text-4xl mb-1">{nft.price} <span className="text-xl">{nft.currency}</span></p>
                  <p className="text-white/40 text-sm mb-6">≈ ${(nft.price * 2380).toLocaleString()}</p>
                  <button onClick={handleBuyOrBid} className="btn-primary w-full py-4 text-base">
                    Buy Now
                  </button>
                </>
              )}
              <div className="flex items-center gap-2 mt-4 text-white/40 text-xs">
                <Shield size={12} />
                <span>Protected by NFTrix secure purchase guarantee</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="card overflow-hidden">
              <div className="flex border-b border-dark-border">
                {(['details', 'bids', 'history'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-sm font-semibold capitalize transition-all ${activeTab === tab ? 'text-white border-b-2 border-primary-500 bg-primary-600/5' : 'text-white/40 hover:text-white'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="p-5">
                {activeTab === 'details' && (
                  <div className="space-y-3">
                    <p className="text-white/60 text-sm leading-relaxed">{nft.description}</p>
                    <div className="space-y-2 mt-4">
                      {[
                        { label: 'Contract Address', value: '0x1234...5678' },
                        { label: 'Token Standard', value: 'ERC-721' },
                        { label: 'Blockchain', value: nft.blockchain },
                        { label: 'Creator Royalty', value: '10%' },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between items-center py-2 border-b border-dark-border last:border-0">
                          <span className="text-white/40 text-sm">{label}</span>
                          <div className="flex items-center gap-1 text-white text-sm font-medium">
                            {value}
                            {label === 'Contract Address' && <ExternalLink size={12} className="text-white/30" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab === 'bids' && (
                  <div className="space-y-3">
                    {mockBids.map((bid, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-dark-border last:border-0">
                        <Avatar src={bid.user.avatar} alt={bid.user.name} size="sm" />
                        <div className="flex-1">
                          <p className="text-white text-sm font-semibold">{bid.user.name}</p>
                          <p className="text-white/40 text-xs">{bid.time}</p>
                        </div>
                        <p className="text-neon-cyan font-bold">{bid.amount} ETH</p>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'history' && (
                  <div className="space-y-3">
                    {[
                      { action: 'Listed', price: nft.price, by: nft.creator.name, time: nft.createdAt },
                      { action: 'Minted', price: 0, by: nft.creator.name, time: nft.createdAt },
                    ].map((event, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-dark-border last:border-0">
                        <div className="w-8 h-8 rounded-full bg-primary-600/20 flex items-center justify-center text-xs font-bold text-primary-400">
                          {event.action[0]}
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-semibold">{event.action}</p>
                          <p className="text-white/40 text-xs">by {event.by}</p>
                        </div>
                        {event.price > 0 && <p className="text-white text-sm font-bold">{event.price} ETH</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related NFTs */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-black font-display text-white mb-6">More from this Collection</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((n, i) => <NFTCard key={n.id} nft={n} index={i} />)}
          </div>
        </div>
      )}
    </div>
  )
}

export default NFTDetailPage
