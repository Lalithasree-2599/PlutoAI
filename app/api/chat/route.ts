import { NextRequest, NextResponse } from 'next/server'
import { processQuery } from '@/lib/orchestrator'

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()
    
    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    const result = await processQuery(query)
    
    return NextResponse.json(result)
  } catch (error) {
    console.error('API route error:', error)
    return NextResponse.json(
      { 
        output: 'I apologize, but I encountered an error processing your request.',
        reasoning: error instanceof Error ? error.message : 'Unknown error',
        agent: 'error'
      },
      { status: 500 }
    )
  }
}

