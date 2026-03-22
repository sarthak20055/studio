"use client"

import { useState } from "react"
import { Heart, MessageSquare, Share2, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { type Post } from "@/hooks/use-campus-data"
import Image from "next/image"

interface PostListProps {
  posts: Post[]
  onLike: (id: string) => void
  onComment: (id: string, text: string) => void
}

export function PostList({ posts, onLike, onComment }: PostListProps) {
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({})

  const handleCommentSubmit = (postId: string) => {
    if (!commentText[postId]?.trim()) return
    onComment(postId, commentText[postId])
    setCommentText(prev => ({ ...prev, [postId]: '' }))
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Card key={post.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={post.avatar} />
                <AvatarFallback>{post.author[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-sm font-semibold">{post.author}</h3>
                <p className="text-xs text-muted-foreground">{post.timestamp}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="px-4 pb-3 pt-0">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
            {post.image && (
              <div className="mt-4 relative aspect-[16/9] w-full rounded-lg overflow-hidden border">
                <Image 
                  src={post.image} 
                  alt="Post attachment" 
                  fill 
                  className="object-cover"
                  data-ai-hint="campus life"
                />
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col p-4 pt-0">
            <div className="flex w-full items-center justify-between pb-2">
              <div className="flex gap-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="flex gap-1.5 px-2 hover:text-red-500"
                  onClick={() => onLike(post.id)}
                >
                  <Heart className={`h-4 w-4 ${post.likes > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                  <span className="text-xs font-medium">{post.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex gap-1.5 px-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="text-xs font-medium">{post.comments.length}</span>
                </Button>
              </div>
              <Button variant="ghost" size="sm" className="px-2">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
            
            <Separator className="my-2" />
            
            <div className="w-full space-y-3 pt-2">
              {post.comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <div className="rounded-2xl bg-muted/50 p-2 text-xs flex-1">
                    <span className="font-bold mr-2">{comment.author}</span>
                    <span className="text-muted-foreground">{comment.text}</span>
                  </div>
                </div>
              ))}
              
              <div className="flex gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://picsum.photos/seed/current/100/100" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex flex-1 gap-2">
                  <Input 
                    placeholder="Write a comment..." 
                    className="h-8 text-xs bg-muted/30"
                    value={commentText[post.id] || ''}
                    onChange={(e) => setCommentText(prev => ({ ...prev, [post.id]: e.target.value }))}
                    onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit(post.id)}
                  />
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="h-8 text-xs font-semibold text-primary"
                    onClick={() => handleCommentSubmit(post.id)}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}