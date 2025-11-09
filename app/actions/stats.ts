'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function updatePostStats(
  postId: string,
  statsData: {
    views?: number
    likes?: number
    comments?: number
    shares?: number
    saves?: number
    avgWatchTime?: number
    clickThroughRate?: number
    engagementRate?: number
    topCountries?: string[]
    topAgeRanges?: string[]
    malePercent?: number
    femalePercent?: number
  }
) {
  try {
    const existingStats = await prisma.stats.findUnique({
      where: { postId },
    })

    let stats
    if (existingStats) {
      stats = await prisma.stats.update({
        where: { postId },
        data: statsData,
      })
    } else {
      stats = await prisma.stats.create({
        data: {
          postId,
          ...statsData,
        },
      })
    }

    revalidatePath('/')
    return { success: true, stats }
  } catch (error) {
    console.error('Error updating stats:', error)
    return { success: false, error: 'Failed to update stats' }
  }
}

export async function getPostStats(postId: string) {
  try {
    const stats = await prisma.stats.findUnique({
      where: { postId },
    })

    return { success: true, stats }
  } catch (error) {
    console.error('Error fetching stats:', error)
    return { success: false, error: 'Failed to fetch stats', stats: null }
  }
}

export async function deletePostStats(postId: string) {
  try {
    await prisma.stats.delete({
      where: { postId },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Error deleting stats:', error)
    return { success: false, error: 'Failed to delete stats' }
  }
}
