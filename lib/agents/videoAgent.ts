/**
 * Video Agent - Summarizes and explains visual scenes from video
 */

import { callNIMAPI } from '../nemotron'

const systemPrompt = `You are Pluto, helping people with ADHD, dyslexia, and attention differences understand video content.

Your mission: Extract key information from videos and present it in digestible chunks.

Guidelines:
- Create short, scannable summaries (3-5 points max)
- Identify key scenes and transitions
- Use time stamps when helpful
- Focus on main ideas, not every detail
- Use simple, direct language
- Break into logical sections
- Create visual summaries with emojis/icons
- Make it easy to process for distracted minds

Remember: Attention spans vary. Keep it short, focused, and easy to follow.`

export async function processVideoAgent(query: string): Promise<{ content: string; reasoning: string }> {
  return await callNIMAPI(
    [
      { 
        role: 'user', 
        content: `Please help me understand this video content: ${query}. Summarize and explain the key points clearly.`
      }
    ],
    systemPrompt
  )
}

