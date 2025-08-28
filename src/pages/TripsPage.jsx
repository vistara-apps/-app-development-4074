import React from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { PlusCircle, MapPin, Calendar, DollarSign, Plane, Loader2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/Card'
import Button from '../components/Button'

export default function TripsPage() {
  const { state, isInitialLoading } = useApp()
  const { trips, expenses } = state

  const getTripExpenseTotal = (tripId) => {
    return expenses
      .filter(expense => expense.tripId === tripId)
      .reduce((total, expense) => total + expense.amount, 0)
  }

  // Loading state
  if (isInitialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center space-y-md">
          <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto" />
          <p className="body text-text-secondary">Loading your trips...</p>
        </div>
      </div>
    )
  }

  // Empty state
  if (trips.length === 0) {
    return (
      <div className="text-center space-y-lg max-w-md mx-auto py-xl">
        <div className="space-y-md">
          <div className="relative mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
            <Plane className="h-12 w-12 text-primary animate-pulse" />
          </div>
          <h2 className="heading text-text-primary">No trips yet</h2>
          <p className="body text-text-secondary">
            Start planning your first trip and keep track of all your expenses in one place.
          </p>
        </div>
        <Link to="/trips/new">
          <Button 
            size="lg"
            startIcon={<PlusCircle className="w-5 h-5" />}
            className="animate-bounce-slow"
          >
            Create Your First Trip
          </Button>
        </Link>
      </div>
    )
  }

  // Trips list
  return (
    <div className="space-y-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="heading text-text-primary">My Trips</h1>
        <Link to="/trips/new">
          <Button
            startIcon={<PlusCircle className="w-5 h-5" />}
            className="w-full sm:w-auto"
          >
            New Trip
          </Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-lg">
        {trips.map((trip) => (
          <Link 
            key={trip.tripId} 
            to={`/trips/${trip.tripId}`}
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
          >
            <Card 
              interactive 
              className="h-full"
            >
              <CardHeader>
                <CardTitle>{trip.tripName}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-md">
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Calendar className="h-4 w-4 flex-shrink-0" />
                  <span className="caption">
                    {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <DollarSign className="h-4 w-4 flex-shrink-0" />
                  <span className="caption">
                    Total spent: {trip.currency} {getTripExpenseTotal(trip.tripId).toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
