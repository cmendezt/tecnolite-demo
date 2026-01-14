'use client'

import React, { useState, useEffect } from 'react'
import ChatWindow from './ChatWindow'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  // Auto-open chat on page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 1000) // Small delay for better UX
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    setIsMinimized(false)
  }

  const handleMinimize = () => {
    setIsMinimized(true)
  }

  const handleOpen = () => {
    setIsOpen(true)
    setIsMinimized(false)
  }

  return (
    <>
      {/* Chat Window */}
      {isOpen && !isMinimized && (
        <div className="fixed bottom-4 right-4 z-50 w-full max-w-sm sm:max-w-md animate-slide-up">
          <ChatWindow onClose={handleClose} onMinimize={handleMinimize} />
        </div>
      )}

      {/* Floating Button (when minimized or closed) */}
      {(!isOpen || isMinimized) && (
        <button
          onClick={handleOpen}
          className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-tecnolite-orange rounded-full shadow-lg hover:bg-tecnolite-orange-dark transition-all hover:scale-110 flex items-center justify-center group"
          aria-label="Abrir chat"
        >
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          {/* Notification badge */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
        </button>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  )
}
