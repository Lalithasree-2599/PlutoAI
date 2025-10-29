'use client'

import { useState, useRef } from 'react'

interface ChatPanelProps {
  query: string
  setQuery: (query: string) => void
  onSubmit: (e: React.FormEvent) => void
  disabled?: boolean
}

export default function ChatPanel({ query, setQuery, onSubmit, disabled }: ChatPanelProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fileType, setFileType] = useState<'image' | 'video' | 'audio' | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      
      // Determine file type
      if (file.type.startsWith('image/')) {
        setFileType('image')
      } else if (file.type.startsWith('video/')) {
        setFileType('video')
      } else if (file.type.startsWith('audio/')) {
        setFileType('audio')
      }
    }
  }

  const handleRemoveFile = () => {
    setUploadedFile(null)
    setFileType(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getFileIcon = () => {
    if (fileType === 'image') return '🖼️'
    if (fileType === 'video') return '🎥'
    if (fileType === 'audio') return '🎵'
    return '📎'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:shadow-xl">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">Chat with Pluto</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask me anything... I'll help you understand it!"
          className="w-full h-40 p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
          disabled={disabled}
        />
        
        {/* File Upload Section */}
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*,audio/*"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
            disabled={disabled}
          />
          <label
            htmlFor="file-upload"
            className="flex items-center justify-center gap-2 w-full py-2 px-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-gray-600 dark:text-gray-400">
              📎 Upload Image, Video, or Audio
            </span>
          </label>

          {uploadedFile && (
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{getFileIcon()}</span>
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {uploadedFile.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {(uploadedFile.size / 1024).toFixed(1)} KB • {fileType?.toUpperCase()}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="text-red-500 hover:text-red-700 dark:hover:text-red-400 text-sm font-medium"
              >
                ✕ Remove
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={disabled || (!query.trim() && !uploadedFile)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg disabled:shadow-none"
        >
          {disabled ? 'Thinking... 🐕' : 'Send to Pluto 🪐'}
        </button>
      </form>
    </div>
  )
}

