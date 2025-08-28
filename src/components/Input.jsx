import React, { useState } from 'react'
import { clsx } from 'clsx'
import { AlertCircle, Check } from 'lucide-react'

export default function Input({ 
  className, 
  label, 
  error,
  success,
  helperText,
  required,
  showValidationIcon = true,
  ...props 
}) {
  const [isFocused, setIsFocused] = useState(false)
  const [isTouched, setIsTouched] = useState(false)
  
  const handleFocus = (e) => {
    setIsFocused(true)
    props.onFocus?.(e)
  }
  
  const handleBlur = (e) => {
    setIsFocused(false)
    setIsTouched(true)
    props.onBlur?.(e)
  }

  const showError = error && (isTouched || props.value)
  const showSuccess = success && !error && props.value && !isFocused

  return (
    <div className="space-y-1">
      {label && (
        <label 
          htmlFor={props.id || props.name} 
          className="flex items-center space-x-1 caption font-medium text-text-primary"
        >
          <span>{label}</span>
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          className={clsx(
            "w-full px-3 py-2 border rounded-md body bg-surface text-text-primary placeholder-text-secondary",
            "focus:outline-none focus:ring-2 focus:border-transparent transition-colors duration-150",
            "disabled:opacity-50 disabled:bg-gray-100",
            showError && "border-red-500 focus:ring-red-500 pr-10",
            showSuccess && "border-green-500 focus:ring-green-500 pr-10",
            !showError && !showSuccess && "border-gray-300 focus:ring-primary",
            className
          )}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={
            (props.id || props.name) 
              ? `${props.id || props.name}-${showError ? 'error' : 'helper'}` 
              : undefined
          }
          {...props}
        />
        {showValidationIcon && (
          <>
            {showError && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <AlertCircle className="h-5 w-5 text-red-500" />
              </div>
            )}
            {showSuccess && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Check className="h-5 w-5 text-green-500" />
              </div>
            )}
          </>
        )}
      </div>
      {showError && (
        <p 
          className="caption text-red-500 flex items-center space-x-1 animate-fade-in"
          id={`${props.id || props.name}-error`}
        >
          <AlertCircle className="h-3 w-3" />
          <span>{error}</span>
        </p>
      )}
      {!showError && helperText && (
        <p 
          className="caption text-text-secondary"
          id={`${props.id || props.name}-helper`}
        >
          {helperText}
        </p>
      )}
    </div>
  )
}
