'use client'

import React from 'react'

export default function HeroCarousel() {
  return (
    <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 overflow-hidden">
      {/* Hero Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #ff3d01 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="text-white space-y-6">
            <span className="inline-block px-4 py-1 bg-tecnolite-orange rounded-full text-sm font-medium">
              Nuevo 2026
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Ilumina tu hogar con{' '}
              <span className="text-tecnolite-orange">inteligencia</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-lg">
              Descubre nuestra nueva colección de iluminación inteligente para exteriores.
              Transforma tu jardín con un solo toque.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-tecnolite-orange text-white font-semibold rounded-lg hover:bg-tecnolite-orange-dark transition-colors">
                Ver Productos
              </button>
              <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors">
                Conoce más
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://tecnolite.mx/medias/Landing-Iluminacion-Inteligente-Banner.jpg"
                alt="Iluminación inteligente para jardín"
                className="w-full h-auto rounded-2xl shadow-2xl"
                onError={(e) => {
                  // Fallback gradient if image fails to load
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
              {/* Decorative fallback */}
              <div className="aspect-video bg-gradient-to-br from-tecnolite-orange/20 to-orange-600/20 rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/50">
                  <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <p className="text-lg font-medium">Iluminación Inteligente</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-tecnolite-orange/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>

      {/* Carousel indicators (visual only) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        <span className="w-8 h-2 bg-tecnolite-orange rounded-full" />
        <span className="w-2 h-2 bg-white/40 rounded-full" />
        <span className="w-2 h-2 bg-white/40 rounded-full" />
      </div>
    </section>
  )
}
