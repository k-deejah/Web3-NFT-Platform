export interface NFT {
  id: string
  name: string
  description: string
  image: string
  price: number
  currency: 'ETH' | 'BTC' | 'SOL'
  creator: Creator
  owner: Creator
  collection: string
  category: Category
  likes: number
  isLiked: boolean
  isVerified: boolean
  bidEndTime?: string
  highestBid?: number
  tokenId: string
  blockchain: 'Ethereum' | 'Solana' | 'Polygon'
  attributes: Attribute[]
  createdAt: string
  views: number
  isTrending?: boolean
  isFeatured?: boolean
}

export interface Creator {
  id: string
  name: string
  username: string
  avatar: string
  coverImage: string
  isVerified: boolean
  followers: number
  following: number
  bio: string
  totalVolume: number
  totalNFTs: number
  socialLinks: {
    twitter?: string
    instagram?: string
    website?: string
  }
  walletAddress: string
}

export interface Collection {
  id: string
  name: string
  description: string
  image: string
  coverImage: string
  creator: Creator
  floorPrice: number
  totalVolume: number
  items: number
  owners: number
  category: Category
  isVerified: boolean
  createdAt: string
  nfts?: NFT[]
}

export interface Attribute {
  trait_type: string
  value: string
  rarity?: number
}

export type Category = 
  | 'All'
  | 'Art'
  | 'Gaming'
  | 'Photography'
  | 'Music'
  | 'Sports'
  | 'Collectibles'
  | 'Virtual Worlds'
  | 'Utility'

export interface Activity {
  id: string
  type: 'sale' | 'transfer' | 'mint' | 'bid' | 'list'
  nft: NFT
  from?: Creator
  to?: Creator
  price?: number
  currency?: string
  timestamp: string
  txHash: string
}

export interface Notification {
  id: string
  type: 'bid' | 'sale' | 'follow' | 'like' | 'system'
  title: string
  message: string
  isRead: boolean
  timestamp: string
  avatar?: string
  nft?: NFT
}

export interface MarketStats {
  totalVolume: string
  totalNFTs: string
  totalCreators: string
  totalSales: string
}

export interface FilterState {
  category: Category
  priceMin: number | null
  priceMax: number | null
  sortBy: SortOption
  blockchain: string
  status: 'all' | 'buy_now' | 'on_auction' | 'new'
}

export type SortOption = 
  | 'recently_listed'
  | 'price_low_high'
  | 'price_high_low'
  | 'most_liked'
  | 'trending'
  | 'oldest'

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  image: string
  category: string
  author: string
  publishedAt: string
  readTime: number
}

export interface WalletInfo {
  address: string
  balance: number
  currency: string
  network: string
}
