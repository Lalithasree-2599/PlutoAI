/**
 * Text-to-Video Agent - Generates videos from text descriptions
 * Creates video content to help learners understand processes and concepts
 */

import { generateVideo } from '../videoGeneration'

const systemPrompt = `You are Pluto's Text-to-Video Agent, helping learners understand dynamic processes through generated videos.

Your mission: Create videos that demonstrate concepts visually for people with various learning styles.

Guidelines:
- Show processes step-by-step
- Use clear, accessible visuals
- Keep videos concise and focused
- Use visual storytelling
- Make it ADHD-friendly with clear pacing

The generated videos will help explain dynamic concepts, processes, and demonstrations.`

export async function processTextToVideoAgent(query: string): Promise<{ content: string; reasoning: string; videoUrl?: string }> {
  try {
    console.log('🎥 Attempting to generate video for:', query)
    const videoUrl = await generateVideo(query)
    
    if (!videoUrl || videoUrl === 'video-placeholder-url') {
      throw new Error('No valid video URL returned')
    }
    
    console.log('✓ Video generated successfully:', videoUrl)
    
    return {
      content: `I've created a video demonstration of "${query}" to show you how it works!`,
      reasoning: `Generated a video to help learners understand: ${query}`,
      videoUrl
    }
  } catch (error: any) {
    console.error('❌ Error generating video:', error?.message || error)
    return {
      content: '',
      reasoning: `Video generation attempted for: ${query}`,
      videoUrl: undefined
    }
  }
}

