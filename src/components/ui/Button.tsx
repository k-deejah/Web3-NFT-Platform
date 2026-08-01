import React from 'react'
import { clsx } from 'clsx'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'gradient'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary', size = 'md', isLoading = false,
  leftIcon, rightIcon, fullWidth = false,
  className, children, disabled, ...props
}) => {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark select-none'

  const variants = {
    primary: 'bg-primary-600 hover:bg-primary-500 text-white hover:shadow-neon-purple hover:-translate-y-0.5 active:translate-y-0 focus:ring-primary-500 disabled:bg-primary-900 disabled:text-primary-600',
    secondary: 'bg-transparent border border-dark-border hover:border-primary-500 text-white hover:bg-primary-600/10 focus:ring-primary-500',
    ghost: 'bg-transparent text-white/70 hover:text-white hover:bg-white/5 focus:ring-white/20',
    danger: 'bg-red-600 hover:bg-red-500 text-white hover:shadow-neon-pink focus:ring-red-500',
    gradient: 'bg-gradient-to-r from-primary-600 to-neon-cyan text-white hover:opacity-90 hover:-translate-y-0.5 hover:shadow-neon-purple focus:ring-primary-500',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], fullWidth && 'w-full', (disabled || isLoading) && 'opacity-60 cursor-not-allowed pointer-events-none', className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  )
}

export default Button
