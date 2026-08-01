# NFTrix — Web3 NFT Marketplace

A production-ready, pixel-perfect Web3 NFT Marketplace built with React, TypeScript, and Tailwind CSS. Features a dark cyberpunk aesthetic with neon purple/cyan accents, smooth animations, and a complete simulated marketplace experience.

## Live Demo

> Deploy to Netlify for your live demo URL.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 3 | Utility-first styling |
| Vite 4 | Build tool & dev server |
| Framer Motion | Animations & transitions |
| React Router 6 | Client-side routing |
| Lucide React | Icon library |
| clsx | Conditional classnames |

## Features

### Pages
- **Landing Page** — Hero section, trending NFTs, how it works, categories, top creators, partners, news, CTA
- **Marketplace** — Full NFT grid with search, category tabs, price filters, sort options
- **NFT Detail** — Full auction/buy interface, attributes, bid history, related NFTs
- **Collections** — Sortable collection rankings with floor price, volume, items, owners
- **Creators** — Creator cards with profiles, volume stats, follower counts
- **Profile** — Cover photo, avatar, stats, created/collected/liked NFT tabs
- **Dashboard** — Portfolio stats, wallet info, activity feed (wallet-gated)
- **Favorites** — Personal NFT watchlist
- **Activity** — Transaction feed with type filters
- **Contact** — Validated contact form with success state
- **404** — Custom not found page

### UI/UX Features
- Responsive across mobile, tablet, laptop, desktop, large screens
- Smooth page transitions via Framer Motion
- Skeleton loading states
- Empty states with CTAs
- Form validation with error/success states
- Wallet connection modal (simulated)
- Notification bell with unread count
- Sticky navbar with scroll detection
- Infinite-scroll partner logos
- Category filter tabs
- NFT hover interactions with buy/bid reveal
- Favorite toggle with heart animation
- Copy-to-clipboard on NFT detail
- Floating stat cards on hero

## Project Structure

```
src/
├── components/
│   ├── home/          # Landing page sections
│   ├── layout/        # Navbar, Footer, Layout
│   ├── nft/           # NFTCard, NFTGrid
│   ├── ui/            # Button, Badge, Avatar, Modal, Skeleton, etc.
│   └── wallet/        # WalletModal
├── context/
│   └── AppContext.tsx  # Global state (wallet, favorites, notifications)
├── data/
│   └── mockData.ts    # All mock NFTs, creators, collections, activities
├── pages/             # All route pages
├── types/
│   └── index.ts       # TypeScript interfaces
└── index.css          # Global styles + Tailwind directives
```

## Setup & Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type check
npx tsc --noEmit

# Production build
npm run build

# Preview production build
npm run preview
```

## Deployment (Netlify)

1. Push to GitHub
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. The `netlify.toml` and `public/_redirects` handle SPA routing

## Architecture Notes

- **Code splitting**: Every page is lazy-loaded for optimal performance
- **Mock data**: Structured to mirror real blockchain data shapes — ready for API integration
- **Context API**: Wallet state, favorites, notifications, search all managed centrally
- **Type safety**: Full TypeScript coverage across all components and data
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation, focus styles
- **Image fallbacks**: All images have `onError` fallbacks to placeholder services

## Future Integration Points

- Replace `mockData.ts` calls with real API/GraphQL queries
- `connectWallet()` in AppContext → integrate wagmi/ethers.js/web3modal
- NFT minting flow → smart contract interactions
- Real-time prices → CoinGecko API
- IPFS for NFT metadata storage
