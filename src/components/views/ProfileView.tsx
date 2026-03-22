"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Edit2, Save, MapPin, GraduationCap, Link as LinkIcon } from "lucide-react"
import { useCampusData } from "@/hooks/use-campus-data"

export function ProfileView() {
  const { user, updateUser } = useCampusData()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(user)

  const handleSave = () => {
    updateUser(formData)
    setIsEditing(false)
  }

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <Card className="border-none shadow-sm overflow-hidden mb-8">
        <div className="h-48 bg-gradient-to-r from-primary to-secondary relative">
          <Button 
            variant="outline" 
            size="sm" 
            className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white/30"
          >
            Change Cover
          </Button>
        </div>
        <CardContent className="relative pt-16 pb-8">
          <Avatar className="h-32 w-32 border-4 border-white absolute -top-16 left-8 shadow-lg">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
              <div className="flex flex-wrap gap-4 mt-2 text-muted-foreground">
                <span className="flex items-center gap-1.5 text-sm"><GraduationCap className="h-4 w-4" /> {user.major}</span>
                <span className="flex items-center gap-1.5 text-sm"><MapPin className="h-4 w-4" /> New Delhi, India</span>
                <span className="flex items-center gap-1.5 text-sm"><LinkIcon className="h-4 w-4" /> university.edu/profile</span>
              </div>
            </div>
            <Button 
              variant={isEditing ? "default" : "outline"} 
              className="gap-2"
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            >
              {isEditing ? <Save className="h-4 w-4" /> : <Edit2 className="h-4 w-4" />}
              {isEditing ? "Save Changes" : "Edit Profile"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Bio</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea 
                  value={formData.bio} 
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="min-h-[120px]"
                />
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {user.bio}
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Stats</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-muted/50 rounded-xl">
                <div className="text-xl font-bold text-primary">24</div>
                <div className="text-xs text-muted-foreground">Posts</div>
              </div>
              <div className="p-3 bg-muted/50 rounded-xl">
                <div className="text-xl font-bold text-primary">156</div>
                <div className="text-xs text-muted-foreground">Following</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input 
                    value={formData.name} 
                    disabled={!isEditing}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={user.email} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input 
                    value={formData.major} 
                    disabled={!isEditing}
                    onChange={(e) => setFormData({...formData, major: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Year of Study</Label>
                  <Input defaultValue="3rd Year" disabled={!isEditing} />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold font-headline">Recent Posts</h2>
            <Button variant="link">View All</Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-square bg-muted rounded-xl animate-pulse"></div>
             <div className="aspect-square bg-muted rounded-xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  )
}