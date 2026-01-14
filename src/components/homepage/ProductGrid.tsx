'use client'

import React from 'react'

interface Product {
  id: string
  name: string
  category: string
  price: string
  imageUrl: string
}

const bestSellers: Product[] = [
  {
    id: '1',
    name: 'Foco LED Circular 9W Luz Cálida',
    category: 'Focos',
    price: '$49.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/LEDM-001_30_img01.jpg',
  },
  {
    id: '2',
    name: 'Lámpara Exterior LED Ruta',
    category: 'Exterior',
    price: '$299.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/HLED-961_30_img03.jpg',
  },
  {
    id: '3',
    name: 'Downlight LED Inteligente',
    category: 'Smart Home',
    price: '$599.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/09YDLED432MVBTCW_img01.jpg',
  },
  {
    id: '4',
    name: 'Lámpara Exterior Constanza',
    category: 'Interior',
    price: '$189.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/H-605_S_img01.jpg',
  },
]

const newProducts: Product[] = [
  {
    id: '5',
    name: 'Foco LED GU10 5.5W',
    category: 'Smart Home',
    price: '$249.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/GU10_LED_5_5W_30_img01.jpg',
  },
  {
    id: '6',
    name: 'Mini Poste LED Alora',
    category: 'Exterior',
    price: '$1,299.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/HLED-204_7W_30_S_img01.jpg',
  },
  {
    id: '7',
    name: 'Panel LED Sobreponer 18W',
    category: 'Interior',
    price: '$349.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/18PTLLEDC65MVN_img01.jpg',
  },
  {
    id: '8',
    name: 'Reflector Exterior LED 200W',
    category: 'Exterior',
    price: '$799.00',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/200LQLEDY30MVN_img01.jpg',
  },
]

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNGM0Y0RjYiLz48cGF0aCBkPSJNMTAwIDcwQzg4LjM2IDcwIDc4LjQ2IDc0LjM0IDcyLjE4IDgxLjM4QzY1LjkgODguNDIgNjMuMzYgOTcuNjQgNjUuNjYgMTA2LjhDNjcuMzggMTEzLjU4IDcxLjc4IDExOS40IDc4LjE4IDEyMy40MkM3My4yMiAxMjguNDIgNzAgMTM1LjE4IDcwIDE0MlYxNDRINzZWMTQyQzc2IDEzNC4yOCA4Mi4yOCAxMjggOTAgMTI4SDExMEMxMTcuNzIgMTI4IDEyNCAxMzQuMjggMTI0IDE0MlYxNDRIMTMwVjE0MkMxMzAgMTM1LjE4IDEyNi43OCAxMjguNDIgMTIxLjgyIDEyMy40MkMxMjguMjIgMTE5LjQgMTMyLjYyIDExMy41OCAxMzQuMzQgMTA2LjhDMTM2LjY0IDk3LjY0IDEzNC4xIDg4LjQyIDEyNy44MiA4MS4zOEMxMjEuNTQgNzQuMzQgMTExLjY0IDcwIDEwMCA3MFpNMTAwIDc2QzEwOS44IDc2IDExOC4wNCAxNzkuMzIgMTIzLjI0IDg0Ljk0QzEyOC40NCA5MC41NiAxMzAuMyA5Ny43NCAxMjguNTIgMTA1QzEyNi43NCAxMTIuMjYgMTIxLjYgMTE4LjIgMTE0LjggMTIxLjE4TDExMC44NiAxMjJIMTAwSDg5LjE0TDg1LjIgMTIxLjE4Qzc4LjQgMTE4LjIgNzMuMjYgMTEyLjI2IDcxLjQ4IDEwNUM2OS43IDk3Ljc0IDcxLjU2IDkwLjU2IDc2Ljc2IDg0Ljk0QzgxLjk2IDc5LjMyIDkwLjIgNzYgMTAwIDc2WiIgZmlsbD0iI0QxRDVEQiIvPjwvc3ZnPg=='
          }}
        />
        <span className="absolute top-3 left-3 px-2 py-1 bg-tecnolite-orange text-white text-xs font-medium rounded">
          {product.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-800 line-clamp-2 mb-2 min-h-[48px]">
          {product.name}
        </h3>
        <p className="text-xl font-bold text-tecnolite-orange">
          {product.price}
        </p>
        <button className="mt-3 w-full py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-tecnolite-orange hover:text-white transition-colors">
          Ver producto
        </button>
      </div>
    </div>
  )
}

function ProductSection({ title, products }: { title: string; products: Product[] }) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            {title}
          </h2>
          <a href="#" className="text-tecnolite-orange font-medium hover:underline">
            Ver todos →
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProductGrid() {
  return (
    <div className="bg-gray-50">
      <ProductSection title="Lo más vendido" products={bestSellers} />

      {/* Promotional Banner */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-tecnolite-orange to-orange-600 rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Iluminación Inteligente para tu Jardín
              </h3>
              <p className="text-white/90 mb-6">
                Descubre cómo transformar tu espacio exterior con nuestra nueva línea de productos
                conectados. Control desde tu smartphone, voz o automatizaciones.
              </p>
              <button className="px-6 py-3 bg-white text-tecnolite-orange font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Explorar Smart Home
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProductSection title="Lo más nuevo" products={newProducts} />

      {/* Categories Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
            Categorías
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Exterior', 'Interior', 'Smart Home', 'Focos LED'].map((category) => (
              <div
                key={category}
                className="relative aspect-square bg-gray-200 rounded-xl overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-lg font-semibold">{category}</h3>
                  <p className="text-white/80 text-sm">Ver productos →</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
