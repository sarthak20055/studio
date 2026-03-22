"use client"

import { useState, useEffect } from 'react'

export interface Post {
  id: string
  author: string
  avatar: string
  content: string
  timestamp: string
  likes: number
  comments: Comment[]
  image?: string
}

export interface Comment {
  id: string
  author: string
  text: string
  timestamp: string
}

export interface User {
  name: string
  email: string
  major: string
  bio: string
  avatar: string
}

const DEFAULT_USER: User = {
  name: 'Rahul Sharma',
  email: 'rahul.s@university.edu',
  major: 'Computer Science',
  bio: 'Exploring the world of AI and Campus Life! 🚀',
  avatar: 'https://picsum.photos/seed/rahul/100/100'
}

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'Priya Verma',
    avatar: 'https://picsum.photos/seed/priya/100/100',
    content: 'Just finished my first semester project! Campus life is so exciting! 🎓✨',
    timestamp: '2 hours ago',
    likes: 12,
    comments: [
      { id: 'c1', author: 'Amit', text: 'Congrats Priya!', timestamp: '1 hour ago' }
    ]
  },
  {
    id: '2',
    author: 'Campus News',
    avatar: 'https://picsum.photos/seed/news/100/100',
    content: 'Don\'t forget to register for the upcoming Hackathon next week! Prize pool of ₹50,000! 💻🏆',
    timestamp: '5 hours ago',
    likes: 45,
    comments: [],
    image: 'https://picsum.photos/seed/hack/800/400'
  }
]

export function useCampusData() {
  const [posts, setPosts] = useState<Post[]>([])
  const [user, setUser] = useState<User>(DEFAULT_USER)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const savedPosts = localStorage.getItem('cc_posts')
    const savedUser = localStorage.getItem('cc_user')
    
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts))
    } else {
      setPosts(INITIAL_POSTS)
      localStorage.setItem('cc_posts', JSON.stringify(INITIAL_POSTS))
    }

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    setHydrated(true)
  }, [])

  const savePosts = (newPosts: Post[]) => {
    setPosts(newPosts)
    localStorage.setItem('cc_posts', JSON.stringify(newPosts))
  }

  const addPost = (content: string, image?: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: user.name,
      avatar: user.avatar,
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: [],
      image
    }
    savePosts([newPost, ...posts])
  }

  const toggleLike = (postId: string) => {
    const updated = posts.map(p => 
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    )
    savePosts(updated)
  }

  const addComment = (postId: string, text: string) => {
    const updated = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, {
            id: Date.now().toString(),
            author: user.name,
            text,
            timestamp: 'Just now'
          }]
        }
      }
      return p
    })
    savePosts(updated)
  }

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem('cc_user', JSON.stringify(updatedUser))
  }

  return { 
    posts, 
    user, 
    addPost, 
    toggleLike, 
    addComment, 
    updateUser,
    hydrated 
  }
}