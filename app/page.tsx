'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getOrCreateUser } from './actions/users'
import { Rocket, Target, TrendingUp, Sparkles } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) {
      alert('Please enter your email')
      return
    }

    setIsLoading(true)
    const result = await getOrCreateUser(email, name || undefined)
    setIsLoading(false)

    if (result.success && result.user) {
      router.push(`/dashboard?userId=${result.user.id}`)
    } else {
      alert('Failed to sign in. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold tracking-tight">
              Find Your Voice in 100 Posts
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Research shows that publishing 100 pieces of content helps you discover
              your unique style and niche. Let AI help you get there faster.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Sparkles className="h-8 w-8 mb-2 text-primary" />
                <CardTitle>AI-Powered</CardTitle>
                <CardDescription>
                  Generate titles and scripts with AI assistance
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Target className="h-8 w-8 mb-2 text-primary" />
                <CardTitle>Track Progress</CardTitle>
                <CardDescription>
                  Monitor your journey from idea to published post
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 mb-2 text-primary" />
                <CardTitle>Find Your Niche</CardTitle>
                <CardDescription>
                  AI analyzes your content to identify your unique voice
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Sign In Form */}
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>
                Enter your email to begin your 100 posts journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Name (optional)</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    'Loading...'
                  ) : (
                    <>
                      <Rocket className="h-4 w-4 mr-2" />
                      Start Your Journey
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Info Section */}
          <div className="text-center space-y-4 pt-8">
            <h2 className="text-2xl font-bold">Why 100 Posts?</h2>
            <div className="max-w-2xl mx-auto text-muted-foreground space-y-4">
              <p>
                The "100 posts" approach is a proven method for content creators to
                find their unique voice and identify what resonates with their
                audience.
              </p>
              <p>
                By consistently creating and publishing content, you'll discover:
              </p>
              <ul className="text-left list-disc list-inside space-y-2 inline-block">
                <li>What topics you're passionate about</li>
                <li>Your unique writing and presentation style</li>
                <li>What content resonates with your audience</li>
                <li>Patterns in engagement and feedback</li>
              </ul>
              <p className="pt-4">
                This app helps you track your progress, stay motivated, and leverage
                AI to make the journey smoother.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
