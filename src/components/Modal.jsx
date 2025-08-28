import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Button from './Button'
import { createPortal } from 'react-dom'

export default function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  className = '',
  description
}) {
  const modalRef = useRef(null)
  const previouslyFocusedElement = useRef(null)
  
  // Handle body scroll lock
  useEffect(() => {
    if (isOpen && typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden'
      
      // Store the currently focused element to restore it when the modal closes
      previouslyFocusedElement.current = document.activeElement
    } else if (typeof document !== 'undefined') {
      document.body.style.overflow = 'unset'
      
      // Restore focus when modal closes
      if (previouslyFocusedElement.current) {
        previouslyFocusedElement.current.focus()
      }
    }
    
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = 'unset'
      }
    }
  }, [isOpen])
  
  // Focus trap inside modal
  useEffect(() => {
    if (!isOpen) return
    
    const handleKeyDown = (e) => {
      // Close on escape key
      if (e.key === 'Escape') {
        onClose()
        return
      }
      
      // Trap focus inside modal
      if (e.key === 'Tab') {
        if (!modalRef.current) return
        
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]
        
        // If shift+tab and on first element, move to last element
        if (e.shiftKey && document.activeElement === firstElement) {
          lastElement.focus()
          e.preventDefault()
        } 
        // If tab and on last element, move to first element
        else if (!e.shiftKey && document.activeElement === lastElement) {
          firstElement.focus()
          e.preventDefault()
        }
      }
    }
    
    // Focus the first focusable element in the modal
    setTimeout(() => {
      if (modalRef.current) {
        const focusableElement = modalRef.current.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (focusableElement) {
          focusableElement.focus()
        }
      }
    }, 50)
    
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null
  
  // Use createPortal to render the modal at the end of the document body
  return createPortal(
    <div 
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${title?.replace(/\s+/g, '-').toLowerCase()}`}
      aria-describedby={description ? `modal-desc-${title?.replace(/\s+/g, '-').toLowerCase()}` : undefined}
    >
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
        
        {/* Modal content */}
        <div 
          ref={modalRef}
          className={`relative bg-surface rounded-lg shadow-xl w-full max-w-md animate-slide-up ${className}`}
        >
          <div className="flex items-center justify-between p-lg border-b border-gray-200">
            <h2 
              id={`modal-title-${title?.replace(/\s+/g, '-').toLowerCase()}`}
              className="subheading text-text-primary"
            >
              {title}
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="p-1 h-8 w-8"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="p-lg">
            {description && (
              <p 
                id={`modal-desc-${title?.replace(/\s+/g, '-').toLowerCase()}`}
                className="sr-only"
              >
                {description}
              </p>
            )}
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
