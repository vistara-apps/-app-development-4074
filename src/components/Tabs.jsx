import React, { useState, useId } from 'react'
import { clsx } from 'clsx'

export function Tabs({ defaultValue, children, onValueChange, label, orientation = 'horizontal' }) {
  const [activeTab, setActiveTab] = useState(defaultValue)
  const id = useId()

  const handleTabChange = (value) => {
    setActiveTab(value)
    onValueChange?.(value)
  }

  return (
    <div 
      className="space-y-lg"
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
    >
      {React.Children.map(children, child => 
        React.cloneElement(child, { 
          activeTab, 
          onTabChange: handleTabChange,
          tabsId: id
        })
      )}
    </div>
  )
}

export function TabsList({ children, activeTab, onTabChange, tabsId }) {
  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-md">
      {React.Children.map(children, (child, index) => 
        React.cloneElement(child, { 
          activeTab, 
          onTabChange,
          tabsId,
          index
        })
      )}
    </div>
  )
}

export function TabsTrigger({ value, children, activeTab, onTabChange, tabsId, index }) {
  const isActive = activeTab === value
  const tabId = `${tabsId}-tab-${value}`
  const panelId = `${tabsId}-panel-${value}`

  return (
    <button
      id={tabId}
      role="tab"
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      className={clsx(
        "px-4 py-2 body font-medium rounded transition-colors duration-150",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        isActive 
          ? "bg-surface text-primary shadow-sm" 
          : "text-text-secondary hover:text-text-primary"
      )}
      onClick={() => onTabChange(value)}
      onKeyDown={(e) => {
        // Handle keyboard navigation
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault()
          const nextButton = e.target.nextElementSibling
          if (nextButton) {
            nextButton.click()
            nextButton.focus()
          }
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault()
          const prevButton = e.target.previousElementSibling
          if (prevButton) {
            prevButton.click()
            prevButton.focus()
          }
        }
      }}
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, activeTab, children, tabsId }) {
  if (activeTab !== value) return null
  
  const tabId = `${tabsId}-tab-${value}`
  const panelId = `${tabsId}-panel-${value}`

  return (
    <div 
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className="animate-fade-in focus:outline-none"
    >
      {children}
    </div>
  )
}
