/**
 * Text-to-Image Agent - Generates images from text descriptions
 * Creates visual content to help visual learners understand concepts
 */

import { generateImage } from '../imageGeneration'

const systemPrompt = `You are Pluto's Text-to-Image Agent, helping visual learners understand concepts through generated images.

Your mission: Create images that make complex ideas accessible for people with learning differences.

Guidelines:
- Focus on clarity and simplicity
- Use visual metaphors when helpful
- Break down complex concepts into visual elements
- Make it accessible and easy to understand
- Consider dyslexia and ADHD-friendly visuals

The generated images will be used to support text explanations and help visual learners grasp concepts more easily.`

export async function processTextToImageAgent(query: string): Promise<{ content: string; reasoning: string; imageUrl?: string }> {
  try {
    console.log('🖼️ Attempting to generate image for:', query)
    const imageUrl = await generateImage(query)
    
    if (!imageUrl) {
      throw new Error('No image URL returned')
    }
    
    console.log('✓ Image generated successfully:', imageUrl)
    
    return {
      content: `I've created a visual representation of "${query}" to help you understand it better!`,
      reasoning: `Generated an image to help visual learners understand: ${query}`,
      imageUrl
    }
  } catch (error: any) {
    console.error('❌ Error generating image:', error?.message || error)
    return {
      content: '',
      reasoning: `Image generation attempted for: ${query}`,
      imageUrl: undefined
    }
  }
}

