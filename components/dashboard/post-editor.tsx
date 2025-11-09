'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Post, PostStatus } from '@/lib/types'
import { updatePost } from '@/app/actions/posts'
import { generateScript } from '@/app/actions/ai'
import { Sparkles, Loader2 } from 'lucide-react'

interface PostEditorProps {
  post: Post | null
  open: boolean
  onClose: () => void
  onSave: () => void
}

export function PostEditor({ post, open, onClose, onSave }: PostEditorProps) {
  const [title, setTitle] = useState('')
  const [script, setScript] = useState('')
  const [status, setStatus] = useState<PostStatus>('IDEA')
  const [platform, setPlatform] = useState('')
  const [publishedUrl, setPublishedUrl] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    if (post) {
      setTitle(post.title)
      setScript(post.script || '')
      setStatus(post.status)
      setPlatform(post.platform || '')
      setPublishedUrl(post.publishedUrl || '')
    } else {
      setTitle('')
      setScript('')
      setStatus('IDEA')
      setPlatform('')
      setPublishedUrl('')
    }
  }, [post])

  const handleSave = async () => {
    if (!post) return

    setIsSaving(true)
    const result = await updatePost(post.id, {
      title,
      script: script || undefined,
      status,
      platform: platform || undefined,
      publishedUrl: publishedUrl || undefined,
    })

    setIsSaving(false)
    if (result.success) {
      onSave()
      onClose()
    } else {
      alert('Failed to save post')
    }
  }

  const handleGenerateScript = async () => {
    if (!title) {
      alert('Please enter a title first')
      return
    }

    setIsGenerating(true)
    const result = await generateScript(title, script || undefined)
    setIsGenerating(false)

    if (result.success) {
      setScript(result.script)
      if (status === 'IDEA') {
        setStatus('SCRIPTING')
      }
    } else {
      alert('Failed to generate script')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Post</DialogTitle>
          <DialogDescription>
            Update your post details, write your script, or use AI to help you.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a compelling title..."
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="script">Script</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleGenerateScript}
                disabled={isGenerating || !title}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Script
                  </>
                )}
              </Button>
            </div>
            <Textarea
              id="script"
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Write your script here or use AI to generate one..."
              className="min-h-[300px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as PostStatus)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IDEA">Idea</SelectItem>
                  <SelectItem value="SCRIPTING">Scripting</SelectItem>
                  <SelectItem value="SCRIPTED">Scripted</SelectItem>
                  <SelectItem value="PUBLISHED">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform">Platform</Label>
              <Input
                id="platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                placeholder="e.g., YouTube, TikTok, Twitter"
              />
            </div>
          </div>

          {status === 'PUBLISHED' && (
            <div className="space-y-2">
              <Label htmlFor="publishedUrl">Published URL</Label>
              <Input
                id="publishedUrl"
                value={publishedUrl}
                onChange={(e) => setPublishedUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving || !title}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
