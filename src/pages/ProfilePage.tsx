import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Twitter, Globe, Share2, UserPlus, CheckCircle } from 'lucide-react'
import { mockCreators, mockNFTs } from '../data/mockData'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import NFTGrid from '../components/nft/NFTGrid'

const ProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const creator = mockCreators.find(c => c.id === id) || mockCreators[0]
  const [activeTab, setActiveTab] = useState<'created' | 'collected' | 'liked'>('created')
  const [isFollowing, setIsFollowing] = useState(false)

  const createdNFTs = mockNFTs.filter(n => n.creator.id === creator.id)
  const collectedNFTs = mockNFTs.filter(n => n.owner.id === creator.id && n.creator.id !== creator.id)

  const tabNFTs = activeTab === 'created' ? createdNFTs : activeTab === 'collected' ? collectedNFTs : createdNFTs.filter(n => n.isLiked)

  return (
    <div>
      {/* Cover */}
      <div className="h-56 sm:h-72 relative overflow-hidden bg-gradient-to-br from-primary-900 to-dark">
        <img src={creator.coverImage} alt="" className="w-full h-full object-cover opacity-60" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Profile header */}
        <div className="relative -mt-16 sm:-mt-20 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="relative">
              <Avatar src={creator.avatar} alt={creator.name} size="xl" className="!w-24 !h-24 sm:!w-32 sm:!h-32 ring-4 ring-dark" />
              {creator.isVerified && (
                <div className="absolute bottom-1 right-1 bg-dark rounded-full p-0.5">
                  <CheckCircle size={20} className="text-neon-cyan" />
                </div>
              )}
            </div>

            <div className="flex-1 sm:pb-2">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl font-black font-display text-white">{creator.name}</h1>
                {creator.isVerified && <Badge variant="info">Verified Creator</Badge>}
              </div>
              <p className="text-white/50 text-sm mb-1">{creator.username}</p>
              <p className="text-white/40 text-xs font-mono">{creator.walletAddress}</p>
            </div>

            <div className="flex items-center gap-2 sm:pb-2">
              {creator.socialLinks.twitter && (
                <a href="#" className="p-2.5 rounded-xl bg-dark-surface border border-dark-border hover:border-primary-500/50 text-white/50 hover:text-white transition-all">
                  <Twitter size={16} />
                </a>
              )}
              {creator.socialLinks.website && (
                <a href="#" className="p-2.5 rounded-xl bg-dark-surface border border-dark-border hover:border-primary-500/50 text-white/50 hover:text-white transition-all">
                  <Globe size={16} />
                </a>
              )}
              <button className="p-2.5 rounded-xl bg-dark-surface border border-dark-border hover:border-primary-500/50 text-white/50 hover:text-white transition-all">
                <Share2 size={16} />
              </button>
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className={`btn-${isFollowing ? 'secondary' : 'primary'} py-2.5 px-5`}
              >
                <UserPlus size={16} />
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 flex flex-wrap gap-8">
            {[
              { label: 'Followers', value: creator.followers.toLocaleString() },
              { label: 'Following', value: creator.following.toLocaleString() },
              { label: 'Total Volume', value: `${creator.totalVolume} ETH` },
              { label: 'Total NFTs', value: creator.totalNFTs },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-white font-black text-xl">{value}</p>
                <p className="text-white/40 text-sm">{label}</p>
              </div>
            ))}
          </div>

          {creator.bio && (
            <p className="mt-4 text-white/60 text-sm max-w-2xl leading-relaxed">{creator.bio}</p>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-dark-border mb-8">
          {([
            { key: 'created', label: 'Created', count: createdNFTs.length },
            { key: 'collected', label: 'Collected', count: collectedNFTs.length },
            { key: 'liked', label: 'Liked', count: createdNFTs.filter(n => n.isLiked).length },
          ] as const).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-3 text-sm font-semibold transition-all ${activeTab === tab.key ? 'text-white border-b-2 border-primary-500' : 'text-white/40 hover:text-white'}`}
            >
              {tab.label} <span className="ml-1 text-white/30">({tab.count})</span>
            </button>
          ))}
        </div>

        <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <NFTGrid nfts={tabNFTs} cols={4} emptyTitle="No NFTs here" emptyMessage="This section is empty for now." />
        </motion.div>
      </div>
    </div>
  )
}

export default ProfilePage
