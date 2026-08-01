import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TrendingUp, Layers, DollarSign, Eye, Plus } from 'lucide-react'
import { mockNFTs, mockActivities, mockCreators } from '../data/mockData'
import { useApp } from '../context/AppContext'
import NFTCard from '../components/nft/NFTCard'

const DashboardPage: React.FC = () => {
  const { isWalletConnected, setShowWalletModal, walletInfo } = useApp()
  const [activeTab, setActiveTab] = useState<'overview' | 'created' | 'collected' | 'activity'>('overview')
  const user = mockCreators[0]

  if (!isWalletConnected) {
    return (
      <div className="container mx-auto px-4 lg:px-8 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="text-2xl font-black text-white mb-3">Connect Your Wallet</h2>
          <p className="text-white/50 mb-6">Connect your wallet to access your dashboard and manage your NFTs.</p>
          <button onClick={() => setShowWalletModal(true)} className="btn-primary px-8 py-4">Connect Wallet</button>
        </div>
      </div>
    )
  }

  const statCards = [
    { icon: DollarSign, label: 'Portfolio Value', value: '12.4 ETH', change: '+8.2%', positive: true, color: 'text-neon-cyan' },
    { icon: Layers, label: 'NFTs Owned', value: mockNFTs.filter(n => n.owner.id === user.id).length.toString(), change: '+2 this week', positive: true, color: 'text-primary-400' },
    { icon: TrendingUp, label: 'Total Earnings', value: `${user.totalVolume} ETH`, change: '+3.1 ETH', positive: true, color: 'text-green-400' },
    { icon: Eye, label: 'Profile Views', value: '8,420', change: '+12%', positive: true, color: 'text-neon-pink' },
  ]

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black font-display text-white">
            Welcome back, <span className="text-gradient-purple-cyan">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-white/50 mt-1">Here's what's happening with your portfolio</p>
        </div>
        <Link to="/marketplace" className="btn-primary">
          <Plus size={16} />
          Create NFT
        </Link>
      </div>

      {/* Wallet info banner */}
      <div className="gradient-border rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary-600/20 flex items-center justify-center">
          <span className="text-2xl">🦊</span>
        </div>
        <div className="flex-1">
          <p className="text-white/40 text-xs mb-1">Connected Wallet</p>
          <p className="text-white font-mono font-semibold">{walletInfo?.address}</p>
          <p className="text-neon-cyan font-bold mt-1">{walletInfo?.balance} {walletInfo?.currency}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 text-sm font-semibold">{walletInfo?.network}</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={18} className={stat.color} />
              <span className={`text-xs font-semibold ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>{stat.change}</span>
            </div>
            <p className="text-white font-black text-2xl">{stat.value}</p>
            <p className="text-white/40 text-xs mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-dark-border mb-8">
        {([
          { key: 'overview', label: 'Overview' },
          { key: 'created', label: 'My NFTs' },
          { key: 'collected', label: 'Collected' },
          { key: 'activity', label: 'Activity' },
        ] as const).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-3 text-sm font-semibold transition-all ${activeTab === tab.key ? 'text-white border-b-2 border-primary-500' : 'text-white/40 hover:text-white'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Recent Listings</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {mockNFTs.slice(0, 4).map((nft, i) => <NFTCard key={nft.id} nft={nft} index={i} />)}
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {mockActivities.map(activity => (
                <div key={activity.id} className="card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={activity.nft.image} alt={activity.nft.name} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${activity.nft.id}/100/100` }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm truncate">{activity.nft.name}</p>
                    <p className="text-white/40 text-xs capitalize">
                      {activity.type} {activity.price ? `· ${activity.price} ETH` : ''} · {new Date(activity.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${activity.type === 'sale' ? 'bg-green-500/20 text-green-400' : activity.type === 'bid' ? 'bg-neon-cyan/20 text-neon-cyan' : 'bg-primary-500/20 text-primary-400'}`}>
                    {activity.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'created' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mockNFTs.filter(n => n.creator.id === user.id).map((nft, i) => <NFTCard key={nft.id} nft={nft} index={i} />)}
        </div>
      )}

      {activeTab === 'collected' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mockNFTs.filter(n => n.owner.id === user.id).map((nft, i) => <NFTCard key={nft.id} nft={nft} index={i} />)}
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="space-y-3">
          {mockActivities.map(activity => (
            <div key={activity.id} className="card p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                <img src={activity.nft.image} alt={activity.nft.name} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${activity.nft.id}/100/100` }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{activity.nft.name}</p>
                <p className="text-white/40 text-xs">
                  {activity.type === 'sale' ? `Sold to ${activity.to?.name}` : activity.type === 'bid' ? `Bid by ${activity.from?.name}` : `${activity.type} · ${activity.from?.name}`}
                </p>
                <p className="text-white/30 text-xs">{new Date(activity.timestamp).toLocaleString()}</p>
              </div>
              {activity.price && (
                <p className="text-neon-cyan font-bold text-sm flex-shrink-0">{activity.price} ETH</p>
              )}
              <span className={`text-xs font-bold px-3 py-1 rounded-full flex-shrink-0 ${activity.type === 'sale' ? 'bg-green-500/20 text-green-400' : activity.type === 'bid' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-primary-500/20 text-primary-400'}`}>
                {activity.type}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DashboardPage
