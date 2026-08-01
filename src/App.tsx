import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/layout/Layout'
import { Skeleton } from './components/ui/Skeleton'

// Lazy load all pages for code splitting
const HomePage = lazy(() => import('./pages/HomePage'))
const MarketplacePage = lazy(() => import('./pages/MarketplacePage'))
const NFTDetailPage = lazy(() => import('./pages/NFTDetailPage'))
const CollectionsPage = lazy(() => import('./pages/CollectionsPage'))
const CreatorsPage = lazy(() => import('./pages/CreatorsPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))
const ActivityPage = lazy(() => import('./pages/ActivityPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

const PageLoader: React.FC = () => (
  <div className="container mx-auto px-4 py-20 space-y-8">
    <Skeleton className="h-10 w-1/3" rounded="xl" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <Skeleton className="w-full aspect-square" rounded="none" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  </div>
)

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="marketplace" element={<MarketplacePage />} />
              <Route path="nft/:id" element={<NFTDetailPage />} />
              <Route path="collections" element={<CollectionsPage />} />
              <Route path="creators" element={<CreatorsPage />} />
              <Route path="profile/:id" element={<ProfilePage />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
              <Route path="activity" element={<ActivityPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </AppProvider>
    </BrowserRouter>
  )
}

export default App
