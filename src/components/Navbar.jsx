import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Menu, X, Home, Briefcase, Plus, LogOut } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuRef = useRef(null)
  
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  // Close mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  return (
    <nav className="bg-surface shadow-card border-b border-gray-200 sticky top-0 z-10">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-primary" />
            <span className="heading text-primary">TripSplitter</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`body transition-colors duration-150 flex items-center space-x-2 ${
                isActive('/') ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link 
              to="/trips" 
              className={`body transition-colors duration-150 flex items-center space-x-2 ${
                isActive('/trips') 
                  ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>My Trips</span>
            </Link>
            <Link 
              to="/trips/new" 
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors text-sm font-medium"
            >
              <Plus className="h-4 w-4" />
              <span>New Trip</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-text-secondary" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          ref={menuRef}
          className="md:hidden bg-surface border-t border-gray-200 animate-slide-up"
        >
          <div className="container py-md space-y-1">
            <Link 
              to="/" 
              className={`flex items-center space-x-3 p-3 rounded-md ${
                isActive('/') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <Home className="h-5 w-5" />
              <span className="body">Home</span>
            </Link>
            <Link 
              to="/trips" 
              className={`flex items-center space-x-3 p-3 rounded-md ${
                isActive('/trips') && !isActive('/trips/new')
                  ? 'bg-primary/10 text-primary' 
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <Briefcase className="h-5 w-5" />
              <span className="body">My Trips</span>
            </Link>
            <Link 
              to="/trips/new" 
              className={`flex items-center space-x-3 p-3 rounded-md ${
                isActive('/trips/new') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <Plus className="h-5 w-5" />
              <span className="body">New Trip</span>
            </Link>
            <div className="border-t border-gray-200 my-2"></div>
            <button 
              className="w-full flex items-center space-x-3 p-3 rounded-md text-text-secondary hover:bg-gray-100"
              onClick={() => {
                // This would be a logout function in a real app
                alert('Logout functionality would go here in a real app')
              }}
            >
              <LogOut className="h-5 w-5" />
              <span className="body">Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
