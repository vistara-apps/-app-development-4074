import React, { useState } from 'react'
import { format } from 'date-fns'
import { Plus, Edit2, Trash2, Receipt, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from './Card'
import Button from './Button'
import Input from './Input'
import Modal from './Modal'
import { clsx } from 'clsx'

const defaultCategories = [
  'Flights',
  'Accommodation', 
  'Food & Dining',
  'Transportation',
  'Activities',
  'Shopping',
  'Miscellaneous'
]

export default function ExpenseTracker({ trip }) {
  const { state, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    isShared: false,
    splitWithUserIds: []
  })
  const [formErrors, setFormErrors] = useState({
    description: '',
    amount: '',
    category: '',
    date: ''
  })

  const tripExpenses = state.expenses
    .filter(e => e.tripId === trip.tripId)
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  const validateForm = () => {
    const errors = {}
    
    if (!formData.description.trim()) {
      errors.description = 'Please enter a description'
    } else if (formData.description.trim().length < 3) {
      errors.description = 'Description must be at least 3 characters'
    }
    
    if (!formData.amount) {
      errors.amount = 'Please enter an amount'
    } else if (parseFloat(formData.amount) <= 0) {
      errors.amount = 'Amount must be greater than zero'
    } else if (isNaN(parseFloat(formData.amount))) {
      errors.amount = 'Please enter a valid number'
    }
    
    if (!formData.category) {
      errors.category = 'Please select a category'
    }
    
    if (!formData.date) {
      errors.date = 'Please select a date'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error when user types
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      // Simulate network delay for demonstration
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const expenseData = {
        ...formData,
        tripId: trip.tripId,
        amount: parseFloat(formData.amount),
        description: formData.description.trim()
      }

      if (editingExpense) {
        dispatch({
          type: 'UPDATE_EXPENSE',
          payload: {
            ...expenseData,
            expenseId: editingExpense.expenseId
          }
        })
      } else {
        dispatch({
          type: 'ADD_EXPENSE',
          payload: expenseData
        })
      }

      resetForm()
    } catch (error) {
      console.error('Error saving expense:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({
      description: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
      isShared: false,
      splitWithUserIds: []
    })
    setFormErrors({})
    setEditingExpense(null)
    setIsModalOpen(false)
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setFormData({
      description: expense.description,
      amount: expense.amount.toString(),
      category: expense.category,
      date: expense.date.split('T')[0],
      isShared: expense.isShared || false,
      splitWithUserIds: expense.splitWithUserIds || []
    })
    setFormErrors({})
    setIsModalOpen(true)
  }

  const handleDelete = (expenseId) => {
    if (typeof window !== 'undefined' && window.confirm('Are you sure you want to delete this expense?')) {
      dispatch({
        type: 'DELETE_EXPENSE',
        payload: expenseId
      })
    }
  }

  const totalExpenses = tripExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="subheading text-text-primary">Expenses</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {tripExpenses.length === 0 ? (
        <Card>
          <CardContent className="text-center space-y-md py-xl">
            <Receipt className="h-16 w-16 text-text-secondary mx-auto opacity-50" />
            <p className="body text-text-secondary">No expenses tracked yet</p>
            <p className="caption text-text-secondary">
              Start logging your travel expenses to keep track of your spending
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Expense
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-md">
            {tripExpenses.map((expense) => (
              <Card key={expense.expenseId} className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="space-y-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="body font-medium text-text-primary">
                          {expense.description}
                        </h3>
                        {expense.isShared && (
                          <span className="px-2 py-1 bg-accent text-white caption rounded">
                            Shared
                          </span>
                        )}
                      </div>
                      <p className="caption text-text-secondary">{expense.category}</p>
                      <p className="caption text-text-secondary">
                        {format(new Date(expense.date), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <div className="flex items-center space-x-md">
                      <span className="subheading text-text-primary">
                        {trip.currency} {expense.amount.toFixed(2)}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(expense)}
                          aria-label={`Edit ${expense.description}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(expense.expenseId)}
                          aria-label={`Delete ${expense.description}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card variant="elevated" className="bg-gradient-to-r from-accent to-green-600 text-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="subheading text-white">Total Spent</span>
                <span className="subheading text-white">
                  {trip.currency} {totalExpenses.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          if (!isSubmitting) {
            resetForm()
          }
        }}
        title={editingExpense ? 'Edit Expense' : 'Add Expense'}
        className="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-md">
          <Input
            id="description"
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="e.g., Dinner at restaurant"
            required
            error={formErrors.description}
            helperText="Briefly describe what this expense was for"
            disabled={isSubmitting}
            success={formData.description && !formErrors.description && formData.description.trim().length >= 3}
          />

          <Input
            id="amount"
            label={`Amount (${trip.currency})`}
            name="amount"
            type="number"
            step="0.01"
            min="0"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="0.00"
            required
            error={formErrors.amount}
            helperText="Enter the amount you spent"
            disabled={isSubmitting}
            success={formData.amount && !formErrors.amount && parseFloat(formData.amount) > 0}
          />

          <div className="space-y-1">
            <label 
              htmlFor="category" 
              className="flex items-center space-x-1 caption font-medium text-text-primary"
            >
              <span>Category</span>
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={clsx(
                  "w-full px-3 py-2 border rounded-md body bg-surface text-text-primary",
                  "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                  "disabled:opacity-50 disabled:bg-gray-100",
                  formErrors.category ? "border-red-500" : "border-gray-300"
                )}
                disabled={isSubmitting}
                aria-invalid={formErrors.category ? "true" : "false"}
                aria-describedby={formErrors.category ? "category-error" : undefined}
                required
              >
                <option value="">Select a category</option>
                {defaultCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            {formErrors.category && (
              <p 
                id="category-error"
                className="caption text-red-500 flex items-center space-x-1 animate-fade-in"
              >
                <AlertCircle className="h-3 w-3" />
                <span>{formErrors.category}</span>
              </p>
            )}
          </div>

          <Input
            id="date"
            label="Date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleInputChange}
            required
            error={formErrors.date}
            disabled={isSubmitting}
          />

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isShared"
              name="isShared"
              checked={formData.isShared}
              onChange={handleInputChange}
              className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4"
              disabled={isSubmitting}
            />
            <label htmlFor="isShared" className="caption text-text-primary">
              This is a shared expense
            </label>
          </div>

          <div className="flex space-x-md pt-md">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                if (!isSubmitting) {
                  resetForm()
                }
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting 
                ? (editingExpense ? 'Updating...' : 'Adding...') 
                : (editingExpense ? 'Update' : 'Add') + ' Expense'
              }
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
