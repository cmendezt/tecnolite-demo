import { NextRequest, NextResponse } from 'next/server'
import { getRecommendedProducts, getAllProducts } from '@/lib/products'

interface ProductsRequest {
  style: string
  zone: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ProductsRequest = await request.json()
    const { style, zone } = body

    if (!style || !zone) {
      return NextResponse.json(
        { error: 'Style and zone are required' },
        { status: 400 }
      )
    }

    console.log('Getting product recommendations for:', { style, zone })

    // Get recommended products based on style and zone
    const products = await getRecommendedProducts(style, zone)

    // Format for frontend
    const formattedProducts = products.map((p) => ({
      id: p.id,
      name: p.name,
      imageUrl: p.imageUrl,
      productUrl: p.productUrl,
      benefit: p.benefit,
    }))

    return NextResponse.json({
      products: formattedProducts,
      style,
      zone,
    })
  } catch (error) {
    console.error('Products API error:', error)

    return NextResponse.json(
      { error: 'Failed to get product recommendations' },
      { status: 500 }
    )
  }
}

// GET endpoint to retrieve all products (for admin/debug)
export async function GET() {
  try {
    const products = getAllProducts()

    return NextResponse.json({
      products,
      count: products.length,
    })
  } catch (error) {
    console.error('Get all products error:', error)

    return NextResponse.json(
      { error: 'Failed to get products' },
      { status: 500 }
    )
  }
}
