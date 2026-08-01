import React from 'react'
import HeroSection from '../components/home/HeroSection'
import TrendingNFTs from '../components/home/TrendingNFTs'
import HowItWorks from '../components/home/HowItWorks'
import CategorySection from '../components/home/CategorySection'
import TopCreators from '../components/home/TopCreators'
import PartnersSection from '../components/home/PartnersSection'
import NewsSection from '../components/home/NewsSection'
import CTASection from '../components/home/CTASection'

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <TrendingNFTs />
      <HowItWorks />
      <CategorySection />
      <TopCreators />
      <PartnersSection />
      <NewsSection />
      <CTASection />
    </div>
  )
}

export default HomePage
