"use client"

import { useState, useEffect } from "react"
import { AuthView } from "@/components/views/AuthView"
import { Navbar } from "@/components/layout/Navbar"
import { DashboardView } from "@/components/views/DashboardView"
import { ProfileView } from "@/components/views/ProfileView"
import { DiscussionsView } from "@/components/views/DiscussionsView"
import { EventsView } from "@/components/views/EventsView"
import { useCampusData } from "@/hooks/use-campus-data"
import { Toaster } from "@/components/ui/toaster"

export default function CampusConnectApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentView, setCurrentView] = useState('dashboard')
  const { user, hydrated } = useCampusData()

  // Handle "SPA" routing feel by preventing full reloads
  useEffect(() => {
    const savedAuth = localStorage.getItem('cc_auth')
    if (savedAuth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
    localStorage.setItem('cc_auth', 'true')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('cc_auth')
  }

  // Prevent flash of unauthenticated content
  if (!hydrated) return null

  if (!isAuthenticated) {
    return (
      <>
        <AuthView onLogin={handleLogin} />
        <Toaster />
      </>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      <Navbar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 animate-in fade-in duration-500">
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'profile' && <ProfileView />}
        {currentView === 'discussions' && <DiscussionsView />}
        {currentView === 'events' && <EventsView />}
      </main>

      {/* Bottom padding for mobile visibility if needed */}
      <footer className="py-8 text-center text-xs text-muted-foreground">
        <p>&copy; 2024 CampusConnect • Building Student Communities</p>
      </footer>
      <Toaster />
    </div>
  )
}