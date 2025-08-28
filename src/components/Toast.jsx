import React, { useEffect } from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { clsx } from 'clsx'

export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info'
}

export default function Toast({ 
  message, 
  type = TOAST_TYPES.INFO, 
  onClose,
  duration = 5000,
  position = 'bottom-right'
}) {
  useEffect(() => {
    if (duration !== Infinity) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2'
  }

  const getIcon = () => {
    switch (type) {
      case TOAST_TYPES.SUCCESS:
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case TOAST_TYPES.ERROR:
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case TOAST_TYPES.INFO:
      default:
        return <Info className="h-5 w-5 text-primary" />
    }
  }

  return (
    <div 
      className={clsx(
        "fixed z-50 flex items-center p-4 rounded-lg shadow-lg animate-slide-up",
        positionClasses[position],
        type === TOAST_TYPES.SUCCESS && "bg-green-50 border border-green-200",
        type === TOAST_TYPES.ERROR && "bg-red-50 border border-red-200",
        type === TOAST_TYPES.INFO && "bg-blue-50 border border-blue-200"
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center space-x-3">
        {getIcon()}
        <p className="body text-text-primary">{message}</p>
      </div>
      <button 
        onClick={onClose}
        className="ml-4 text-text-secondary hover:text-text-primary"
        aria-label="Close notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

