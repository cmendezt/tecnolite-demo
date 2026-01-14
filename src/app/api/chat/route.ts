import { NextRequest, NextResponse } from 'next/server'
import { chat } from '@/lib/claude'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  type?: string
}

interface ChatRequest {
  messages: ChatMessage[]
  userMessage: string
  imageBase64?: string
  conversationState: string
  userPreferences: {
    imageBase64?: string
    style?: string
    zone?: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json()
    const { messages, userMessage, imageBase64, conversationState, userPreferences } = body

    // Handle different conversation states
    let nextState = conversationState
    const updatedPreferences = { ...userPreferences }
    let generateImage = false

    // If image was just uploaded
    if (imageBase64 && conversationState === 'awaiting_photo') {
      const claudeResponse = await chat(
        messages,
        userMessage,
        imageBase64,
        userPreferences.style,
        userPreferences.zone
      )

      if (claudeResponse.isValidImage === false) {
        // Not a valid outdoor image
        return NextResponse.json({
          message: claudeResponse.message,
          nextState: 'awaiting_photo',
        })
      }

      // Valid image - store it and move to style question
      updatedPreferences.imageBase64 = imageBase64
      nextState = 'awaiting_style'

      return NextResponse.json({
        message: claudeResponse.message || '¿Qué ambiente buscas? Por ejemplo: cálido, moderno, minimalista, festivo, o enfocado en seguridad.',
        nextState,
        updatedPreferences,
      })
    }

    // If we're awaiting style
    if (conversationState === 'awaiting_style') {
      const claudeResponse = await chat(
        messages,
        userMessage,
        undefined,
        userPreferences.style,
        userPreferences.zone
      )

      // Extract style from response or user message
      const style = claudeResponse.extractedStyle || userMessage
      updatedPreferences.style = style
      nextState = 'awaiting_zone'

      return NextResponse.json({
        message: claudeResponse.message || '¿Qué zona quieres resaltar más? Por ejemplo: el camino, las plantas, la fachada, o la zona social.',
        nextState,
        updatedPreferences,
      })
    }

    // If we're awaiting zone
    if (conversationState === 'awaiting_zone') {
      // Extract zone from user message
      const zone = userMessage
      updatedPreferences.zone = zone
      nextState = 'generating'
      generateImage = true

      return NextResponse.json({
        message: 'Perfecto. Voy a crear una propuesta visual para tu espacio.',
        nextState,
        updatedPreferences,
        generateImage: true,
      })
    }

    // Default: use Claude for general conversation
    const claudeResponse = await chat(
      messages,
      userMessage,
      imageBase64,
      userPreferences.style,
      userPreferences.zone
    )

    // Check if Claude determined we're ready to generate
    if (claudeResponse.readyToGenerate) {
      return NextResponse.json({
        message: claudeResponse.message,
        nextState: 'generating',
        updatedPreferences: {
          ...updatedPreferences,
          style: claudeResponse.extractedStyle || updatedPreferences.style,
          zone: claudeResponse.extractedZone || updatedPreferences.zone,
        },
        generateImage: true,
      })
    }

    return NextResponse.json({
      message: claudeResponse.message,
      nextState,
      updatedPreferences: {
        ...updatedPreferences,
        style: claudeResponse.extractedStyle || updatedPreferences.style,
        zone: claudeResponse.extractedZone || updatedPreferences.zone,
      },
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { message: 'Algo salió mal, intenta de nuevo.', error: String(error) },
      { status: 500 }
    )
  }
}
