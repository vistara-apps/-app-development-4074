import React, { createContext, useContext, useReducer, useEffect, useState } from 'react'
import { useToast } from './ToastContext'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'user@example.com',
    name: 'John Doe',
    currencyPreference: 'USD'
  },
  trips: [],
  currentTrip: null,
  expenses: [],
  budgetItems: [],
  isLoading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }
      
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      }
      
    case 'LOAD_DATA':
      return {
        ...state,
        trips: action.payload.trips || [],
        expenses: action.payload.expenses || [],
        budgetItems: action.payload.budgetItems || [],
        isLoading: false,
        error: null
      }

    case 'ADD_TRIP':
      const newTrip = {
        ...action.payload,
        tripId: `trip-${Date.now()}`,
        userId: state.user.userId
      }
      const updatedTrips = [...state.trips, newTrip]
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('tripSplitterTrips', JSON.stringify(updatedTrips))
      }
      return {
        ...state,
        trips: updatedTrips,
        isLoading: false,
        error: null
      }

    case 'SET_CURRENT_TRIP':
      return {
        ...state,
        currentTrip: action.payload
      }

    case 'ADD_BUDGET_ITEM':
      const newBudgetItem = {
        ...action.payload,
        budgetItemId: `budget-${Date.now()}`
      }
      const updatedBudgetItems = [...state.budgetItems, newBudgetItem]
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('tripSplitterBudgetItems', JSON.stringify(updatedBudgetItems))
      }
      return {
        ...state,
        budgetItems: updatedBudgetItems,
        isLoading: false,
        error: null
      }

    case 'ADD_EXPENSE':
      const newExpense = {
        ...action.payload,
        expenseId: `expense-${Date.now()}`,
        paidByUserId: state.user.userId,
        date: action.payload.date || new Date().toISOString()
      }
      const updatedExpenses = [...state.expenses, newExpense]
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('tripSplitterExpenses', JSON.stringify(updatedExpenses))
      }
      return {
        ...state,
        expenses: updatedExpenses,
        isLoading: false,
        error: null
      }

    case 'UPDATE_EXPENSE':
      const expenseIndex = state.expenses.findIndex(exp => exp.expenseId === action.payload.expenseId)
      if (expenseIndex === -1) return state
      
      const updatedExpensesList = [...state.expenses]
      updatedExpensesList[expenseIndex] = { ...updatedExpensesList[expenseIndex], ...action.payload }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('tripSplitterExpenses', JSON.stringify(updatedExpensesList))
      }
      return {
        ...state,
        expenses: updatedExpensesList,
        isLoading: false,
        error: null
      }

    case 'DELETE_EXPENSE':
      const filteredExpenses = state.expenses.filter(exp => exp.expenseId !== action.payload)
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('tripSplitterExpenses', JSON.stringify(filteredExpenses))
      }
      return {
        ...state,
        expenses: filteredExpenses,
        isLoading: false,
        error: null
      }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const toast = useToast ? useToast() : null

  // Enhanced dispatch with loading state and error handling
  const asyncDispatch = async (action) => {
    if (action.async) {
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        
        // Simulate API call delay
        if (process.env.NODE_ENV === 'development') {
          await new Promise(resolve => setTimeout(resolve, 500))
        }
        
        const result = await action.payload
        dispatch({ type: action.type, payload: result })
        
        // Show success toast if specified
        if (action.successMessage && toast) {
          toast.success(action.successMessage)
        }
        
        return result
      } catch (error) {
        console.error(`Error in ${action.type}:`, error)
        dispatch({ type: 'SET_ERROR', payload: error.message || 'An error occurred' })
        
        // Show error toast if specified
        if (action.errorMessage && toast) {
          toast.error(action.errorMessage || 'An error occurred')
        }
        
        throw error
      }
    } else {
      dispatch(action)
      
      // Show success toast if specified
      if (action.successMessage && toast) {
        toast.success(action.successMessage)
      }
    }
  }

  useEffect(() => {
    // Load data from localStorage only in browser
    const loadData = async () => {
      try {
        if (typeof localStorage !== 'undefined') {
          const trips = JSON.parse(localStorage.getItem('tripSplitterTrips') || '[]')
          const expenses = JSON.parse(localStorage.getItem('tripSplitterExpenses') || '[]')
          const budgetItems = JSON.parse(localStorage.getItem('tripSplitterBudgetItems') || '[]')
          
          // Simulate loading delay in development
          if (process.env.NODE_ENV === 'development') {
            await new Promise(resolve => setTimeout(resolve, 800))
          }
          
          dispatch({
            type: 'LOAD_DATA',
            payload: { trips, expenses, budgetItems }
          })
        }
      } catch (error) {
        console.error('Error loading data:', error)
        dispatch({ 
          type: 'SET_ERROR', 
          payload: 'Failed to load your data. Please try refreshing the page.' 
        })
        
        if (toast) {
          toast.error('Failed to load your data. Please try refreshing the page.')
        }
      } finally {
        setIsInitialLoading(false)
      }
    }
    
    loadData()
  }, [toast])

  return (
    <AppContext.Provider value={{ state, dispatch: asyncDispatch, isInitialLoading }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
