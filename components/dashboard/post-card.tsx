'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Post } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'
import { Pencil, Trash2, ExternalLink } from 'lucide-react'

interface PostCardProps {
  post: Post
  onEdit: (post: Post) => void
  onDelete: (postId: string) => void
}

const statusColors = {
  IDEA: 'bg-gray-500',
  SCRIPTING: 'bg-yellow-500',
  SCRIPTED: 'bg-blue-500',
  PUBLISHED: 'bg-green-500',
}

const statusLabels = {
  IDEA: 'Idea',
  SCRIPTING: 'Scripting',
  SCRIPTED: 'Scripted',
  PUBLISHED: 'Published',
}

export function PostCard({ post, onEdit, onDelete }: PostCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this post?')) {
      setIsDeleting(true)
      await onDelete(post.id)
      setIsDeleting(false)
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
            <CardDescription className="mt-1">
              Created {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </CardDescription>
          </div>
          <Badge className={statusColors[post.status]}>
            {statusLabels[post.status]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {post.script && (
            <p className="text-sm text-muted-foreground line-clamp-3">
              {post.script}
            </p>
          )}

          {post.platform && (
            <div className="text-sm">
              <span className="text-muted-foreground">Platform:</span>{' '}
              <span className="font-medium">{post.platform}</span>
            </div>
          )}

          {post.publishedUrl && (
            <a
              href={post.publishedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              View Post <ExternalLink className="h-3 w-3" />
            </a>
          )}

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(post)}
              className="flex-1"
            >
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
