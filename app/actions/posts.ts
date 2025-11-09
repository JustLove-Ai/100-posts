'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

type PostStatus = 'IDEA' | 'SCRIPTING' | 'SCRIPTED' | 'PUBLISHED'

export async function createPost(userId: string, title: string) {
  try {
    const post = await prisma.post.create({
      data: {
        title,
        userId,
        status: 'IDEA',
      },
    })
    revalidatePath('/')
    return { success: true, post }
  } catch (error) {
    console.error('Error creating post:', error)
    return { success: false, error: 'Failed to create post' }
  }
}

export async function updatePost(
  postId: string,
  data: {
    title?: string
    script?: string
    status?: PostStatus
    platform?: string
    publishedUrl?: string
  }
) {
  try {
    const updateData: any = { ...data }

    // If status is being changed to PUBLISHED, set publishedAt
    if (data.status === 'PUBLISHED' && !updateData.publishedAt) {
      updateData.publishedAt = new Date()
    }

    const post = await prisma.post.update({
      where: { id: postId },
      data: updateData,
    })
    revalidatePath('/')
    return { success: true, post }
  } catch (error) {
    console.error('Error updating post:', error)
    return { success: false, error: 'Failed to update post' }
  }
}

export async function deletePost(postId: string) {
  try {
    await prisma.post.delete({
      where: { id: postId },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Error deleting post:', error)
    return { success: false, error: 'Failed to delete post' }
  }
}

export async function getPosts(userId: string) {
  try {
    const posts = await prisma.post.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        stats: true,
      },
    })
    return { success: true, posts }
  } catch (error) {
    console.error('Error fetching posts:', error)
    return { success: false, error: 'Failed to fetch posts', posts: [] }
  }
}

export async function getPost(postId: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        stats: true,
      },
    })
    return { success: true, post }
  } catch (error) {
    console.error('Error fetching post:', error)
    return { success: false, error: 'Failed to fetch post', post: null }
  }
}

export async function getPostStats(userId: string) {
  try {
    const [total, ideas, scripting, scripted, published] = await Promise.all([
      prisma.post.count({ where: { userId } }),
      prisma.post.count({ where: { userId, status: 'IDEA' } }),
      prisma.post.count({ where: { userId, status: 'SCRIPTING' } }),
      prisma.post.count({ where: { userId, status: 'SCRIPTED' } }),
      prisma.post.count({ where: { userId, status: 'PUBLISHED' } }),
    ])

    return {
      success: true,
      stats: {
        total,
        ideas,
        scripting,
        scripted,
        published,
        remaining: 100 - published,
        progress: (published / 100) * 100,
      },
    }
  } catch (error) {
    console.error('Error fetching post stats:', error)
    return {
      success: false,
      error: 'Failed to fetch stats',
      stats: {
        total: 0,
        ideas: 0,
        scripting: 0,
        scripted: 0,
        published: 0,
        remaining: 100,
        progress: 0,
      },
    }
  }
}
