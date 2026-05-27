import React from 'react'
import { redirect } from 'next/navigation'

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Add auth check to ensure user is logged in and has customer role
  // If not authenticated or not customer, redirect to login
  
  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}
