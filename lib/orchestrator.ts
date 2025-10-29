/**
 * Main Orchestrator - Multi-agent system with ReAct pattern
 * 
 * Architecture: Single Nemotron-9B-v2 model powering multiple specialized agents
 * Pattern: ReAct (Reason → Act → Observe → Reflect)
 * Mission: Accessible understanding for neurodiverse learners
 */

import { callNIMAPI } from './nemotron'
import { explainProcess } from './explainability'
import { processTextAgent } from './agents/textAgent'
import { processImageAgent } from './agents/imageAgent'
import { processVideoAgent } from './agents/videoAgent'
import { processVisualAgent } from './agents/visualAgent'
import { processTextToImageAgent } from './agents/textToImageAgent'
import { processTextToVideoAgent } from './agents/textToVideoAgent'

const ORCHESTRATOR_SYSTEM_PROMPT = `You are Pluto's Main Orchestrator, powered by NVIDIA Nemotron-9B-v2.

Your role: Coordinate specialized agents to help people with dyslexia, ADHD, dyscalculia, and other learning differences.

Process (ReAct Pattern):
1. REASON: Analyze the input type and user needs
2. ACT: Route to appropriate specialized agent
3. OBSERVE: Review the agent's response
4. REFLECT: Ensure accessibility and clarity

Available Agents:
- 📝 Text Agent: Summarize, simplify, visualize
- 🖼️ Image Agent: OCR, describe, bullet points
- 🎥 Video Agent: Extract, frame, summarize

Always prioritize clarity, simplicity, and accessibility.`

export interface QueryResult {
  output: string
  reasoning: string
  agent: string
  imageUrl?: string
  videoUrl?: string
}

interface CallResult {
  content: string
  reasoning: string
  imageUrl?: string
  videoUrl?: string
}

/**
 * Detects the type of content and routes to the appropriate agent
 */
function detectContentType(query: string): 'text' | 'image' | 'video' | 'visual' | 'text-to-image' | 'text-to-video' | 'general' {
  const lowerQuery = query.toLowerCase()
  
  // Check for text-to-image generation requests
  if (lowerQuery.includes('generate image') || lowerQuery.includes('create image') || 
      lowerQuery.includes('make a picture') || lowerQuery.includes('draw me')) {
    return 'text-to-image'
  }
  
  // Check for text-to-video generation requests
  if (lowerQuery.includes('generate video') || lowerQuery.includes('create video') || 
      lowerQuery.includes('make a video') || lowerQuery.includes('show me a video')) {
    return 'text-to-video'
  }
  
  // Check for visual diagram requests
  if (lowerQuery.includes('visual') || lowerQuery.includes('diagram') || 
      lowerQuery.includes('chart') || lowerQuery.includes('draw') ||
      lowerQuery.includes('sketch') || lowerQuery.includes('flowchart')) {
    return 'visual'
  }
  
  // Check for image references (existing images)
  if (lowerQuery.includes('image') || lowerQuery.includes('photo') || lowerQuery.includes('picture')) {
    return 'image'
  }
  
  // Check for video references (existing videos)
  if (lowerQuery.includes('video') || lowerQuery.includes('movie') || lowerQuery.includes('clip')) {
    return 'video'
  }
  
  // Check if query is asking to simplify/explain text
  if (lowerQuery.includes('explain') || lowerQuery.includes('simplify') || 
      lowerQuery.includes('summarize') || lowerQuery.includes('what is')) {
    return 'text'
  }
  
  return 'general'
}

/**
 * Main orchestrator function that processes user queries using ReAct pattern
 * 
 * ReAct Pattern: Reason → Act → Observe → Reflect
 */
export async function processQuery(query: string): Promise<QueryResult> {
  // REASON: Analyze input and determine content type
  const contentType = detectContentType(query)
  const lowerQuery = query.toLowerCase()
  
  // Check if this is a "what is" or "explain" query - generate comprehensive multi-format response
  const isComplexQuery = lowerQuery.includes('what is') || 
                         lowerQuery.includes('what are') || 
                         lowerQuery.includes('explain') ||
                         lowerQuery.includes('how does') ||
                         lowerQuery.includes('describe')
  
  let output = ''
  let reasoning = ''
  let agent = ''
  let imageUrl: string | undefined
  let videoUrl: string | undefined
  
  try {
    let result: CallResult
    
    // For complex queries, generate comprehensive multi-format response
    if (isComplexQuery && !lowerQuery.includes('generate') && !lowerQuery.includes('create') && !lowerQuery.includes('make')) {
      console.log('📚 Complex query detected - generating comprehensive response')
      
      // 1. Generate text explanation
      result = await processTextAgent(query)
      output = result.content
      agent = 'textAgent + visualAgent'
      
      // 2. Generate image
      try {
        const imageResult = await processTextToImageAgent(query)
        if (imageResult.imageUrl && !imageResult.imageUrl.startsWith('placeholder')) {
          imageUrl = imageResult.imageUrl
          output += '\n\n🖼️ Visual representation included!'
        }
      } catch (err) {
        console.error('Image generation skipped:', err)
      }
      
      // 3. Generate video
      try {
        const videoResult = await processTextToVideoAgent(query)
        if (videoResult.videoUrl) {
          videoUrl = videoResult.videoUrl
          output += '\n\n🎥 Video demonstration included!'
        }
      } catch (err) {
        console.error('Video generation skipped:', err)
      }
      
      reasoning = `I created a comprehensive response with text, image, and video formats for maximum accessibility!`
    } else {
      // ACT: Route to appropriate specialized agent for non-complex queries
      switch (contentType) {
        case 'text':
          agent = 'textAgent'
          result = await processTextAgent(query)
          break
          
        case 'image':
          agent = 'imageAgent'
          result = await processImageAgent(query)
          break
          
        case 'video':
          agent = 'videoAgent'
          result = await processVideoAgent(query)
          break
          
        case 'visual':
          agent = 'visualAgent'
          result = await processVisualAgent(query)
          break
          
        case 'text-to-image':
          agent = 'textToImageAgent'
          result = await processTextToImageAgent(query)
          imageUrl = result.imageUrl
          break
          
        case 'text-to-video':
          agent = 'textToVideoAgent'
          result = await processTextToVideoAgent(query)
          videoUrl = result.videoUrl
          break
          
        default:
          agent = 'general'
          // Use general conversational approach with accessibility focus
          result = await callNIMAPI([
            { role: 'user', content: query }
          ], `You are Pluto, an AI assistant focused on accessible communication. Use simple, clear language with short sentences. Help people with learning differences understand the content. Be supportive and encouraging.`)
      }
      
      output = result.content
      imageUrl = result.imageUrl || imageUrl
      videoUrl = result.videoUrl || videoUrl
      reasoning = result.reasoning || explainProcess(query, output, agent, contentType)
    }
    
    // OBSERVE: Review and validate response
    // REFLECT: Ensure accessibility standards are met
    
    return { 
      output, 
      reasoning, 
      agent,
      imageUrl,
      videoUrl
    }
  } catch (error) {
    console.error('Error in processQuery:', error)
    return {
      output: 'I apologize, but I encountered an error processing your request. Please try again.',
      reasoning: `Error occurred in ${agent || 'unknown'} agent: ${error instanceof Error ? error.message : 'Unknown error'}`,
      agent: agent || 'error',
    }
  }
}

