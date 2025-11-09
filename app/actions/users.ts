'use server'

import { prisma } from '@/lib/prisma'

export async function getOrCreateUser(email: string, name?: string) {
  try {
    let user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: name || email.split('@')[0],
        },
      })
    }

    return { success: true, user }
  } catch (error) {
    console.error('Error getting/creating user:', error)
    return { success: false, error: 'Failed to get or create user', user: null }
  }
}

export async function getUser(userId: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    return { success: true, user }
  } catch (error) {
    console.error('Error fetching user:', error)
    return { success: false, error: 'Failed to fetch user', user: null }
  }
}
