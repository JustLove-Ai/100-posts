'use server'

import { prisma } from '@/lib/prisma'
import { openai } from '@/lib/openai'

export async function analyzeContent(userId: string) {
  try {
    // Get all posts with scripts for this user
    const posts = await prisma.post.findMany({
      where: {
        userId,
        script: { not: null },
      },
      select: {
        title: true,
        script: true,
        status: true,
      },
    })

    if (posts.length === 0) {
      return {
        success: false,
        error: 'No posts with scripts found to analyze',
        analysis: null,
      }
    }

    // Prepare content for analysis
    const contentSummary = posts
      .map((post: { title: string; script: string | null }, idx: number) =>
        `Post ${idx + 1}:\nTitle: ${post.title}\nScript: ${post.script}`
      )
      .join('\n\n---\n\n')

    const prompt = `Analyze the following ${posts.length} content pieces to identify patterns, themes, and the creator's potential niche. Provide insights in the following JSON format:

{
  "topics": ["topic1", "topic2", "topic3"],
  "themes": ["theme1", "theme2"],
  "niche": "A concise description of the identified niche",
  "writingStyle": "Description of the writing style",
  "strengths": ["strength1", "strength2"],
  "suggestions": ["suggestion1", "suggestion2"]
}

Content to analyze:

${contentSummary}

Provide only the JSON response, no additional text.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert content analyst who helps creators understand their unique voice, identify their niche, and improve their content strategy. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.5,
      response_format: { type: 'json_object' },
    })

    const analysisResult = JSON.parse(
      completion.choices[0].message.content || '{}'
    )

    // Save or update analysis
    const existingAnalysis = await prisma.analysis.findFirst({
      where: { userId },
    })

    let analysis
    if (existingAnalysis) {
      analysis = await prisma.analysis.update({
        where: { id: existingAnalysis.id },
        data: {
          topics: analysisResult.topics || [],
          themes: analysisResult.themes || [],
          niche: analysisResult.niche || null,
          writingStyle: analysisResult.writingStyle || null,
          strengths: analysisResult.strengths || [],
          suggestions: analysisResult.suggestions || [],
          analyzedPostCount: posts.length,
        },
      })
    } else {
      analysis = await prisma.analysis.create({
        data: {
          userId,
          topics: analysisResult.topics || [],
          themes: analysisResult.themes || [],
          niche: analysisResult.niche || null,
          writingStyle: analysisResult.writingStyle || null,
          strengths: analysisResult.strengths || [],
          suggestions: analysisResult.suggestions || [],
          analyzedPostCount: posts.length,
        },
      })
    }

    return { success: true, analysis }
  } catch (error) {
    console.error('Error analyzing content:', error)
    return {
      success: false,
      error: 'Failed to analyze content',
      analysis: null,
    }
  }
}

export async function getAnalysis(userId: string) {
  try {
    const analysis = await prisma.analysis.findFirst({
      where: { userId },
    })

    return { success: true, analysis }
  } catch (error) {
    console.error('Error fetching analysis:', error)
    return { success: false, error: 'Failed to fetch analysis', analysis: null }
  }
}
