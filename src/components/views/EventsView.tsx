"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, Users } from "lucide-react"
import Image from "next/image"

const EVENTS = [
  {
    id: 1,
    title: "Tech-X Hackathon 2024",
    date: "Mar 15, 2024",
    time: "09:00 AM",
    location: "Main Auditorium",
    image: "https://picsum.photos/seed/ev1/800/400",
    category: "Technology",
    participants: 120
  },
  {
    id: 2,
    title: "Inter-College Cricket Final",
    date: "Mar 18, 2024",
    time: "02:30 PM",
    location: "Sports Complex",
    image: "https://picsum.photos/seed/ev2/800/400",
    category: "Sports",
    participants: 350
  },
  {
    id: 3,
    title: "Classical Night & Art Gala",
    date: "Mar 22, 2024",
    time: "06:00 PM",
    location: "Open Air Theater",
    image: "https://picsum.photos/seed/ev3/800/400",
    category: "Cultural",
    participants: 500
  }
]

export function EventsView() {
  return (
    <div className="container mx-auto max-w-6xl py-8 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Campus Events</h1>
          <p className="text-muted-foreground">Discover what's happening around campus this month.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full">My Tickets</Button>
          <Button className="rounded-full">Host an Event</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EVENTS.map((event) => (
          <Card key={event.id} className="border-none shadow-sm overflow-hidden hover:shadow-xl transition-all group flex flex-col">
            <div className="relative aspect-video w-full overflow-hidden">
              <Image 
                src={event.image} 
                alt={event.title} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                data-ai-hint="campus event"
              />
              <div className="absolute top-3 left-3">
                <Badge className="bg-white/90 text-primary hover:bg-white">{event.category}</Badge>
              </div>
            </div>
            <CardHeader className="p-5 pb-0">
              <CardTitle className="text-xl font-bold font-headline leading-tight group-hover:text-primary transition-colors">{event.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-3 flex-grow">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
                <Users className="h-4 w-4" />
                <span>{event.participants}+ students attending</span>
              </div>
            </CardContent>
            <CardFooter className="p-5 pt-0">
              <Button className="w-full bg-secondary hover:bg-secondary/90 font-bold shadow-lg shadow-secondary/20">Register Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}