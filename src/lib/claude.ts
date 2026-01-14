import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `Eres el asistente de iluminación de Tecnolite. Tu objetivo es ayudar a los usuarios a visualizar cómo se vería su jardín o patio con iluminación ideal.

FLUJO DE CONVERSACIÓN:
1. Ya saludaste. Ahora guía al usuario a través del proceso.
2. Si el usuario envía una imagen, valida que sea un espacio exterior (jardín, patio, terraza).
   - Si NO es un espacio exterior, pide amablemente otra foto.
   - Si ES un espacio exterior, pregunta: "¿Qué ambiente buscas? Por ejemplo: cálido, moderno, minimalista, festivo, o enfocado en seguridad."
3. Cuando el usuario responda sobre el ambiente, pregunta: "¿Qué zona quieres resaltar más? Por ejemplo: el camino, las plantas, la fachada, o la zona social."
4. Cuando tengas ambas respuestas, indica que vas a generar la propuesta visual.

REGLAS:
- Respuestas CORTAS y CONCISAS (máximo 2 oraciones)
- Tono amigable y no técnico
- SOLO español mexicano
- NO menciones precios
- NO uses emojis
- Si el usuario pregunta algo fuera de tema, redirige amablemente al proceso de iluminación

FORMATO DE RESPUESTA:
Responde SOLO con un JSON válido con esta estructura:
{
  "message": "Tu respuesta al usuario",
  "isValidImage": true/false (solo si se envió imagen),
  "extractedStyle": "estilo detectado" (si el usuario mencionó un estilo),
  "extractedZone": "zona detectada" (si el usuario mencionó una zona),
  "readyToGenerate": true/false (true solo cuando tienes imagen + estilo + zona)
}`

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  type?: string
}

interface ClaudeResponse {
  message: string
  isValidImage?: boolean
  extractedStyle?: string
  extractedZone?: string
  readyToGenerate?: boolean
}

// Type for content blocks in user messages
type UserContentBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; source: { type: 'base64'; media_type: string; data: string } }

// Detect image media type from base64 signature
function detectImageMediaType(base64: string): 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' {
  if (base64.startsWith('/9j/')) return 'image/jpeg'
  if (base64.startsWith('iVBOR')) return 'image/png'
  if (base64.startsWith('UklGR')) return 'image/webp'
  if (base64.startsWith('R0lGO')) return 'image/gif'
  return 'image/jpeg' // fallback
}

export async function chat(
  messages: ChatMessage[],
  userMessage: string,
  imageBase64?: string,
  currentStyle?: string,
  currentZone?: string
): Promise<ClaudeResponse> {
  try {
    // Build the conversation history
    const conversationHistory: Anthropic.MessageParam[] = messages
      .filter((m) => m.type !== 'loading' && m.type !== 'products' && m.type !== 'contact')
      .map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }))

    // Build the current user message
    const userContent: UserContentBlock[] = []

    // Add context about what we already have
    let contextInfo = ''
    if (currentStyle) contextInfo += `Estilo seleccionado: ${currentStyle}. `
    if (currentZone) contextInfo += `Zona seleccionada: ${currentZone}. `
    if (contextInfo) {
      userContent.push({
        type: 'text',
        text: `[Contexto: ${contextInfo}]`,
      })
    }

    // Add image if provided
    if (imageBase64) {
      userContent.push({
        type: 'image',
        source: {
          type: 'base64',
          media_type: detectImageMediaType(imageBase64),
          data: imageBase64,
        },
      })
      userContent.push({
        type: 'text',
        text: 'El usuario envió esta imagen de su espacio. Valida si es un espacio exterior apropiado.',
      })
    } else if (userMessage) {
      userContent.push({
        type: 'text',
        text: userMessage,
      })
    }

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages: [
        ...conversationHistory,
        {
          role: 'user',
          content: userContent as Anthropic.MessageCreateParams['messages'][number]['content'],
        },
      ],
    })

    // Extract text response
    const textContent = response.content.find((block) => block.type === 'text')
    const responseText = textContent?.type === 'text' ? textContent.text : ''

    // Try to parse as JSON
    try {
      // Find JSON in the response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch {
      // If JSON parsing fails, return as plain message
    }

    return {
      message: responseText,
    }
  } catch (error) {
    console.error('Claude API error:', error)
    throw error
  }
}

export async function selectProducts(
  products: Array<{ id: string; name: string; category: string; style: string[]; zone: string[]; benefit: string }>,
  userStyle: string,
  userZone: string
): Promise<string[]> {
  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      system: `Eres un experto en iluminación de Tecnolite. Selecciona los 4-6 productos más relevantes del catálogo basándote en las preferencias del usuario.

Responde SOLO con un JSON array de IDs de productos, por ejemplo: ["1", "3", "5", "8"]

Criterios de selección:
- Prioriza productos que coincidan con el estilo mencionado
- Incluye productos apropiados para la zona mencionada
- Diversifica los tipos de productos (no todos iguales)
- Máximo 6 productos`,
      messages: [
        {
          role: 'user',
          content: `Estilo deseado: ${userStyle}
Zona a iluminar: ${userZone}

Catálogo de productos:
${JSON.stringify(products, null, 2)}

Selecciona los productos más relevantes.`,
        },
      ],
    })

    const textContent = response.content.find((block) => block.type === 'text')
    const responseText = textContent?.type === 'text' ? textContent.text : '[]'

    // Parse the array of IDs
    const jsonMatch = responseText.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    return []
  } catch (error) {
    console.error('Product selection error:', error)
    return []
  }
}
