import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Grid3X3, ChevronRight } from 'lucide-react'

const categories = [
  { name: 'Art', image: 'https://picsum.photos/seed/catart/600/400', count: 4821, color: 'from-purple-600/60 to-violet-900/80' },
  { name: 'Photography', image: 'https://picsum.photos/seed/catphoto/600/400', count: 2340, color: 'from-pink-600/60 to-rose-900/80' },
  { name: 'Music', image: 'https://picsum.photos/seed/catmusic/600/400', count: 1560, color: 'from-cyan-600/60 to-blue-900/80' },
  { name: 'Gaming', image: 'https://picsum.photos/seed/catgaming/600/400', count: 3290, color: 'from-green-600/60 to-emerald-900/80' },
  { name: 'Sports', image: 'https://picsum.photos/seed/catsports/600/400', count: 987, color: 'from-orange-600/60 to-amber-900/80' },
  { name: 'Collectibles', image: 'https://picsum.photos/seed/catcollect/600/400', count: 5102, color: 'from-indigo-600/60 to-indigo-900/80' },
]

const CategorySection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <div className="section-tag">
            <Grid3X3 size={14} />
            Browse by Category
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
            Explore the{' '}
            <span className="text-gradient-purple-cyan">Collection</span>
          </h2>
          <p className="text-white/50 mt-2">Find NFTs across every genre and medium.</p>
        </div>
        <Link to="/marketplace" className="btn-secondary text-sm px-5 py-2.5 flex items-center gap-2 flex-shrink-0">
          See All Categories <ChevronRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Link
              to={`/marketplace?category=${cat.name}`}
              className="group relative overflow-hidden rounded-2xl aspect-video block"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} transition-opacity duration-300`} />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">{cat.name}</h3>
                    <p className="text-white/70 text-sm">{cat.count.toLocaleString()} items</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <ChevronRight size={18} className="text-white" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default CategorySection
