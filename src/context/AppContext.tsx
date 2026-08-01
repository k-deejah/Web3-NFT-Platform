import React, { createContext, useContext, useState, useCallback } from 'react'
import type { NFT, Notification, WalletInfo } from '../types'
import { mockNotifications } from '../data/mockData'

interface AppContextType {
  isWalletConnected: boolean
  walletInfo: WalletInfo | null
  connectWallet: () => void
  disconnectWallet: () => void
  favorites: string[]
  toggleFavorite: (nftId: string) => void
  notifications: Notification[]
  unreadCount: number
  markAllRead: () => void
  markRead: (id: string) => void
  searchQuery: string
  setSearchQuery: (q: string) => void
  isSearchOpen: boolean
  setIsSearchOpen: (open: boolean) => void
  cartItems: NFT[]
  addToCart: (nft: NFT) => void
  removeFromCart: (nftId: string) => void
  showWalletModal: boolean
  setShowWalletModal: (show: boolean) => void
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null)
  const [favorites, setFavorites] = useState<string[]>(['n2', 'n5', 'n7', 'n12'])
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [cartItems, setCartItems] = useState<NFT[]>([])
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const connectWallet = useCallback(() => {
    // Simulate wallet connection
    setTimeout(() => {
      setIsWalletConnected(true)
      setWalletInfo({
        address: '0x1a2b...9a0b',
        balance: 4.285,
        currency: 'ETH',
        network: 'Ethereum Mainnet',
      })
      setShowWalletModal(false)
    }, 1500)
  }, [])

  const disconnectWallet = useCallback(() => {
    setIsWalletConnected(false)
    setWalletInfo(null)
  }, [])

  const toggleFavorite = useCallback((nftId: string) => {
    setFavorites(prev =>
      prev.includes(nftId) ? prev.filter(id => id !== nftId) : [...prev, nftId]
    )
  }, [])

  const unreadCount = notifications.filter(n => !n.isRead).length

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }, [])

  const markRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
  }, [])

  const addToCart = useCallback((nft: NFT) => {
    setCartItems(prev => prev.find(i => i.id === nft.id) ? prev : [...prev, nft])
  }, [])

  const removeFromCart = useCallback((nftId: string) => {
    setCartItems(prev => prev.filter(i => i.id !== nftId))
  }, [])

  return (
    <AppContext.Provider value={{
      isWalletConnected, walletInfo, connectWallet, disconnectWallet,
      favorites, toggleFavorite,
      notifications, unreadCount, markAllRead, markRead,
      searchQuery, setSearchQuery,
      isSearchOpen, setIsSearchOpen,
      cartItems, addToCart, removeFromCart,
      showWalletModal, setShowWalletModal,
      isMobileMenuOpen, setIsMobileMenuOpen,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
