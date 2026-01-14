'use client'

import React from 'react'
import ProductCard from './ProductCard'
import type { Message, Product } from './ChatWindow'

interface MessageListProps {
  messages: Message[]
}

function ContactButton() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5215512345678'
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hola, me interesa una asesoría de iluminación para mi jardín. Vi la propuesta en su sitio web.'
  )}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-colors mt-2"
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      Solicitar asesoría por WhatsApp
    </a>
  )
}

function MessageBubble({ message }: { message: Message }) {
  const isAssistant = message.role === 'assistant'

  if (message.type === 'loading') {
    return null // Loading is handled separately
  }

  if (message.type === 'products' && message.products) {
    return (
      <div className="flex justify-start mb-4">
        <div className="max-w-[95%]">
          <div className="grid grid-cols-2 gap-2">
            {message.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (message.type === 'contact') {
    return (
      <div className="flex justify-start mb-4">
        <div className="max-w-[85%]">
          <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
            <p className="text-gray-800 text-sm">{message.content}</p>
            <ContactButton />
          </div>
        </div>
      </div>
    )
  }

  if (message.type === 'image' && message.imageUrl) {
    return (
      <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}>
        <div className={`max-w-[85%] ${isAssistant ? 'order-1' : 'order-2'}`}>
          <div
            className={`rounded-2xl overflow-hidden shadow-sm ${
              isAssistant ? 'rounded-tl-md' : 'rounded-tr-md'
            }`}
          >
            <img
              src={message.imageUrl}
              alt="Imagen"
              className="w-full h-auto max-h-64 object-cover"
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[85%] ${isAssistant ? 'order-1' : 'order-2'}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isAssistant
              ? 'bg-white rounded-tl-md shadow-sm'
              : 'bg-tecnolite-orange text-white rounded-tr-md'
          }`}
        >
          <p className={`text-sm ${isAssistant ? 'text-gray-800' : 'text-white'}`}>
            {message.content}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function MessageList({ messages }: MessageListProps) {
  return (
    <div className="space-y-1">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  )
}
