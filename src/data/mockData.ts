import type { Creator, NFT, Collection, Activity, Notification, MarketStats, NewsItem } from '../types'

// Picsum image IDs for consistent placeholders
const CREATOR_AVATARS = [
  'https://picsum.photos/seed/creator1/100/100',
  'https://picsum.photos/seed/creator2/100/100',
  'https://picsum.photos/seed/creator3/100/100',
  'https://picsum.photos/seed/creator4/100/100',
  'https://picsum.photos/seed/creator5/100/100',
  'https://picsum.photos/seed/creator6/100/100',
]

const NFT_IMAGES = [
  'https://picsum.photos/seed/nft01/400/400',
  'https://picsum.photos/seed/nft02/400/400',
  'https://picsum.photos/seed/nft03/400/400',
  'https://picsum.photos/seed/nft04/400/400',
  'https://picsum.photos/seed/nft05/400/400',
  'https://picsum.photos/seed/nft06/400/400',
  'https://picsum.photos/seed/nft07/400/400',
  'https://picsum.photos/seed/nft08/400/400',
  'https://picsum.photos/seed/nft09/400/400',
  'https://picsum.photos/seed/nft10/400/400',
  'https://picsum.photos/seed/nft11/400/400',
  'https://picsum.photos/seed/nft12/400/400',
]

export const mockCreators: Creator[] = [
  {
    id: 'c1',
    name: 'Cipher Phoenix',
    username: '@cipherphoenix',
    avatar: CREATOR_AVATARS[0],
    coverImage: 'https://picsum.photos/seed/cover1/800/300',
    isVerified: true,
    followers: 12500,
    following: 240,
    bio: 'Digital artist exploring the boundaries of AI and blockchain art. Creating unique cyberpunk experiences in the metaverse.',
    totalVolume: 847.5,
    totalNFTs: 127,
    socialLinks: { twitter: 'cipherphoenix', website: 'https://cipherphoenix.art' },
    walletAddress: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
  },
  {
    id: 'c2',
    name: 'Nova Stellar',
    username: '@novastellar',
    avatar: CREATOR_AVATARS[1],
    coverImage: 'https://picsum.photos/seed/cover2/800/300',
    isVerified: true,
    followers: 8900,
    following: 180,
    bio: 'Generative art visionary. Each piece tells a story about the cosmos and human imagination.',
    totalVolume: 562.3,
    totalNFTs: 89,
    socialLinks: { twitter: 'novastellar', instagram: 'novastellar_art' },
    walletAddress: '0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c',
  },
  {
    id: 'c3',
    name: 'Zara Vex',
    username: '@zaravex',
    avatar: CREATOR_AVATARS[2],
    coverImage: 'https://picsum.photos/seed/cover3/800/300',
    isVerified: true,
    followers: 21000,
    following: 320,
    bio: 'Pixel art meets high fashion. Pioneering the intersection of Web3 and luxury digital aesthetics.',
    totalVolume: 1240.8,
    totalNFTs: 203,
    socialLinks: { twitter: 'zaravex', instagram: 'zaravex_nft', website: 'https://zaravex.io' },
    walletAddress: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d',
  },
  {
    id: 'c4',
    name: 'Orion Black',
    username: '@orionblack',
    avatar: CREATOR_AVATARS[3],
    coverImage: 'https://picsum.photos/seed/cover4/800/300',
    isVerified: false,
    followers: 4200,
    following: 95,
    bio: 'Dark surrealism and conceptual digital art. Exploring the subconscious through blockchain.',
    totalVolume: 198.7,
    totalNFTs: 45,
    socialLinks: { twitter: 'orionblack' },
    walletAddress: '0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e',
  },
  {
    id: 'c5',
    name: 'Luna Bytes',
    username: '@lunabytes',
    avatar: CREATOR_AVATARS[4],
    coverImage: 'https://picsum.photos/seed/cover5/800/300',
    isVerified: true,
    followers: 15800,
    following: 410,
    bio: 'Music NFT pioneer. Bridging the gap between sound design and visual art in the Web3 space.',
    totalVolume: 923.4,
    totalNFTs: 156,
    socialLinks: { twitter: 'lunabytes', website: 'https://lunabytes.music' },
    walletAddress: '0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f',
  },
  {
    id: 'c6',
    name: 'Neo Pixel',
    username: '@neopixel',
    avatar: CREATOR_AVATARS[5],
    coverImage: 'https://picsum.photos/seed/cover6/800/300',
    isVerified: true,
    followers: 9300,
    following: 220,
    bio: 'Photography and 3D art fusion. Every frame is a portal to another dimension.',
    totalVolume: 445.2,
    totalNFTs: 78,
    socialLinks: { twitter: 'neopixel', instagram: 'neopixel_art' },
    walletAddress: '0x6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a',
  },
]

export const mockNFTs: NFT[] = [
  {
    id: 'n1', name: 'Cyber Samurai #001', description: 'A legendary warrior from the neon-lit streets of Neo Tokyo. This unique piece captures the essence of the cyberpunk era.', image: NFT_IMAGES[0], price: 2.5, currency: 'ETH', creator: mockCreators[0], owner: mockCreators[0], collection: 'Cyber Warriors', category: 'Art', likes: 342, isLiked: false, isVerified: true, highestBid: 2.3, tokenId: '#001', blockchain: 'Ethereum', attributes: [{ trait_type: 'Background', value: 'Neon City', rarity: 12 }, { trait_type: 'Weapon', value: 'Plasma Blade', rarity: 5 }, { trait_type: 'Rank', value: 'Legendary', rarity: 2 }], createdAt: '2024-01-15', views: 1240, isTrending: true, isFeatured: true,
  },
  {
    id: 'n2', name: 'Void Genesis #042', description: 'Born from the void between dimensions, this entity exists at the crossroads of digital and physical reality.', image: NFT_IMAGES[1], price: 1.8, currency: 'ETH', creator: mockCreators[1], owner: mockCreators[1], collection: 'Void Entities', category: 'Art', likes: 218, isLiked: true, isVerified: true, tokenId: '#042', blockchain: 'Ethereum', attributes: [{ trait_type: 'Aura', value: 'Cosmic', rarity: 8 }, { trait_type: 'Eyes', value: 'Star Void', rarity: 15 }], createdAt: '2024-02-01', views: 890, isTrending: true,
  },
  {
    id: 'n3', name: 'Neon Empress #007', description: 'The empress of the digital realm, radiating power and elegance through every pixel.', image: NFT_IMAGES[2], price: 4.2, currency: 'ETH', creator: mockCreators[2], owner: mockCreators[2], collection: 'Digital Royals', category: 'Art', likes: 567, isLiked: false, isVerified: true, highestBid: 4.0, bidEndTime: '2024-12-31', tokenId: '#007', blockchain: 'Ethereum', attributes: [{ trait_type: 'Crown', value: 'Diamond Halo', rarity: 3 }, { trait_type: 'Dress', value: 'Liquid Light', rarity: 7 }], createdAt: '2024-01-20', views: 2100, isTrending: true, isFeatured: true,
  },
  {
    id: 'n4', name: 'Shadow Protocol #113', description: 'Deep in the shadows, protocols run that shape the future of the decentralized world.', image: NFT_IMAGES[3], price: 0.95, currency: 'ETH', creator: mockCreators[3], owner: mockCreators[3], collection: 'Shadow Protocol', category: 'Art', likes: 89, isLiked: false, isVerified: false, tokenId: '#113', blockchain: 'Polygon', attributes: [{ trait_type: 'Mask', value: 'Data Stream', rarity: 20 }], createdAt: '2024-03-05', views: 445,
  },
  {
    id: 'n5', name: 'Luna Frequency #023', description: 'Sound waves made visible — a symphony of color and light captured in a single moment.', image: NFT_IMAGES[4], price: 3.1, currency: 'ETH', creator: mockCreators[4], owner: mockCreators[4], collection: 'Sound Waves', category: 'Music', likes: 421, isLiked: true, isVerified: true, tokenId: '#023', blockchain: 'Ethereum', attributes: [{ trait_type: 'Frequency', value: '432Hz', rarity: 10 }, { trait_type: 'Mood', value: 'Transcendent', rarity: 6 }], createdAt: '2024-02-18', views: 1560, isFeatured: true,
  },
  {
    id: 'n6', name: 'Pixel Dreams #088', description: 'Every dream is made of pixels — this piece captures the subconscious landscape of a digital mind.', image: NFT_IMAGES[5], price: 1.4, currency: 'ETH', creator: mockCreators[5], owner: mockCreators[5], collection: 'Dream Series', category: 'Photography', likes: 156, isLiked: false, isVerified: true, tokenId: '#088', blockchain: 'Ethereum', attributes: [{ trait_type: 'Filter', value: 'Dreamscape', rarity: 18 }], createdAt: '2024-03-10', views: 678,
  },
  {
    id: 'n7', name: 'Cyber Samurai #002', description: 'The second in the legendary Cyber Warriors series. Forged from data and steel.', image: NFT_IMAGES[6], price: 2.8, currency: 'ETH', creator: mockCreators[0], owner: mockCreators[1], collection: 'Cyber Warriors', category: 'Art', likes: 298, isLiked: true, isVerified: true, tokenId: '#002', blockchain: 'Ethereum', attributes: [{ trait_type: 'Background', value: 'Plasma Storm', rarity: 8 }, { trait_type: 'Weapon', value: 'Neural Spear', rarity: 4 }], createdAt: '2024-01-18', views: 1100, isTrending: true,
  },
  {
    id: 'n8', name: 'Galaxy Runner #055', description: 'Racing through galaxies at the speed of light — an interstellar adventure frozen in time.', image: NFT_IMAGES[7], price: 0.75, currency: 'ETH', creator: mockCreators[1], owner: mockCreators[3], collection: 'Galactic Series', category: 'Gaming', likes: 134, isLiked: false, isVerified: true, tokenId: '#055', blockchain: 'Solana', attributes: [{ trait_type: 'Speed', value: 'Warp 9', rarity: 5 }, { trait_type: 'Galaxy', value: 'Andromeda', rarity: 9 }], createdAt: '2024-04-01', views: 520,
  },
  {
    id: 'n9', name: 'Digital Bloom #031', description: 'Nature reimagined through the lens of digital artistry — flowers that bloom in the blockchain.', image: NFT_IMAGES[8], price: 1.9, currency: 'ETH', creator: mockCreators[2], owner: mockCreators[2], collection: 'Digital Nature', category: 'Art', likes: 287, isLiked: true, isVerified: true, tokenId: '#031', blockchain: 'Ethereum', attributes: [{ trait_type: 'Species', value: 'Crypto Orchid', rarity: 11 }, { trait_type: 'Season', value: 'Eternal Spring', rarity: 7 }], createdAt: '2024-03-22', views: 934, isFeatured: true,
  },
  {
    id: 'n10', name: 'Matrix Mind #016', description: 'Consciousness uploaded — the digital evolution of human thought and intelligence.', image: NFT_IMAGES[9], price: 5.5, currency: 'ETH', creator: mockCreators[0], owner: mockCreators[0], collection: 'Matrix Minds', category: 'Collectibles', likes: 612, isLiked: false, isVerified: true, highestBid: 5.2, bidEndTime: '2024-12-25', tokenId: '#016', blockchain: 'Ethereum', attributes: [{ trait_type: 'Intelligence', value: 'Quantum', rarity: 1 }, { trait_type: 'Interface', value: 'Neural Link', rarity: 3 }], createdAt: '2024-01-05', views: 3200, isTrending: true, isFeatured: true,
  },
  {
    id: 'n11', name: 'Void Genesis #043', description: 'The twin of #042 — different path, same origin in the cosmic void.', image: NFT_IMAGES[10], price: 2.1, currency: 'ETH', creator: mockCreators[1], owner: mockCreators[4], collection: 'Void Entities', category: 'Art', likes: 198, isLiked: false, isVerified: true, tokenId: '#043', blockchain: 'Ethereum', attributes: [{ trait_type: 'Aura', value: 'Nebula', rarity: 12 }], createdAt: '2024-02-05', views: 760,
  },
  {
    id: 'n12', name: 'Sport Legend #001', description: 'The greatest digital athlete of the metaverse, captured in their moment of triumph.', image: NFT_IMAGES[11], price: 8.0, currency: 'ETH', creator: mockCreators[5], owner: mockCreators[5], collection: 'Sport Legends', category: 'Sports', likes: 890, isLiked: true, isVerified: true, highestBid: 7.8, bidEndTime: '2024-12-20', tokenId: '#001', blockchain: 'Ethereum', attributes: [{ trait_type: 'Sport', value: 'Cyber Racing', rarity: 2 }, { trait_type: 'Trophy', value: 'Platinum', rarity: 1 }], createdAt: '2024-01-01', views: 4500, isTrending: true, isFeatured: true,
  },
]

export const mockCollections: Collection[] = [
  { id: 'col1', name: 'Cyber Warriors', description: 'A collection of 1000 unique cyberpunk warriors from the year 2077.', image: 'https://picsum.photos/seed/col1/300/300', coverImage: 'https://picsum.photos/seed/colcover1/800/300', creator: mockCreators[0], floorPrice: 2.5, totalVolume: 847.5, items: 127, owners: 89, category: 'Art', isVerified: true, createdAt: '2024-01-01' },
  { id: 'col2', name: 'Void Entities', description: 'Mysterious entities from beyond the digital veil. Each one unique, each one powerful.', image: 'https://picsum.photos/seed/col2/300/300', coverImage: 'https://picsum.photos/seed/colcover2/800/300', creator: mockCreators[1], floorPrice: 1.8, totalVolume: 562.3, items: 89, owners: 67, category: 'Art', isVerified: true, createdAt: '2024-02-01' },
  { id: 'col3', name: 'Digital Royals', description: 'The royal family of the digital realm. Own a piece of digital monarchy.', image: 'https://picsum.photos/seed/col3/300/300', coverImage: 'https://picsum.photos/seed/colcover3/800/300', creator: mockCreators[2], floorPrice: 4.2, totalVolume: 1240.8, items: 203, owners: 156, category: 'Art', isVerified: true, createdAt: '2024-01-20' },
  { id: 'col4', name: 'Sound Waves', description: 'Music NFTs that play in your mind. The first truly auditory visual collection.', image: 'https://picsum.photos/seed/col4/300/300', coverImage: 'https://picsum.photos/seed/colcover4/800/300', creator: mockCreators[4], floorPrice: 3.1, totalVolume: 923.4, items: 156, owners: 112, category: 'Music', isVerified: true, createdAt: '2024-02-18' },
  { id: 'col5', name: 'Matrix Minds', description: 'Digital consciousness evolved beyond the physical. The future of identity.', image: 'https://picsum.photos/seed/col5/300/300', coverImage: 'https://picsum.photos/seed/colcover5/800/300', creator: mockCreators[0], floorPrice: 5.5, totalVolume: 2100.0, items: 500, owners: 342, category: 'Collectibles', isVerified: true, createdAt: '2024-01-05' },
  { id: 'col6', name: 'Sport Legends', description: 'Iconic moments from the metaverse sports arena, immortalized forever on chain.', image: 'https://picsum.photos/seed/col6/300/300', coverImage: 'https://picsum.photos/seed/colcover6/800/300', creator: mockCreators[5], floorPrice: 8.0, totalVolume: 3400.5, items: 88, owners: 75, category: 'Sports', isVerified: true, createdAt: '2024-01-01' },
]

export const mockActivities: Activity[] = [
  { id: 'a1', type: 'sale', nft: mockNFTs[0], from: mockCreators[0], to: mockCreators[1], price: 2.5, currency: 'ETH', timestamp: '2024-03-15T10:30:00Z', txHash: '0xabc123' },
  { id: 'a2', type: 'bid', nft: mockNFTs[2], from: mockCreators[3], price: 4.0, currency: 'ETH', timestamp: '2024-03-15T09:15:00Z', txHash: '0xdef456' },
  { id: 'a3', type: 'mint', nft: mockNFTs[4], from: mockCreators[4], timestamp: '2024-03-14T18:00:00Z', txHash: '0xghi789' },
  { id: 'a4', type: 'transfer', nft: mockNFTs[6], from: mockCreators[0], to: mockCreators[1], timestamp: '2024-03-14T14:20:00Z', txHash: '0xjkl012' },
  { id: 'a5', type: 'list', nft: mockNFTs[9], from: mockCreators[0], price: 5.5, currency: 'ETH', timestamp: '2024-03-13T11:45:00Z', txHash: '0xmno345' },
  { id: 'a6', type: 'sale', nft: mockNFTs[11], from: mockCreators[5], to: mockCreators[2], price: 8.0, currency: 'ETH', timestamp: '2024-03-13T08:00:00Z', txHash: '0xpqr678' },
]

export const mockNotifications: Notification[] = [
  { id: 'notif1', type: 'bid', title: 'New bid received', message: 'Nova Stellar placed a bid of 2.3 ETH on Cyber Samurai #001', isRead: false, timestamp: '2024-03-15T10:30:00Z', avatar: mockCreators[1].avatar, nft: mockNFTs[0] },
  { id: 'notif2', type: 'sale', title: 'NFT Sold!', message: 'Your NFT Matrix Mind #016 was sold for 5.5 ETH', isRead: false, timestamp: '2024-03-15T09:00:00Z', avatar: mockCreators[3].avatar, nft: mockNFTs[9] },
  { id: 'notif3', type: 'follow', title: 'New follower', message: 'Zara Vex started following you', isRead: true, timestamp: '2024-03-14T20:00:00Z', avatar: mockCreators[2].avatar },
  { id: 'notif4', type: 'like', title: 'NFT liked', message: 'Luna Bytes liked your NFT Void Genesis #042', isRead: true, timestamp: '2024-03-14T18:30:00Z', avatar: mockCreators[4].avatar, nft: mockNFTs[1] },
  { id: 'notif5', type: 'system', title: 'Price drop alert', message: 'Neon Empress #007 floor price dropped by 5%', isRead: true, timestamp: '2024-03-14T16:00:00Z' },
]

export const mockMarketStats: MarketStats = {
  totalVolume: '32,000+',
  totalNFTs: '17,000+',
  totalCreators: '22,000+',
  totalSales: '35,000+',
}

export const mockNews: NewsItem[] = [
  { id: 'news1', title: 'How to Create NFTs on Our Platform', excerpt: 'A step-by-step guide to minting your first digital asset and reaching the global marketplace.', image: 'https://picsum.photos/seed/news1/400/250', category: 'Tutorial', author: 'NFTrix Team', publishedAt: '2024-03-10', readTime: 5 },
  { id: 'news2', title: 'Best NFTs to Buy Right Now', excerpt: 'Our curated list of the hottest digital collectibles with the most potential in 2024.', image: 'https://picsum.photos/seed/news2/400/250', category: 'Market', author: 'Cipher Phoenix', publishedAt: '2024-03-08', readTime: 7 },
  { id: 'news3', title: 'Top NFTs for Investment This Year', excerpt: 'Expert analysis on which digital assets are poised for significant value appreciation.', image: 'https://picsum.photos/seed/news3/400/250', category: 'Investment', author: 'Luna Bytes', publishedAt: '2024-03-05', readTime: 10 },
]

export const CATEGORIES = ['All', 'Art', 'Gaming', 'Photography', 'Music', 'Sports', 'Collectibles', 'Virtual Worlds', 'Utility'] as const

export const PARTNER_LOGOS = [
  { name: 'MetaMask', icon: '🦊' },
  { name: 'Coinbase', icon: '🔵' },
  { name: 'OpenSea', icon: '🌊' },
  { name: 'Rarible', icon: '🎨' },
  { name: 'Foundation', icon: '🏛️' },
  { name: 'Binance', icon: '⭐' },
]

export const HOW_IT_WORKS = [
  { step: '01', title: 'Set up your wallet', description: 'Once you\'ve set up your wallet of choice, connect it to NFTrix by clicking the wallet icon in the top right corner.', icon: '👛', color: 'from-purple-500 to-violet-600' },
  { step: '02', title: 'Create your collection', description: 'Click Create and set up your collection. Add social links, a description, profile and banner images, and set a secondary sales fee.', icon: '🎨', color: 'from-cyan-500 to-blue-600' },
  { step: '03', title: 'Add your NFTs', description: 'Upload your work, add a title and description, and customize your NFTs with properties, stats, and unlockable content.', icon: '🖼️', color: 'from-pink-500 to-rose-600' },
  { step: '04', title: 'List them for sale', description: 'Choose between auctions, fixed-price listings, and declining-price listings. You choose how you want to sell your NFTs!', icon: '💰', color: 'from-amber-500 to-orange-600' },
]
