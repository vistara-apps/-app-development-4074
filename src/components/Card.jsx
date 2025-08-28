import React from 'react'
import { clsx } from 'clsx'

export default function Card({ 
  className, 
  variant = 'default', 
  interactive = false,
  children, 
  ...props 
}) {
  return (
    <div
      className={clsx(
        "bg-surface rounded-lg border border-gray-200 overflow-hidden",
        variant === 'elevated' && "shadow-card",
        variant === 'default' && "shadow-sm",
        interactive && "transition-all duration-200 hover:shadow-elevated hover:border-gray-300 hover:translate-y-[-2px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div 
      className={clsx(
        "p-lg border-b border-gray-200 flex items-center justify-between",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  )
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={clsx("p-lg", className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div 
      className={clsx(
        "p-lg border-t border-gray-200 flex items-center justify-between",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }) {
  return (
    <h3 
      className={clsx(
        "subheading text-text-primary",
        className
      )} 
      {...props}
    >
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p 
      className={clsx(
        "caption text-text-secondary mt-1",
        className
      )} 
      {...props}
    >
      {children}
    </p>
  )
}
