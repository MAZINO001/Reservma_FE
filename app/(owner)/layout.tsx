import React from 'react'
import { redirect } from 'next/navigation'

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Add auth check to ensure user is logged in and has owner role
  // If not authenticated or not owner, redirect to login
  
  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}
