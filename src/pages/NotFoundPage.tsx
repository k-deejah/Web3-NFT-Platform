import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Search } from 'lucide-react'

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[120px] sm:text-[160px] font-black font-display leading-none text-gradient-purple-cyan mb-4">
            404
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-white/50 text-lg mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved to another dimension.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary px-8 py-4">
              <Home size={18} />
              Go Home
            </Link>
            <Link to="/marketplace" className="btn-secondary px-8 py-4">
              <Search size={18} />
              Explore NFTs
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFoundPage
