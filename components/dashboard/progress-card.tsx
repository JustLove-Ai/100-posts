'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

interface ProgressCardProps {
  stats: {
    total: number
    ideas: number
    scripting: number
    scripted: number
    published: number
    remaining: number
    progress: number
  }
}

export function ProgressCard({ stats }: ProgressCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Journey to 100 Posts</CardTitle>
        <CardDescription>
          Track your progress towards publishing 100 pieces of content
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {stats.published} / 100 Published
            </span>
            <span className="text-sm text-muted-foreground">
              {stats.remaining} to go
            </span>
          </div>
          <Progress value={stats.progress} className="h-3" />
          <p className="text-xs text-muted-foreground">
            {stats.progress.toFixed(1)}% complete
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Posts</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Published</p>
            <p className="text-2xl font-bold text-green-600">{stats.published}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Scripted</p>
            <p className="text-2xl font-bold text-blue-600">{stats.scripted}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">In Progress</p>
            <p className="text-2xl font-bold text-yellow-600">
              {stats.scripting}
            </p>
          </div>
        </div>

        {stats.published >= 10 && stats.published < 100 && (
          <div className="pt-4 border-t">
            <Badge variant="secondary" className="w-full justify-center py-2">
              Keep going! You're finding your voice
            </Badge>
          </div>
        )}

        {stats.published >= 100 && (
          <div className="pt-4 border-t">
            <Badge className="w-full justify-center py-2 bg-green-600">
              Congratulations! You've completed your 100 posts journey!
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
