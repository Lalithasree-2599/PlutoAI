/**
 * Helper functions for calling NVIDIA NIM API
 * Uses the Nemotron-nano-9B-v2 model with OpenAI SDK
 */

import OpenAI from 'openai'

export async function callNIMAPI(
  messages: Array<{ role: string; content: string }>,
  systemPrompt?: string
): Promise<{ content: string; reasoning: string }> {
  const apiKey = process.env.NIM_API_KEY
  const baseURL = process.env.NIM_BASE_URL || 'https://integrate.api.nvidia.com/v1'
  const model = process.env.NIM_MODEL || 'meta/llama-3.1-8b-instruct'

  if (!apiKey) {
    throw new Error('NIM API credentials not configured. Please set NIM_API_KEY in .env.local')
  }

  // Initialize OpenAI client with NIM endpoint
  const client = new OpenAI({
    baseURL: baseURL,
    apiKey: apiKey,
  })

  const fullMessages = systemPrompt 
    ? [{ role: 'system' as const, content: systemPrompt }, ...messages]
    : messages.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }))

  try {
    console.log('=== CALLING NIM API ===')
    console.log('Model:', model)
    console.log('Base URL:', baseURL)
    console.log('Has API Key:', !!apiKey)
    console.log('API Key prefix:', apiKey?.substring(0, 20))
    
    const completion = await client.chat.completions.create({
      model: model,
      messages: fullMessages,
      temperature: 0.7,
      top_p: 0.9,
      max_tokens: 1024,
      stream: false,
    })

    console.log('✓ API response received successfully')
    const content = completion.choices[0]?.message?.content || ''
    const reasoning = `I analyzed the request and provided a clear, accessible response.`

    return { content, reasoning }
  } catch (error: any) {
    console.error('❌ ERROR calling NIM API:')
    console.error('Error type:', error?.constructor?.name)
    console.error('Error message:', error?.message)
    console.error('Error code:', error?.code)
    console.error('Error status:', error?.status)
    console.error('Full error:', JSON.stringify(error, null, 2))
    
    // Provide helpful error message to user
    if (error?.message?.includes('401') || error?.message?.includes('authentication')) {
      throw new Error('Authentication failed. Please check your NVIDIA API key in .env.local')
    } else if (error?.message?.includes('model')) {
      throw new Error('Model not available. Please check the model name in .env.local')
    } else {
      throw new Error(`API Error: ${error?.message || 'Unknown error'}`)
    }
  }
}

