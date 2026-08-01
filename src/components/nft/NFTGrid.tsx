import React from 'react'
import NFTCard from './NFTCard'
import { NFTCardSkeleton } from '../ui/Skeleton'
import EmptyState from '../ui/EmptyState'
import type { NFT } from '../../types'

interface NFTGridProps {
  nfts: NFT[]
  isLoading?: boolean
  skeletonCount?: number
  emptyTitle?: string
  emptyMessage?: string
  cols?: 2 | 3 | 4
}

const NFTGrid: React.FC<NFTGridProps> = ({
  nfts, isLoading, skeletonCount = 8, emptyTitle, emptyMessage, cols = 4
}) => {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }

  if (isLoading) {
    return (
      <div className={`grid ${gridCols[cols]} gap-6`}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <NFTCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!nfts.length) {
    return (
      <EmptyState
        type="search"
        title={emptyTitle || 'No NFTs found'}
        message={emptyMessage || 'Try adjusting your filters or search query'}
      />
    )
  }

  return (
    <div className={`grid ${gridCols[cols]} gap-6`}>
      {nfts.map((nft, i) => (
        <NFTCard key={nft.id} nft={nft} index={i} />
      ))}
    </div>
  )
}

export default NFTGrid
