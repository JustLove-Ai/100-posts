'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProgressCard } from '@/components/dashboard/progress-card'
import { PostCard } from '@/components/dashboard/post-card'
import { PostEditor } from '@/components/dashboard/post-editor'
import { TitleGenerator } from '@/components/dashboard/title-generator'
import { AnalysisCard } from '@/components/dashboard/analysis-card'
import { getPosts, getPostStats, createPost, deletePost } from '@/app/actions/posts'
import { Post } from '@/lib/types'
import { Plus, Search } from 'lucide-react'

function DashboardContent() {
  const searchParams = useSearchParams()
  const userId = searchParams.get('userId')

  const [posts, setPosts] = useState<Post[]>([])
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([])
  const [stats, setStats] = useState({
    total: 0,
    ideas: 0,
    scripting: 0,
    scripted: 0,
    published: 0,
    remaining: 100,
    progress: 0,
  })
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (userId) {
      loadData()
    }
  }, [userId])

  useEffect(() => {
    filterPosts()
  }, [searchQuery, posts])

  const loadData = async () => {
    if (!userId) return

    setIsLoading(true)
    const [postsResult, statsResult] = await Promise.all([
      getPosts(userId),
      getPostStats(userId),
    ])

    if (postsResult.success) {
      setPosts(postsResult.posts)
    }

    if (statsResult.success) {
      setStats(statsResult.stats)
    }
    setIsLoading(false)
  }

  const filterPosts = () => {
    if (!searchQuery.trim()) {
      setFilteredPosts(posts)
      return
    }

    const query = searchQuery.toLowerCase()
    const filtered = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.script?.toLowerCase().includes(query)
    )
    setFilteredPosts(filtered)
  }

  const handleCreatePost = async () => {
    if (!userId) return

    const title = prompt('Enter post title:')
    if (!title) return

    const result = await createPost(userId, title)
    if (result.success) {
      await loadData()
    }
  }

  const handleEditPost = (post: Post) => {
    setSelectedPost(post)
    setIsEditorOpen(true)
  }

  const handleDeletePost = async (postId: string) => {
    const result = await deletePost(postId)
    if (result.success) {
      await loadData()
    }
  }

  const handleEditorClose = () => {
    setIsEditorOpen(false)
    setSelectedPost(null)
  }

  const handleEditorSave = async () => {
    await loadData()
  }

  const getPostsByStatus = (status: string) => {
    return filteredPosts.filter((post) => post.status === status)
  }

  if (!userId) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-md">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Welcome to 100 Posts</h1>
          <p className="text-muted-foreground">
            Please go back and enter your email to get started.
          </p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your 100 Posts Journey</h1>
          <p className="text-muted-foreground mt-1">
            Create, script, and publish your way to finding your unique voice
          </p>
        </div>
        <Button onClick={handleCreatePost}>
          <Plus className="h-4 w-4 mr-2" />
          New Post
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <ProgressCard stats={stats} />
        <TitleGenerator userId={userId} onPostCreated={loadData} />
      </div>

      <AnalysisCard userId={userId} />

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts..."
              className="pl-10"
            />
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">
              All ({filteredPosts.length})
            </TabsTrigger>
            <TabsTrigger value="idea">
              Ideas ({getPostsByStatus('IDEA').length})
            </TabsTrigger>
            <TabsTrigger value="scripting">
              Scripting ({getPostsByStatus('SCRIPTING').length})
            </TabsTrigger>
            <TabsTrigger value="scripted">
              Scripted ({getPostsByStatus('SCRIPTED').length})
            </TabsTrigger>
            <TabsTrigger value="published">
              Published ({getPostsByStatus('PUBLISHED').length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12 border rounded-lg">
                <p className="text-muted-foreground">
                  No posts yet. Create your first post to get started!
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onEdit={handleEditPost}
                    onDelete={handleDeletePost}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="idea" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {getPostsByStatus('IDEA').map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={handleDeletePost}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="scripting" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {getPostsByStatus('SCRIPTING').map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={handleDeletePost}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="scripted" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {getPostsByStatus('SCRIPTED').map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={handleDeletePost}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="published" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {getPostsByStatus('PUBLISHED').map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={handleDeletePost}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <PostEditor
        post={selectedPost}
        open={isEditorOpen}
        onClose={handleEditorClose}
        onSave={handleEditorSave}
      />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto py-8 px-4">
        <div className="text-center">Loading...</div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  )
}
