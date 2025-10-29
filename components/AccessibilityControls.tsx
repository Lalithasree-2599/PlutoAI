'use client'

import { useEffect, useState } from 'react'

interface AccessibilityControlsProps {
  fontSize: string
  setFontSize: (size: string) => void
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
}

export default function AccessibilityControls({
  fontSize,
  setFontSize,
  theme,
  setTheme,
}: AccessibilityControlsProps) {
  const [highContrast, setHighContrast] = useState(false)
  const [dyslexiaFont, setDyslexiaFont] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [lineSpacing, setLineSpacing] = useState('normal')
  const [wordSpacing, setWordSpacing] = useState('normal')

  useEffect(() => {
    // Apply font size
    document.documentElement.setAttribute('data-font-size', fontSize)
    
    // Apply theme
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.setAttribute('data-theme', 'light')
      document.documentElement.classList.remove('dark')
    }

    // Apply high contrast
    if (highContrast) {
      document.documentElement.setAttribute('data-high-contrast', 'true')
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.removeAttribute('data-high-contrast')
      document.documentElement.classList.remove('high-contrast')
    }

    // Apply dyslexia font
    if (dyslexiaFont) {
      document.documentElement.setAttribute('data-dyslexia-font', 'true')
      document.body.classList.add('dyslexia-font')
    } else {
      document.documentElement.removeAttribute('data-dyslexia-font')
      document.body.classList.remove('dyslexia-font')
    }

    // Apply reduced motion
    if (reduceMotion) {
      document.documentElement.setAttribute('data-reduce-motion', 'true')
      document.documentElement.classList.add('reduce-motion')
    } else {
      document.documentElement.removeAttribute('data-reduce-motion')
      document.documentElement.classList.remove('reduce-motion')
    }

    // Apply line spacing
    document.documentElement.setAttribute('data-line-spacing', lineSpacing)
    // Apply word spacing
    document.documentElement.setAttribute('data-word-spacing', wordSpacing)
  }, [fontSize, theme, highContrast, dyslexiaFont, reduceMotion, lineSpacing, wordSpacing])

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 mb-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
        ♿ Accessibility Settings
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Font Size */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            📏 Font Size
          </label>
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="small">Small (14px)</option>
            <option value="medium">Medium (16px)</option>
            <option value="large">Large (18px)</option>
            <option value="extra-large">Extra Large (22px)</option>
          </select>
        </div>

        {/* Theme */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            🎨 Theme
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="light">☀️ Light Mode</option>
            <option value="dark">🌙 Dark Mode</option>
          </select>
        </div>

        {/* High Contrast */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            🔲 High Contrast
          </label>
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-all ${
              highContrast
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {highContrast ? '✓ Enabled' : '✗ Disabled'}
          </button>
        </div>

        {/* Dyslexia Font */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            📖 Dyslexia-Friendly Font
          </label>
          <button
            onClick={() => setDyslexiaFont(!dyslexiaFont)}
            className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-all ${
              dyslexiaFont
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {dyslexiaFont ? '✓ Enabled' : '✗ Disabled'}
          </button>
        </div>

        {/* Reduce Motion */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            🎬 Reduce Motion
          </label>
          <button
            onClick={() => setReduceMotion(!reduceMotion)}
            className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-all ${
              reduceMotion
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {reduceMotion ? '✓ Enabled' : '✗ Disabled'}
          </button>
        </div>

        {/* Line Spacing */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            📐 Line Spacing
          </label>
          <select
            value={lineSpacing}
            onChange={(e) => setLineSpacing(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="tight">Tight</option>
            <option value="normal">Normal</option>
            <option value="loose">Loose</option>
            <option value="extra-loose">Extra Loose</option>
          </select>
        </div>

        {/* Word Spacing */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
            🔤 Word Spacing
          </label>
          <select
            value={wordSpacing}
            onChange={(e) => setWordSpacing(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="tight">Tight</option>
            <option value="normal">Normal</option>
            <option value="wide">Wide</option>
            <option value="extra-wide">Extra Wide</option>
          </select>
        </div>
      </div>
    </div>
  )
}

