"use client"

import { LogOut, Search, User, Bell, MessageSquare, Home, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface NavbarProps {
  currentView: string
  onViewChange: (view: string) => void
  user: { name: string; avatar: string }
  onLogout: () => void
}

export function Navbar({ currentView, onViewChange, user, onLogout }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onViewChange('dashboard')}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-bold text-xl shadow-lg shadow-primary/20">
            C
          </div>
          <span className="hidden text-xl font-bold text-primary md:inline-block font-headline">CampusConnect</span>
        </div>

        <div className="hidden max-w-sm flex-1 px-4 md:flex">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search posts, people, events..."
              className="w-full bg-muted/50 pl-9 focus:bg-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            className={currentView === 'dashboard' ? 'text-primary' : ''}
            onClick={() => onViewChange('dashboard')}
          >
            <Home className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={currentView === 'discussions' ? 'text-primary' : ''}
            onClick={() => onViewChange('discussions')}
          >
            <MessageSquare className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={currentView === 'events' ? 'text-primary' : ''}
            onClick={() => onViewChange('events')}
          >
            <Calendar className="h-5 w-5" />
          </Button>
          
          <div className="mx-1 h-6 w-px bg-border hidden sm:block"></div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive border-2 border-white"></span>
          </Button>

          <Button 
            variant="ghost" 
            className="flex items-center gap-2 pl-2 pr-1"
            onClick={() => onViewChange('profile')}
          >
            <Avatar className="h-8 w-8 border-2 border-primary/20">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium lg:inline-block">{user.name}</span>
          </Button>

          <Button variant="ghost" size="icon" onClick={onLogout}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}