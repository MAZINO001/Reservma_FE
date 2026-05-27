import React from 'react'
import { redirect } from 'next/navigation'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'

export default function SharedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Add auth check to ensure user is logged in
  // If not authenticated, redirect to login
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
