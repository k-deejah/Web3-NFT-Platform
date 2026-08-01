import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Newspaper, ChevronRight, Clock } from 'lucide-react'
import { mockNews } from '../../data/mockData'
import Badge from '../ui/Badge'

const NewsSection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <div className="section-tag">
            <Newspaper size={14} />
            Latest Updates
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
            Trending Crypto{' '}
            <span className="text-gradient-purple-cyan">Market News</span>
          </h2>
        </div>
        <Link to="#" className="btn-secondary text-sm px-5 py-2.5 flex items-center gap-2 flex-shrink-0">
          All Articles <ChevronRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockNews.map((news, i) => (
          <motion.article
            key={news.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link to="#" className="card card-hover block h-full group">
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="primary">{news.category}</Badge>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3 text-white/40 text-xs">
                  <span>{news.author}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {news.readTime} min read
                  </span>
                </div>
                <h3 className="text-white font-bold text-base leading-snug mb-2 group-hover:text-primary-400 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-white/50 text-sm line-clamp-2 leading-relaxed">
                  {news.excerpt}
                </p>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default NewsSection
