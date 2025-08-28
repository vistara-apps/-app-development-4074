import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { ToastProvider } from './context/ToastContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import TripsPage from './pages/TripsPage'
import TripDetailPage from './pages/TripDetailPage'
import CreateTripPage from './pages/CreateTripPage'
import { Loader2 } from 'lucide-react'
import { useApp } from './context/AppContext'

// Loading screen component
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center space-y-md">
        <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto" />
        <p className="body text-text-primary">Loading TripSplitter...</p>
      </div>
    </div>
  )
}

// Error screen component
function ErrorScreen({ message }) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center space-y-md max-w-md p-lg">
        <div className="text-red-500 text-5xl">⚠️</div>
        <h1 className="heading text-text-primary">Something went wrong</h1>
        <p className="body text-text-secondary">{message || "We're having trouble loading the app. Please try refreshing the page."}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Refresh Page
        </button>
      </div>
    </div>
  )
}

// App content with routes
function AppContent() {
  const { state, isInitialLoading } = useApp()
  
  if (isInitialLoading) {
    return <LoadingScreen />
  }
  
  if (state.error) {
    return <ErrorScreen message={state.error} />
  }
  
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="container py-lg">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/trips/new" element={<CreateTripPage />} />
          <Route path="/trips/:tripId" element={<TripDetailPage />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ToastProvider>
  )
}

export default App
