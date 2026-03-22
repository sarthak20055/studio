"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { PostList } from "@/components/feed/PostList"
import { ImagePlus, MapPin, Send } from "lucide-react"
import { useCampusData } from "@/hooks/use-campus-data"

export function DashboardView() {
  const { posts, addPost, toggleLike, addComment } = useCampusData()
  const [newPostContent, setNewPostContent] = useState('')

  const handlePostSubmit = () => {
    if (!newPostContent.trim()) return
    addPost(newPostContent)
    setNewPostContent('')
  }

  return (
    <div className="container mx-auto max-w-5xl py-8 px-4">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden bg-white">
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex-1 space-y-4">
                  <Textarea
                    placeholder="What's happening on campus?"
                    className="min-h-[100px] border-none bg-muted/30 focus-visible:ring-0 resize-none text-base"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                  />
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                        <ImagePlus className="mr-2 h-4 w-4" />
                        Media
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                        <MapPin className="mr-2 h-4 w-4" />
                        Location
                      </Button>
                    </div>
                    <Button 
                      className="px-6 rounded-full font-bold shadow-lg shadow-primary/20"
                      onClick={handlePostSubmit}
                    >
                      Post Now
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <PostList posts={posts} onLike={toggleLike} onComment={addComment} />
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block space-y-6">
          <Card className="border-none shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-4 font-headline">Trending Topics</h3>
              <div className="space-y-4">
                {['#AnnualFest2024', '#PlacementSeason', '#MidTerms', '#HostelLife'].map((tag) => (
                  <div key={tag} className="flex flex-col">
                    <span className="text-sm font-semibold text-primary cursor-pointer hover:underline">{tag}</span>
                    <span className="text-xs text-muted-foreground">1.2k students discussing</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-6 text-xs">Show More</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-2">Campus Connect Pro</h3>
              <p className="text-sm opacity-90 mb-4">Get early access to internship drives and exclusive campus workshops.</p>
              <Button variant="secondary" className="w-full font-bold">Upgrade Now</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}