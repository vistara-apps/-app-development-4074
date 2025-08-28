import React, { useState } from 'react'
import { Plus, Edit2, Trash2, DollarSign, AlertCircle } from 'lucide-react'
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

export default function BudgetManager({ trip }) {
  const { state, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    categoryName: '',
    estimatedCost: ''
  })
  const [formErrors, setFormErrors] = useState({
    categoryName: '',
    estimatedCost: ''
  })

  const tripBudgetItems = state.budgetItems.filter(b => b.tripId === trip.tripId)

  const validateForm = () => {
    const errors = {}
    
    if (!formData.categoryName) {
      errors.categoryName = 'Please select a category'
    }
    
    if (!formData.estimatedCost) {
      errors.estimatedCost = 'Please enter an estimated cost'
    } else if (parseFloat(formData.estimatedCost) <= 0) {
      errors.estimatedCost = 'Amount must be greater than zero'
    } else if (isNaN(parseFloat(formData.estimatedCost))) {
      errors.estimatedCost = 'Please enter a valid number'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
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
      
      dispatch({
        type: 'ADD_BUDGET_ITEM',
        payload: {
          tripId: trip.tripId,
          categoryName: formData.categoryName.trim(),
          estimatedCost: parseFloat(formData.estimatedCost)
        }
      })

      setFormData({ categoryName: '', estimatedCost: '' })
      setIsModalOpen(false)
    } catch (error) {
      console.error('Error adding budget item:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const totalBudget = tripBudgetItems.reduce((sum, item) => sum + item.estimatedCost, 0)

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="subheading text-text-primary">Budget Categories</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      {tripBudgetItems.length === 0 ? (
        <Card>
          <CardContent className="text-center space-y-md py-xl">
            <DollarSign className="h-16 w-16 text-text-secondary mx-auto opacity-50" />
            <p className="body text-text-secondary">No budget categories yet</p>
            <p className="caption text-text-secondary">
              Add budget categories to start planning your trip expenses
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Category
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-md">
            {tripBudgetItems.map((item) => (
              <Card key={item.budgetItemId} className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="flex items-center justify-between">
                  <div>
                    <h3 className="body font-medium text-text-primary">{item.categoryName}</h3>
                  </div>
                  <div className="flex items-center space-x-md">
                    <span className="body text-text-primary">
                      {trip.currency} {item.estimatedCost.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card variant="elevated" className="bg-gradient-to-r from-primary to-blue-600 text-white">
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="subheading text-white">Total Budget</span>
                <span className="subheading text-white">
                  {trip.currency} {totalBudget.toFixed(2)}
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
            setIsModalOpen(false)
            setFormData({ categoryName: '', estimatedCost: '' })
            setFormErrors({})
          }
        }}
        title="Add Budget Category"
      >
        <form onSubmit={handleSubmit} className="space-y-md">
          <div className="space-y-1">
            <label 
              htmlFor="categoryName" 
              className="flex items-center space-x-1 caption font-medium text-text-primary"
            >
              <span>Category</span>
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="categoryName"
                name="categoryName"
                value={formData.categoryName}
                onChange={handleInputChange}
                className={clsx(
                  "w-full px-3 py-2 border rounded-md body bg-surface text-text-primary",
                  "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                  "disabled:opacity-50 disabled:bg-gray-100",
                  formErrors.categoryName ? "border-red-500" : "border-gray-300"
                )}
                disabled={isSubmitting}
                aria-invalid={formErrors.categoryName ? "true" : "false"}
                aria-describedby={formErrors.categoryName ? "categoryName-error" : undefined}
                required
              >
                <option value="">Select a category</option>
                {defaultCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            {formErrors.categoryName && (
              <p 
                id="categoryName-error"
                className="caption text-red-500 flex items-center space-x-1 animate-fade-in"
              >
                <AlertCircle className="h-3 w-3" />
                <span>{formErrors.categoryName}</span>
              </p>
            )}
          </div>

          <Input
            id="estimatedCost"
            label={`Estimated Cost (${trip.currency})`}
            name="estimatedCost"
            type="number"
            step="0.01"
            min="0"
            value={formData.estimatedCost}
            onChange={handleInputChange}
            placeholder="0.00"
            required
            error={formErrors.estimatedCost}
            helperText="Enter the maximum amount you plan to spend"
            disabled={isSubmitting}
            success={formData.estimatedCost && !formErrors.estimatedCost && parseFloat(formData.estimatedCost) > 0}
          />

          <div className="flex space-x-md pt-md">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                if (!isSubmitting) {
                  setIsModalOpen(false)
                  setFormData({ categoryName: '', estimatedCost: '' })
                  setFormErrors({})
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
              {isSubmitting ? 'Adding...' : 'Add Category'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
