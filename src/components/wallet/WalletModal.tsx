import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, ChevronRight, Loader2 } from 'lucide-react'
import Modal from '../ui/Modal'
import { useApp } from '../../context/AppContext'

interface WalletOption {
  id: string
  name: string
  icon: string
  description: string
  popular?: boolean
}

const wallets: WalletOption[] = [
  { id: 'metamask', name: 'MetaMask', icon: '🦊', description: 'Connect using browser wallet', popular: true },
  { id: 'coinbase', name: 'Coinbase Wallet', icon: '🔵', description: 'Scan with Coinbase Wallet app', popular: true },
  { id: 'walletconnect', name: 'WalletConnect', icon: '🔗', description: 'Scan with any compatible wallet' },
  { id: 'trustwallet', name: 'Trust Wallet', icon: '🛡️', description: 'Connect using Trust Wallet' },
  { id: 'phantom', name: 'Phantom', icon: '👻', description: 'Solana & Ethereum wallet' },
  { id: 'rainbow', name: 'Rainbow', icon: '🌈', description: 'The fun & simple Ethereum wallet' },
]

interface WalletModalProps {
  isOpen: boolean
  onClose: () => void
}

const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose }) => {
  const { connectWallet } = useApp()
  const [connecting, setConnecting] = useState<string | null>(null)

  const handleConnect = (walletId: string) => {
    setConnecting(walletId)
    connectWallet()
    setTimeout(() => {
      setConnecting(null)
      onClose()
    }, 1500)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Connect Wallet" size="sm">
      <div className="space-y-3">
        <p className="text-white/50 text-sm -mt-2 mb-4">
          Choose your preferred wallet to get started with NFTrix.
        </p>

        {wallets.map((wallet, i) => (
          <motion.button
            key={wallet.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => handleConnect(wallet.id)}
            disabled={!!connecting}
            className="w-full flex items-center gap-4 p-4 rounded-xl bg-dark border border-dark-border hover:border-primary-500/50 hover:bg-primary-600/5 transition-all duration-200 group disabled:opacity-50"
          >
            <span className="text-2xl">{wallet.icon}</span>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <span className="text-white font-semibold text-sm">{wallet.name}</span>
                {wallet.popular && (
                  <span className="px-1.5 py-0.5 bg-primary-600/20 text-primary-400 text-xs rounded-full border border-primary-500/20">Popular</span>
                )}
              </div>
              <p className="text-white/40 text-xs mt-0.5">{wallet.description}</p>
            </div>
            {connecting === wallet.id ? (
              <Loader2 size={16} className="text-primary-400 animate-spin" />
            ) : (
              <ChevronRight size={16} className="text-white/30 group-hover:text-primary-400 transition-colors" />
            )}
          </motion.button>
        ))}

        <div className="flex items-start gap-3 p-4 bg-dark rounded-xl mt-4">
          <Shield size={16} className="text-neon-cyan flex-shrink-0 mt-0.5" />
          <p className="text-white/40 text-xs leading-relaxed">
            By connecting your wallet, you agree to our Terms of Service and Privacy Policy. We never store your private keys.
          </p>
        </div>
      </div>
    </Modal>
  )
}

export default WalletModal
