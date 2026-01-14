'use client'

import React from 'react'

export default function LoadingSpinner() {
  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-[85%]">
        <div className="bg-white rounded-2xl rounded-tl-md px-4 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            {/* Spinner */}
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 border-2 border-gray-200 rounded-full" />
              <div className="absolute inset-0 border-2 border-tecnolite-orange rounded-full border-t-transparent animate-spin" />
            </div>

            {/* Text */}
            <div>
              <p className="text-sm text-gray-800 font-medium">
                Generando tu propuesta visual...
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Esto puede tomar hasta un minuto
              </p>
            </div>
          </div>

          {/* Progress bar animation */}
          <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-tecnolite-orange rounded-full animate-progress" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% {
            width: 0%;
          }
          50% {
            width: 70%;
          }
          100% {
            width: 95%;
          }
        }
        .animate-progress {
          animation: progress 60s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
