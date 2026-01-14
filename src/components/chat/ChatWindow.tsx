'use client'

import React, { useState, useRef, useEffect } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import LoadingSpinner from './LoadingSpinner'

export interface Message {
  id: string
  role: 'assistant' | 'user'
  content: string
  type: 'text' | 'image' | 'products' | 'loading' | 'contact'
  imageUrl?: string
  products?: Product[]
}

export interface Product {
  id: string
  name: string
  imageUrl: string
  productUrl: string
  benefit: string
}

interface ChatWindowProps {
  onClose: () => void
  onMinimize: () => void
}

// Detect image media type from base64 signature
function detectImageMediaType(base64: string): string {
  if (base64.startsWith('/9j/')) return 'image/jpeg'
  if (base64.startsWith('iVBOR')) return 'image/png'
  if (base64.startsWith('UklGR')) return 'image/webp'
  if (base64.startsWith('R0lGO')) return 'image/gif'
  return 'image/jpeg'
}

export default function ChatWindow({ onClose, onMinimize }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [conversationState, setConversationState] = useState<string>('initial')
  const [userPreferences, setUserPreferences] = useState<{
    imageBase64?: string
    style?: string
    zone?: string
  }>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize with greeting
  useEffect(() => {
    const greeting: Message = {
      id: '1',
      role: 'assistant',
      content: 'Hola! Soy el asistente de Tecnolite. ¿Te ayudo a visualizar cómo se vería tu jardín con la iluminación ideal?',
      type: 'text',
    }
    setMessages([greeting])
    setConversationState('awaiting_photo')
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMessage = (message: Omit<Message, 'id'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
    }
    setMessages((prev) => [...prev, newMessage])
    return newMessage.id
  }

  const updateMessage = (id: string, updates: Partial<Message>) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, ...updates } : msg))
    )
  }

  const removeMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id))
  }

  const handleSendMessage = async (content: string, imageBase64?: string) => {
    // Add user message
    if (imageBase64) {
      addMessage({
        role: 'user',
        content: 'Imagen enviada',
        type: 'image',
        imageUrl: `data:${detectImageMediaType(imageBase64)};base64,${imageBase64}`,
      })
    } else {
      addMessage({
        role: 'user',
        content,
        type: 'text',
      })
    }

    setIsLoading(true)

    try {
      // Send to chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
            type: m.type,
          })),
          userMessage: content,
          imageBase64,
          conversationState,
          userPreferences,
        }),
      })

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor')
      }

      const data = await response.json()

      // Update conversation state
      setConversationState(data.nextState || conversationState)

      // Update user preferences if provided
      if (data.updatedPreferences) {
        setUserPreferences((prev) => ({ ...prev, ...data.updatedPreferences }))
      }

      // Handle different response types
      if (data.generateImage) {
        // Show loading spinner for image generation
        setIsGenerating(true)
        const loadingId = addMessage({
          role: 'assistant',
          content: 'Generando tu propuesta visual...',
          type: 'loading',
        })

        // Call image generation API
        const imageResponse = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: data.updatedPreferences?.imageBase64 || userPreferences.imageBase64,
            style: data.updatedPreferences?.style || userPreferences.style,
            zone: data.updatedPreferences?.zone || userPreferences.zone,
          }),
        })

        setIsGenerating(false)
        removeMessage(loadingId)

        if (imageResponse.ok) {
          const imageData = await imageResponse.json()

          // Add the generated image
          addMessage({
            role: 'assistant',
            content: 'Listo! Aquí tienes una propuesta visual de cómo podría verse tu espacio con iluminación:',
            type: 'text',
          })

          addMessage({
            role: 'assistant',
            content: '',
            type: 'image',
            imageUrl: imageData.imageUrl,
          })

          // Now get product recommendations
          const productsResponse = await fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              style: data.updatedPreferences?.style || userPreferences.style,
              zone: data.updatedPreferences?.zone || userPreferences.zone,
            }),
          })

          if (productsResponse.ok) {
            const productsData = await productsResponse.json()

            addMessage({
              role: 'assistant',
              content: 'Para lograr este resultado, te recomiendo estos productos:',
              type: 'text',
            })

            addMessage({
              role: 'assistant',
              content: '',
              type: 'products',
              products: productsData.products,
            })

            // Add closing message with WhatsApp button
            addMessage({
              role: 'assistant',
              content: '¿Te gustaría recibir asesoría personalizada para tu proyecto de iluminación?',
              type: 'contact',
            })

            setConversationState('completed')
          }
        } else {
          addMessage({
            role: 'assistant',
            content: 'Algo salió mal al generar la imagen. Por favor, intenta de nuevo.',
            type: 'text',
          })
        }
      } else {
        // Regular text response
        addMessage({
          role: 'assistant',
          content: data.message,
          type: 'text',
        })
      }
    } catch (error) {
      console.error('Chat error:', error)
      addMessage({
        role: 'assistant',
        content: 'Algo salió mal, intenta de nuevo.',
        type: 'text',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl flex flex-col h-[600px] max-h-[80vh] overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-tecnolite-orange px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="text-white font-semibold">Asistente Tecnolite</h3>
            <p className="text-white/80 text-xs">Iluminación inteligente</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onMinimize}
            className="p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Minimizar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Cerrar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 chat-scrollbar bg-gray-50">
        <MessageList messages={messages} />
        {isGenerating && <LoadingSpinner />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <MessageInput
        onSend={handleSendMessage}
        disabled={isLoading || isGenerating || conversationState === 'completed'}
        showImageUpload={conversationState === 'awaiting_photo'}
      />
    </div>
  )
}
