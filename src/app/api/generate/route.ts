import { NextRequest, NextResponse } from 'next/server'
import { generateIlluminatedImage } from '@/lib/gemini'

interface GenerateRequest {
  imageBase64: string
  style: string
  zone: string
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json()
    const { imageBase64, style, zone } = body

    if (!imageBase64) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      )
    }

    if (!style || !zone) {
      return NextResponse.json(
        { error: 'Style and zone are required' },
        { status: 400 }
      )
    }

    console.log('Generating image with:', { style, zone, imageLength: imageBase64.length })

    // Generate the illuminated image using Gemini
    const generatedImageUrl = await generateIlluminatedImage(
      imageBase64,
      style,
      zone
    )

    return NextResponse.json({
      imageUrl: generatedImageUrl,
      style,
      zone,
    })
  } catch (error) {
    console.error('Image generation error:', error)

    // Return a more specific error message
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'

    return NextResponse.json(
      {
        error: 'Failed to generate image',
        details: errorMessage,
      },
      { status: 500 }
    )
  }
}

// Route segment config for App Router
// Note: Body size is handled by Next.js automatically in App Router
export const maxDuration = 60 // Allow up to 60 seconds for image generation
