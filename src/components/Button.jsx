import React from 'react'
import { cva } from 'class-variance-authority'
import { clsx } from 'clsx'
import { Loader2 } from 'lucide-react'

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md body font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-blue-600 focus-visible:ring-primary",
        secondary: "bg-gray-100 text-text-primary hover:bg-gray-200 focus-visible:ring-gray-500",
        outline: "border border-gray-300 bg-surface text-text-primary hover:bg-gray-50 focus-visible:ring-primary",
        destructive: "bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500"
      },
      size: {
        sm: "h-8 px-3 text-sm min-h-[2rem]",
        md: "h-10 px-4 min-h-[2.5rem]",
        lg: "h-12 px-6 text-lg min-h-[3rem]"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
)

export default function Button({ 
  className, 
  variant, 
  size, 
  children, 
  isLoading = false,
  loadingText,
  startIcon,
  endIcon,
  ...props 
}) {
  return (
    <button
      className={clsx(buttonVariants({ variant, size, className }))}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText || children}
        </>
      ) : (
        <>
          {startIcon && <span className="mr-2">{startIcon}</span>}
          {children}
          {endIcon && <span className="ml-2">{endIcon}</span>}
        </>
      )}
    </button>
  )
}
