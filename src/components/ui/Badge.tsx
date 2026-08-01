import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'gray'
  size?: 'sm' | 'md'
  className?: string
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', size = 'sm', className }) => {
  const variants = {
    primary: 'bg-primary-600/20 text-primary-400 border-primary-500/20',
    success: 'bg-green-500/20 text-green-400 border-green-500/20',
    warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20',
    danger: 'bg-red-500/20 text-red-400 border-red-500/20',
    info: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/20',
    gray: 'bg-white/10 text-white/60 border-white/10',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }

  return (
    <span className={clsx(
      'inline-flex items-center gap-1 rounded-full font-semibold border',
      variants[variant], sizes[size], className
    )}>
      {children}
    </span>
  )
}

export default Badge
