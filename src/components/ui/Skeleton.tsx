import React from 'react'
import { clsx } from 'clsx'

interface SkeletonProps {
  className?: string
  width?: string | number
  height?: string | number
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}

export const Skeleton: React.FC<SkeletonProps> = ({ className, rounded = 'md' }) => {
  return (
    <div
      className={clsx(
        'skeleton',
        `rounded-${rounded}`,
        className
      )}
      aria-hidden="true"
    />
  )
}

export const NFTCardSkeleton: React.FC = () => (
  <div className="card p-0 overflow-hidden">
    <Skeleton className="w-full aspect-square" rounded="2xl" />
    <div className="p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Skeleton className="w-8 h-8" rounded="full" />
        <Skeleton className="h-4 flex-1" />
      </div>
      <Skeleton className="h-5 w-3/4" />
      <div className="flex justify-between items-center">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-24" rounded="xl" />
      </div>
    </div>
  </div>
)

export const CollectionCardSkeleton: React.FC = () => (
  <div className="card overflow-hidden">
    <Skeleton className="w-full h-32" />
    <div className="p-4 space-y-3">
      <div className="flex items-center gap-3 -mt-8">
        <Skeleton className="w-16 h-16" rounded="xl" />
        <div className="space-y-1 pt-4 flex-1">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Skeleton className="h-10" rounded="lg" />
        <Skeleton className="h-10" rounded="lg" />
        <Skeleton className="h-10" rounded="lg" />
      </div>
    </div>
  </div>
)

export const CreatorCardSkeleton: React.FC = () => (
  <div className="card p-4 flex items-center gap-4">
    <Skeleton className="w-12 h-12" rounded="full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
    </div>
    <Skeleton className="h-8 w-20" rounded="xl" />
  </div>
)

export default Skeleton
