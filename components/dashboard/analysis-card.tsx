'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { analyzeContent, getAnalysis } from '@/app/actions/analysis'
import { Analysis } from '@/lib/types'
import { Sparkles, Loader2, TrendingUp } from 'lucide-react'

interface AnalysisCardProps {
  userId: string
}

export function AnalysisCard({ userId }: AnalysisCardProps) {
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadAnalysis()
  }, [userId])

  const loadAnalysis = async () => {
    setIsLoading(true)
    const result = await getAnalysis(userId)
    setIsLoading(false)
    if (result.success && result.analysis) {
      setAnalysis(result.analysis)
    }
  }

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    const result = await analyzeContent(userId)
    setIsAnalyzing(false)

    if (result.success && result.analysis) {
      setAnalysis(result.analysis)
    } else {
      alert(result.error || 'Failed to analyze content')
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-8 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Content Analysis
        </CardTitle>
        <CardDescription>
          AI-powered insights into your content niche and style
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!analysis ? (
          <div className="text-center py-8 space-y-4">
            <p className="text-sm text-muted-foreground">
              Start creating posts with scripts to unlock AI-powered insights about
              your content niche and style.
            </p>
            <Button onClick={handleAnalyze} disabled={isAnalyzing}>
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Analyze My Content
                </>
              )}
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {analysis.niche && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Your Niche</p>
                  <p className="text-lg font-semibold text-primary">
                    {analysis.niche}
                  </p>
                </div>
              )}

              {analysis.topics.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Main Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.topics.map((topic, idx) => (
                      <Badge key={idx} variant="secondary">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {analysis.themes.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Recurring Themes</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.themes.map((theme, idx) => (
                      <Badge key={idx} variant="outline">
                        {theme}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {analysis.writingStyle && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Writing Style</p>
                  <p className="text-sm text-muted-foreground">
                    {analysis.writingStyle}
                  </p>
                </div>
              )}

              {analysis.strengths.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-green-600">Strengths</p>
                  <ul className="list-disc list-inside space-y-1">
                    {analysis.strengths.map((strength, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.suggestions.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-blue-600">
                    Suggestions for Growth
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    {analysis.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t">
                <p className="text-xs text-muted-foreground">
                  Based on {analysis.analyzedPostCount} post
                  {analysis.analyzedPostCount !== 1 ? 's' : ''} • Last updated:{' '}
                  {new Date(analysis.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              variant="outline"
              className="w-full"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Re-analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Re-analyze Content
                </>
              )}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}
