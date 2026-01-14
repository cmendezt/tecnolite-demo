'use client'

import React from 'react'
import type { Product } from './ChatWindow'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <a
      href={product.productUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100"
    >
      {/* Product Image */}
      <div className="aspect-square bg-gray-50 relative overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain p-2"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNGM0Y0RjYiLz48cGF0aCBkPSJNNTAgMzVDNDQuNCAzNSA0MCAzNy43IDQwIDQyQzQwIDQ2LjMgNDQuNCA0OSA1MCA0OUM1NS42IDQ5IDYwIDQ2LjMgNjAgNDJDNjAgMzcuNyA1NS42IDM1IDUwIDM1Wk01MCA2MUM0MCA2MSAzMiA2NS41IDMyIDcxVjczSDY4VjcxQzY4IDY1LjUgNjAgNjEgNTAgNjFaIiBmaWxsPSIjRDFENURCIi8+PC9zdmc+'
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-2">
        <h4 className="text-xs font-medium text-gray-800 line-clamp-2 min-h-[32px]">
          {product.name}
        </h4>
        <p className="text-xs text-gray-500 mt-1 line-clamp-1">
          {product.benefit}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-tecnolite-orange font-medium">
            Ver producto →
          </span>
        </div>
      </div>
    </a>
  )
}
