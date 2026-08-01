import React from 'react'
import { clsx } from 'clsx'
import { CheckCircle } from 'lucide-react'

interface AvatarProps {
  src: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  isVerified?: boolean
  className?: string
  ring?: boolean
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'md', isVerified, className, ring }) => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  }

  const verifiedSizes = {
    xs: 'w-3 h-3 -bottom-0.5 -right-0.5',
    sm: 'w-4 h-4 -bottom-0.5 -right-0.5',
    md: 'w-5 h-5 -bottom-0.5 -right-0.5',
    lg: 'w-6 h-6 bottom-0 right-0',
    xl: 'w-7 h-7 bottom-0 right-0',
  }

  return (
    <div className={clsx('relative inline-flex flex-shrink-0', className)}>
      <img
        src={src}
        alt={alt}
        className={clsx(
          sizes[size],
          'rounded-full object-cover',
          ring && 'ring-2 ring-primary-500 ring-offset-1 ring-offset-dark-card'
        )}
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(alt)}&background=7C3AED&color=fff`
        }}
      />
      {isVerified && (
        <CheckCircle className={clsx('absolute text-neon-cyan fill-dark-card', verifiedSizes[size])} />
      )}
    </div>
  )
}

export default Avatar
