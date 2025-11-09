export type PostStatus = 'IDEA' | 'SCRIPTING' | 'SCRIPTED' | 'PUBLISHED'

export type Post = {
  id: string
  title: string
  script: string | null
  status: PostStatus
  platform: string | null
  publishedUrl: string | null
  createdAt: Date
  updatedAt: Date
  publishedAt: Date | null
  userId: string
}

export type User = {
  id: string
  email: string
  name: string | null
  createdAt: Date
  updatedAt: Date
}

export type Analysis = {
  id: string
  userId: string
  topics: string[]
  themes: string[]
  niche: string | null
  writingStyle: string | null
  strengths: string[]
  suggestions: string[]
  analyzedPostCount: number
  createdAt: Date
  updatedAt: Date
}

export type Stats = {
  id: string
  postId: string
  views: number
  likes: number
  comments: number
  shares: number
  saves: number
  avgWatchTime: number | null
  clickThroughRate: number | null
  engagementRate: number | null
  topCountries: string[]
  topAgeRanges: string[]
  malePercent: number | null
  femalePercent: number | null
  createdAt: Date
  updatedAt: Date
}
