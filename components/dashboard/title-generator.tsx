'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { generateTitles } from '@/app/actions/ai'
import { createPost } from '@/app/actions/posts'
import { Sparkles, Loader2, Plus } from 'lucide-react'

interface TitleGeneratorProps {
  userId: string
  onPostCreated: () => void
}

export function TitleGenerator({ userId, onPostCreated }: TitleGeneratorProps) {
  const [topic, setTopic] = useState('')
  const [titles, setTitles] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [creatingPostId, setCreatingPostId] = useState<string | null>(null)

  const handleGenerate = async () => {
    setIsGenerating(true)
    const result = await generateTitles(topic || undefined, 5)
    setIsGenerating(false)

    if (result.success) {
      setTitles(result.titles)
    } else {
      alert('Failed to generate titles')
    }
  }

  const handleCreatePost = async (title: string) => {
    setCreatingPostId(title)
    const result = await createPost(userId, title)
    setCreatingPostId(null)

    if (result.success) {
      onPostCreated()
      // Remove the created title from the list
      setTitles(titles.filter((t) => t !== title))
    } else {
      alert('Failed to create post')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Title Generator</CardTitle>
        <CardDescription>
          Get AI-powered title suggestions to kickstart your content creation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="topic">Topic (optional)</Label>
          <Input
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., productivity, cooking, travel..."
          />
        </div>

        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Title Ideas
            </>
          )}
        </Button>

        {titles.length > 0 && (
          <div className="space-y-2 pt-4 border-t">
            <p className="text-sm font-medium">Suggested Titles:</p>
            <div className="space-y-2">
              {titles.map((title, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 rounded-md border bg-muted/50"
                >
                  <p className="text-sm flex-1">{title}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCreatePost(title)}
                    disabled={creatingPostId === title}
                  >
                    {creatingPostId === title ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
