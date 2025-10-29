'use client'

import { useEffect, useState } from 'react'

interface OutputPanelProps {
  output: string
  reasoning?: string
  imageUrl?: string
  videoUrl?: string
}

export default function OutputPanel({ output, reasoning, imageUrl, videoUrl }: OutputPanelProps) {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    setDisplayedText('')
    let currentIndex = 0

    const timer = setInterval(() => {
      if (currentIndex < output.length) {
        setDisplayedText(output.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(timer)
      }
    }, 10)

    return () => clearInterval(timer)
  }, [output])

  // Function to highlight key points (bold text, bullet points, numbers, etc.)
  const highlightKeyPoints = (text: string) => {
    return text
      // Bold text in ** or **
      .replace(/\*\*(.*?)\*\*/g, '<strong className="font-bold text-blue-700 dark:text-blue-400">$1</strong>')
      // Highlights bullet points (•, -, *)
      .replace(/^[\s]*[•*-]\s+(.+)$/gm, '<span className="font-semibold text-green-700 dark:text-green-400">• $1</span>')
      // Highlights numbered points
      .replace(/^[\s]*\d+\.\s+(.+)$/gm, '<span className="font-semibold text-purple-700 dark:text-purple-400">$&</span>')
      // Split by newlines to preserve formatting
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-4 border border-gray-200 dark:border-gray-700 transition-all duration-200">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">Pluto&apos;s Response 🐕</h2>
      
      <div className="prose dark:prose-invert max-w-none">
        <div 
          className="whitespace-pre-wrap leading-relaxed animate-fade-in text-gray-700 dark:text-gray-300"
          dangerouslySetInnerHTML={{ __html: highlightKeyPoints(displayedText) }}
        >
        </div>
        
        {/* Display generated image */}
        {imageUrl && (
          <div className="mt-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <img 
              src={imageUrl} 
              alt="Generated image"
              className="w-full h-auto"
            />
          </div>
        )}
        
        {/* Display generated video */}
        {videoUrl && (
          <div className="mt-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <video 
              src={videoUrl} 
              controls
              className="w-full h-auto"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>

    </div>
  )
}

