import { selectProducts } from './claude'

export interface Product {
  id: string
  name: string
  imageUrl: string
  productUrl: string
  category: string
  style: string[]
  zone: string[]
  benefit: string
}

// Product catalog with real Tecnolite images from lumienlinea.com
const PRODUCT_CATALOG: Product[] = [
  {
    id: '1',
    name: 'Lámpara Exterior LED Anshan',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/HLED-805_S_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['calido', 'minimalista'],
    zone: ['camino', 'plantas'],
    benefit: 'Diseño elegante, bajo consumo',
  },
  {
    id: '2',
    name: 'Reflector LED Aladfar 200W',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/200LQLEDY30MVN_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['moderno', 'seguridad'],
    zone: ['fachada', 'zona_social'],
    benefit: 'Alta potencia, resistente al agua',
  },
  {
    id: '3',
    name: 'Lámpara Empotrable Constanza',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/H-605_S_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['moderno', 'minimalista'],
    zone: ['camino', 'fachada'],
    benefit: 'Discreto, iluminación direccional',
  },
  {
    id: '4',
    name: 'Farol Exterior Siena',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/FTL-7355_CF_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['calido', 'festivo'],
    zone: ['zona_social', 'camino'],
    benefit: 'Estilo clásico, decorativo',
  },
  {
    id: '5',
    name: 'Downlight LED Inteligente',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/09YDLED432MVBTCW_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/smart-home',
    category: 'smart',
    style: ['festivo', 'moderno'],
    zone: ['zona_social', 'fachada'],
    benefit: 'Control inteligente, temperatura ajustable',
  },
  {
    id: '6',
    name: 'Mini Poste LED Alora',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/HLED-204_7W_30_S_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['calido', 'seguridad'],
    zone: ['camino', 'zona_social'],
    benefit: 'Iluminación amplia, altura ideal',
  },
  {
    id: '7',
    name: 'Lámpara Exterior Toledo',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/H-1075_AN_img07.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['moderno', 'minimalista'],
    zone: ['fachada', 'zona_social'],
    benefit: 'Diseño contemporáneo, bajo consumo',
  },
  {
    id: '8',
    name: 'Reflector Exterior LED Amber',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/50LQLEDT18MVN_img05_ca1c7575-589a-4f87-82cd-75ce560dc7e2.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['seguridad'],
    zone: ['fachada', 'camino'],
    benefit: 'Alta potencia, ahorro energía',
  },
  {
    id: '9',
    name: 'Farol Exterior Roma',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/FTL-4000_BA_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['festivo', 'calido'],
    zone: ['zona_social', 'plantas'],
    benefit: 'Ambiente acogedor, estilo clásico',
  },
  {
    id: '10',
    name: 'Estaca Jardín Bilbao',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/HFV-750_N_img02.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['moderno', 'minimalista'],
    zone: ['plantas', 'fachada'],
    benefit: 'Ángulo ajustable, resistente',
  },
  {
    id: '11',
    name: 'Lámpara Colgante Irena',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/60CTL8323MVNCH_img01.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['calido', 'festivo'],
    zone: ['zona_social'],
    benefit: 'Ideal para pérgolas y terrazas',
  },
  {
    id: '12',
    name: 'Lámpara Exterior LED Ruta',
    imageUrl: 'https://www.lumienlinea.com/cdn/shop/files/HLED-961_30_img03.jpg',
    productUrl: 'https://tecnolite.mx/productos/exterior',
    category: 'exterior',
    style: ['minimalista', 'seguridad'],
    zone: ['camino'],
    benefit: 'Iluminación de senderos, bajo perfil',
  },
]

export function getAllProducts(): Product[] {
  return PRODUCT_CATALOG
}

export async function getRecommendedProducts(
  style: string,
  zone: string
): Promise<Product[]> {
  try {
    // Use Claude to intelligently select products
    const catalogForSelection = PRODUCT_CATALOG.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      style: p.style,
      zone: p.zone,
      benefit: p.benefit,
    }))

    const selectedIds = await selectProducts(catalogForSelection, style, zone)

    // Get the full product objects for selected IDs
    const selectedProducts = selectedIds
      .map((id) => PRODUCT_CATALOG.find((p) => p.id === id))
      .filter((p): p is Product => p !== undefined)

    // If Claude selection fails or returns too few, fall back to rule-based
    if (selectedProducts.length < 3) {
      return getProductsByRules(style, zone)
    }

    return selectedProducts.slice(0, 6)
  } catch (error) {
    console.error('Product recommendation error:', error)
    // Fallback to rule-based selection
    return getProductsByRules(style, zone)
  }
}

function getProductsByRules(style: string, zone: string): Product[] {
  const normalizedStyle = style.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const normalizedZone = zone.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  // Score each product based on matching criteria
  const scoredProducts = PRODUCT_CATALOG.map((product) => {
    let score = 0

    // Check style match
    for (const productStyle of product.style) {
      if (normalizedStyle.includes(productStyle) || productStyle.includes(normalizedStyle)) {
        score += 2
      }
    }

    // Check zone match
    for (const productZone of product.zone) {
      if (normalizedZone.includes(productZone) || productZone.includes(normalizedZone)) {
        score += 2
      }
    }

    // Bonus for exterior category (always relevant)
    if (product.category === 'exterior') {
      score += 1
    }

    return { product, score }
  })

  // Sort by score and take top 6
  return scoredProducts
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.product)
}

// Function to update catalog from scraped data
export function updateCatalog(products: Product[]): void {
  // In a real implementation, this would update a database or JSON file
  console.log('Catalog update requested with', products.length, 'products')
}
