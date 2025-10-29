'use client'

import { useState } from 'react'
import ChatPanel from '@/components/ChatPanel'
import OutputPanel from '@/components/OutputPanel'
import AccessibilityControls from '@/components/AccessibilityControls'
import Loader from '@/components/Loader'

export default function Home() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [reasoning, setReasoning] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [fontSize, setFontSize] = useState('medium')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim() || loading) return

    setLoading(true)
    setResponse('')
    setReasoning('')
    setImageUrl('')
    setVideoUrl('')

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      })

      if (!res.ok) {
        throw new Error('API request failed')
      }

      const result = await res.json()
      setResponse(result.output)
      setReasoning(result.reasoning)
      if (result.imageUrl) setImageUrl(result.imageUrl)
      if (result.videoUrl) setVideoUrl(result.videoUrl)
    } catch (error) {
      console.error('Error processing query:', error)
      setResponse('Sorry, I encountered an error processing your request.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`flex min-h-screen flex-col items-center p-6 md:p-8 transition-colors duration-200 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto max-w-7xl w-full">
        <header className="mb-6 text-center">
          <div className="flex flex-col items-center justify-center mb-4">
            <div className="mb-2">
              <img 
                src="/logo.jpeg" 
                alt="Pluto" 
                className="h-28 w-28 md:h-32 md:w-32 object-contain drop-shadow-lg"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              PLUTO
            </h1>
            <p className="text-green-500 dark:text-green-400 font-semibold text-lg md:text-xl">
              See the steps. Skip the stress.
            </p>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm md:text-base">
            Your AI companion for understanding complex content
          </p>
        </header>

        <AccessibilityControls
          fontSize={fontSize}
          setFontSize={setFontSize}
          theme={theme}
          setTheme={setTheme}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <ChatPanel
              query={query}
              setQuery={setQuery}
              onSubmit={handleSubmit}
              disabled={loading}
            />
          </div>

          <div className="space-y-4">
            {loading && <Loader />}
            {response && (
              <OutputPanel
                output={response}
                reasoning={reasoning}
                imageUrl={imageUrl}
                videoUrl={videoUrl}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

