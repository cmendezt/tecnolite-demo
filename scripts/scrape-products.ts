/**
 * Product Scraping Script for Tecnolite Demo
 *
 * This script scrapes product data from Tecnolite category pages.
 *
 * Usage:
 *   npx ts-node scripts/scrape-products.ts <category-url>
 *
 * Example:
 *   npx ts-node scripts/scrape-products.ts https://tecnolite.mx/categoria/exterior
 *
 * Output:
 *   Saves to src/data/products.json
 */

import * as fs from 'fs'
import * as path from 'path'

interface ScrapedProduct {
  id: string
  name: string
  imageUrl: string
  productUrl: string
  category: string
  style: string[]
  zone: string[]
  benefit: string
}

// Style keywords for automatic classification
const STYLE_KEYWORDS: Record<string, string[]> = {
  calido: ['cálido', 'calido', 'warm', 'amarillo', 'dorado', '2700k', '3000k'],
  moderno: ['moderno', 'modern', 'led', 'contemporáneo', 'contemporaneo'],
  minimalista: ['minimalista', 'minimal', 'simple', 'discreto', 'empotrable'],
  festivo: ['festivo', 'decorativo', 'string', 'guirnalda', 'navidad', 'rgb'],
  seguridad: ['seguridad', 'sensor', 'movimiento', 'reflector', 'potente', '50w', '100w'],
}

// Zone keywords for automatic classification
const ZONE_KEYWORDS: Record<string, string[]> = {
  camino: ['camino', 'sendero', 'pathway', 'piso', 'estaca', 'baliza', 'poste'],
  plantas: ['jardin', 'jardín', 'planta', 'árbol', 'arbol', 'spot', 'vegetación'],
  fachada: ['pared', 'muro', 'fachada', 'aplique', 'wall', 'exterior'],
  zona_social: ['terraza', 'patio', 'pérgola', 'pergola', 'colgante', 'social'],
}

function classifyProduct(name: string, description: string): { styles: string[]; zones: string[] } {
  const text = `${name} ${description}`.toLowerCase()

  const styles: string[] = []
  const zones: string[] = []

  // Classify styles
  for (const [style, keywords] of Object.entries(STYLE_KEYWORDS)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      styles.push(style)
    }
  }

  // Classify zones
  for (const [zone, keywords] of Object.entries(ZONE_KEYWORDS)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      zones.push(zone)
    }
  }

  // Default to calido and plantas if no matches
  if (styles.length === 0) styles.push('calido')
  if (zones.length === 0) zones.push('plantas')

  return { styles, zones }
}

function extractBenefit(description: string): string {
  // Extract the first meaningful benefit from description
  const benefitPhrases = [
    'ahorro de energía',
    'bajo consumo',
    'larga duración',
    'resistente al agua',
    'ip65',
    'ip66',
    'sin instalación',
    'solar',
    'sensor de movimiento',
    'control remoto',
    'wifi',
    'smart',
    'fácil instalación',
  ]

  const lowerDesc = description.toLowerCase()
  for (const phrase of benefitPhrases) {
    if (lowerDesc.includes(phrase)) {
      return phrase.charAt(0).toUpperCase() + phrase.slice(1)
    }
  }

  // Default benefit
  return 'Iluminación LED de alta calidad'
}

async function scrapeProductPage(url: string): Promise<ScrapedProduct | null> {
  try {
    console.log(`Scraping: ${url}`)

    const response = await fetch(url)
    const html = await response.text()

    // Extract product data from HTML
    // Note: This is a simplified example. Real implementation would use
    // a proper HTML parser like cheerio or puppeteer

    // For demo purposes, we'll return a placeholder
    // In production, parse the actual HTML structure of tecnolite.mx

    const productId = url.split('/').pop() || Math.random().toString(36).substr(2, 9)

    return {
      id: productId,
      name: 'Producto de ejemplo',
      imageUrl: 'https://tecnolite.mx/medias/placeholder.jpg',
      productUrl: url,
      category: 'exterior',
      style: ['calido'],
      zone: ['plantas'],
      benefit: 'Iluminación LED de alta calidad',
    }
  } catch (error) {
    console.error(`Error scraping ${url}:`, error)
    return null
  }
}

async function scrapeCategoryPage(categoryUrl: string): Promise<ScrapedProduct[]> {
  console.log(`\nScraping category: ${categoryUrl}\n`)

  try {
    const response = await fetch(categoryUrl)
    const html = await response.text()

    // Extract product URLs from category page
    // This is a simplified example - real implementation would parse actual HTML

    // For demo purposes, we'll return sample products
    const sampleProducts: ScrapedProduct[] = [
      {
        id: '1',
        name: 'Lámpara Solar Estaca LED Cálida',
        imageUrl: 'https://tecnolite.mx/medias/H-800-1.jpg',
        productUrl: 'https://tecnolite.mx/productos/exterior/h-800',
        category: 'exterior',
        style: ['calido', 'minimalista'],
        zone: ['camino', 'plantas'],
        benefit: 'Sin instalación eléctrica, carga solar',
      },
      {
        id: '2',
        name: 'Reflector LED 30W IP65',
        imageUrl: 'https://tecnolite.mx/medias/FL-30-1.jpg',
        productUrl: 'https://tecnolite.mx/productos/exterior/fl-30',
        category: 'exterior',
        style: ['moderno', 'seguridad'],
        zone: ['fachada', 'zona_social'],
        benefit: 'Alta potencia, resistente al agua',
      },
      // Add more sample products...
    ]

    console.log(`Found ${sampleProducts.length} products`)
    return sampleProducts
  } catch (error) {
    console.error('Error scraping category:', error)
    return []
  }
}

async function main() {
  const args = process.argv.slice(2)

  if (args.length === 0) {
    console.log(`
Tecnolite Product Scraper

Usage:
  npx ts-node scripts/scrape-products.ts <category-url>

Examples:
  npx ts-node scripts/scrape-products.ts https://tecnolite.mx/categoria/exterior
  npx ts-node scripts/scrape-products.ts https://tecnolite.mx/categoria/smart-home

The script will:
1. Fetch the category page
2. Extract all product URLs
3. Scrape each product's details
4. Classify products by style and zone
5. Save to src/data/products.json
`)
    return
  }

  const categoryUrl = args[0]
  console.log('Starting product scrape...')

  const products = await scrapeCategoryPage(categoryUrl)

  if (products.length === 0) {
    console.log('No products found. Check the URL and try again.')
    return
  }

  // Save to JSON file
  const outputPath = path.join(__dirname, '..', 'src', 'data', 'products.json')
  const outputDir = path.dirname(outputPath)

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  const output = {
    lastUpdated: new Date().toISOString(),
    source: categoryUrl,
    count: products.length,
    products,
  }

  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2))
  console.log(`\nSaved ${products.length} products to ${outputPath}`)
}

main().catch(console.error)
