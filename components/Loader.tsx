'use client'

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <div className="relative w-20 h-20 mb-4">
        {/* Animated spinner */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            width="80"
            height="80"
          >
            <circle
              cx="50"
              cy="50"
              r="35"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              className="text-blue-500 opacity-20"
            />
            <path
              d="M50 15 A35 35 0 0 1 80 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              className="text-blue-600"
            />
          </svg>
        </div>
      </div>
      <p className="text-gray-700 dark:text-gray-300 text-lg font-semibold animate-pulse">
        🐕 Pluto is thinking...
      </p>
    </div>
  )
}

