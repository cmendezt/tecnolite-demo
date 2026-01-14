import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '')

// Detect image media type from base64 signature
function detectImageMediaType(base64: string): string {
  if (base64.startsWith('/9j/')) return 'image/jpeg'
  if (base64.startsWith('iVBOR')) return 'image/png'
  if (base64.startsWith('UklGR')) return 'image/webp'
  if (base64.startsWith('R0lGO')) return 'image/gif'
  return 'image/jpeg'
}

// Default prompt templates - can be customized via prompts/image-templates.json
const DEFAULT_PROMPT_TEMPLATES: Record<string, string> = {
  // Style-based templates
  'calido': 'warm ambient outdoor lighting, golden hour atmosphere, cozy garden illumination',
  'moderno': 'modern LED outdoor lighting, contemporary landscape design, clean lines, minimalist fixtures',
  'minimalista': 'subtle minimalist outdoor lighting, understated elegance, simple fixtures',
  'festivo': 'festive string lights, party atmosphere, colorful garden lighting, celebration mood',
  'seguridad': 'security focused lighting, bright pathway lights, motion sensor style, safety illumination',

  // Zone-based additions
  'camino': 'pathway lighting, walkway illumination, ground-level fixtures along paths',
  'plantas': 'accent lighting on plants and vegetation, uplighting on trees, botanical highlights',
  'fachada': 'facade lighting, architectural illumination, wall wash lighting, building accent',
  'zona_social': 'patio lighting, outdoor living space illumination, dining area lights, entertainment zone',
}

function buildPrompt(style: string, zone: string): string {
  const normalizedStyle = style.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const normalizedZone = zone.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  // Find matching style template
  let stylePrompt = ''
  for (const [key, value] of Object.entries(DEFAULT_PROMPT_TEMPLATES)) {
    if (normalizedStyle.includes(key) || key.includes(normalizedStyle)) {
      stylePrompt = value
      break
    }
  }
  if (!stylePrompt) stylePrompt = DEFAULT_PROMPT_TEMPLATES['calido'] // default

  // Find matching zone template
  let zonePrompt = ''
  for (const [key, value] of Object.entries(DEFAULT_PROMPT_TEMPLATES)) {
    if (normalizedZone.includes(key) || key.includes(normalizedZone)) {
      zonePrompt = value
      break
    }
  }
  if (!zonePrompt) zonePrompt = DEFAULT_PROMPT_TEMPLATES['plantas'] // default

  return `CRITICAL INSTRUCTION: You MUST preserve the EXACT original photograph. This is an image EDITING task, not generation.

DO NOT CHANGE:
- The camera angle, perspective, or composition
- Any structures, buildings, walls, fences, or architectural elements
- Plants, grass, trees, bushes, or any vegetation
- The ground, pathways, stones, gravel, or any surfaces
- The overall layout and spatial arrangement
- Any furniture, decorations, or objects in the scene

ONLY ADD to the existing image:
- Realistic outdoor lighting fixtures in appropriate locations
- Light glow effects and soft illumination halos
- Convert to evening/dusk atmosphere (darken the sky slightly)
- Subtle warm light reflections on surfaces
- Gentle shadows cast by the new light sources

The result MUST look like the EXACT SAME photo taken at dusk/evening with professional Tecnolite lighting fixtures installed.

Lighting style: ${stylePrompt}
Focus lighting on: ${zonePrompt}

REMEMBER: The original image structure must be 100% preserved. Only add lighting effects.`
}

export async function generateIlluminatedImage(
  imageBase64: string,
  style: string,
  zone: string
): Promise<string> {
  try {
    // Use Gemini 3 Pro Image Preview for better image editing
    const model = genAI.getGenerativeModel({
      model: 'gemini-3-pro-image-preview',
      generationConfig: {
        // @ts-expect-error - responseModalities is a valid config for image generation
        responseModalities: ['TEXT', 'IMAGE'],
      },
    })

    const prompt = buildPrompt(style, zone)

    // Create the request with the image
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: detectImageMediaType(imageBase64),
          data: imageBase64,
        },
      },
      { text: prompt },
    ])

    const response = result.response

    // Extract the generated image from the response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if ('inlineData' in part && part.inlineData) {
        const imageData = part.inlineData.data
        const mimeType = part.inlineData.mimeType || 'image/png'
        return `data:${mimeType};base64,${imageData}`
      }
    }

    throw new Error('No image generated in response')
  } catch (error) {
    console.error('Gemini image generation error:', error)
    throw error
  }
}

// Alternative implementation using Imagen if Gemini image gen is not available
export async function generateWithImagen(
  imageBase64: string,
  style: string,
  zone: string
): Promise<string> {
  // This is a fallback that would use Vertex AI Imagen
  // For now, we'll throw an error indicating to use the main function
  throw new Error('Imagen fallback not implemented - use generateIlluminatedImage')
}
