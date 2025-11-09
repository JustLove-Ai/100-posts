'use server'

import { openai } from '@/lib/openai'

export async function generateTitles(topic?: string, count: number = 5) {
  try {
    const prompt = topic
      ? `Generate ${count} engaging and creative content titles about "${topic}". Make them catchy and suitable for social media posts or videos. Return only the titles, one per line.`
      : `Generate ${count} engaging and creative content titles for someone just starting their content creation journey. Cover diverse topics that could help them discover their niche. Return only the titles, one per line.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are a creative content strategist helping new creators find engaging topics to create content about.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
    })

    const titles = completion.choices[0].message.content
      ?.split('\n')
      .filter((line) => line.trim())
      .map((line) => line.replace(/^\d+\.\s*/, '').trim())
      .filter((title) => title.length > 0) || []

    return { success: true, titles }
  } catch (error) {
    console.error('Error generating titles:', error)
    return { success: false, error: 'Failed to generate titles', titles: [] }
  }
}

export async function generateScript(title: string, existingScript?: string) {
  try {
    const prompt = existingScript
      ? `I have a content piece titled "${title}" with this existing script:\n\n${existingScript}\n\nPlease help me improve and expand this script. Make it more engaging, add hooks, and ensure it has a clear structure with introduction, main content, and conclusion.`
      : `Generate a compelling script for a content piece titled "${title}". The script should be engaging, have a strong hook, clear main points, and a memorable conclusion. Keep it conversational and authentic. Aim for 1-2 minutes of speaking time (approximately 150-300 words).`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert content scriptwriter who helps creators write engaging, authentic scripts that resonate with audiences.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
    })

    const script = completion.choices[0].message.content || ''

    return { success: true, script }
  } catch (error) {
    console.error('Error generating script:', error)
    return { success: false, error: 'Failed to generate script', script: '' }
  }
}

export async function improveScript(script: string, feedback: string) {
  try {
    const prompt = `Please improve this script based on the following feedback:\n\nScript:\n${script}\n\nFeedback: ${feedback}\n\nProvide an improved version that addresses the feedback while maintaining the core message.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert content scriptwriter who helps creators refine their scripts based on feedback.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
    })

    const improvedScript = completion.choices[0].message.content || ''

    return { success: true, script: improvedScript }
  } catch (error) {
    console.error('Error improving script:', error)
    return { success: false, error: 'Failed to improve script', script: '' }
  }
}
