/**
 * Image Generation - Creates images from text descriptions
 * Uses NVIDIA's image generation models via chat completions
 */

import OpenAI from 'openai'

export async function generateImage(prompt: string): Promise<string> {
  const apiKey = process.env.NIM_IMAGE_API_KEY || process.env.NIM_API_KEY
  const baseURL = process.env.NIM_BASE_URL || 'https://integrate.api.nvidia.com/v1'
  const model = process.env.NIM_IMAGE_MODEL || 'stabilityai/sdxl-turbo'

  if (!apiKey) {
    throw new Error('NIM Image API credentials not configured')
  }

  const client = new OpenAI({
    baseURL: baseURL,
    apiKey: apiKey,
  })

  try {
    console.log('=== GENERATING IMAGE ===')
    console.log('Prompt:', prompt)
    console.log('Model:', model)
    console.log('API Key:', apiKey.substring(0, 20) + '...')
    console.log('Base URL:', baseURL)
    
    // Try using chat completions API with image generation capability
    const response = await client.chat.completions.create({
      model: model,
      messages: [
        {
          role: 'user',
          content: `Generate an image of: ${prompt}. Return only the image URL or data.`
        }
      ],
      max_tokens: 300,
    })

    console.log('✓ Image API response received')
    console.log('Response:', JSON.stringify(response, null, 2))
    
    const content = response.choices[0]?.message?.content || ''
    
    if (!content) {
      throw new Error('No content in response')
    }
    
    // Try to extract URL from response
    const urlMatch = content.match(/https?:\/\/[^\s]+/);
    if (urlMatch) {
      return urlMatch[0]
    }
    
    // If no URL, return placeholder for now
    console.log('No image URL found, returning placeholder')
    return 'placeholder-image-' + Date.now()
  } catch (error: any) {
    console.error('❌ ERROR generating image:')
    console.error('Error details:', error?.message)
    console.error('Error status:', error?.status)
    console.error('Error code:', error?.code)
    throw new Error(`Image generation failed: ${error?.message || 'Unknown error'}`)
  }
}

