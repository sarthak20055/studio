"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MessageCircle, ThumbsUp, Filter, Search } from "lucide-react"

const DISCUSSIONS = [
  {
    id: 1,
    title: "How to prepare for Data Structures & Algorithms midterms?",
    author: "Karan Johar",
    category: "Academics",
    replies: 15,
    likes: 32,
    time: "4h ago"
  },
  {
    id: 2,
    title: "Best place on campus for late-night coffee?",
    author: "Simran Kaur",
    category: "Campus Life",
    replies: 8,
    likes: 12,
    time: "6h ago"
  },
  {
    id: 3,
    title: "Looking for team members for the Smart India Hackathon!",
    author: "Vikram Seth",
    category: "Projects",
    replies: 24,
    likes: 45,
    time: "10h ago"
  }
]

export function DiscussionsView() {
  return (
    <div className="container mx-auto max-w-5xl py-8 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Discussion Hub</h1>
          <p className="text-muted-foreground">Clear your doubts and engage with your campus community.</p>
        </div>
        <Button className="rounded-full shadow-lg shadow-primary/20">Ask a Question</Button>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search discussions..." className="pl-10 rounded-full" />
        </div>
        <Button variant="outline" className="rounded-full gap-2">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="space-y-4">
        {DISCUSSIONS.map((topic) => (
          <Card key={topic.id} className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px] px-2 py-0 h-5">{topic.category}</Badge>
                    <span className="text-xs text-muted-foreground">• Posted by {topic.author}</span>
                    <span className="text-xs text-muted-foreground">• {topic.time}</span>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{topic.title}</CardTitle>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/50 min-w-[50px]">
                    <span className="text-sm font-bold">{topic.replies}</span>
                    <span className="text-[10px] text-muted-foreground">Replies</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                  <ThumbsUp className="h-4 w-4" /> {topic.likes} Helpful
                </Button>
                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                  <MessageCircle className="h-4 w-4" /> Participate
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}