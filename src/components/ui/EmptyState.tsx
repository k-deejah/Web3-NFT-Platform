import React from 'react'
import { Search, Inbox, Heart, Activity } from 'lucide-react'

interface EmptyStateProps {
  type?: 'search' | 'favorites' | 'activity' | 'generic'
  title?: string
  message?: string
  action?: React.ReactNode
}

const icons = {
  search: Search,
  favorites: Heart,
  activity: Activity,
  generic: Inbox,
}

const defaults = {
  search: { title: 'No results found', message: 'Try adjusting your search or filters' },
  favorites: { title: 'No favorites yet', message: 'Start exploring and add NFTs to your watchlist' },
  activity: { title: 'No activity yet', message: 'Your transaction history will appear here' },
  generic: { title: 'Nothing here yet', message: 'Check back soon for updates' },
}

const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'generic', title, message, action
}) => {
  const Icon = icons[type]
  const text = defaults[type]

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-20 h-20 rounded-2xl bg-primary-600/10 border border-primary-500/20 flex items-center justify-center mb-6">
        <Icon size={32} className="text-primary-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title || text.title}</h3>
      <p className="text-white/50 max-w-sm mb-6">{message || text.message}</p>
      {action}
    </div>
  )
}

export default EmptyState
