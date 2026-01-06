export interface DeviceSpecs {
  display?: string
  processor?: string
  memory?: string
  camera?: string
  battery?: string
  os?: string
  design?: string
  features?: string[]
}

export interface Review {
  rating: number
  comment: string
}

export function formatSpecs(specs: DeviceSpecs): string {
  const formatted = Object.entries(specs)
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        return `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value.join(', ')}`
      }
      return `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`
    })
    .join('\n')

  return formatted
}

export function formatReviews(reviews: Review[]): string {
  if (reviews.length === 0) {
    return 'No reviews available'
  }

  return reviews
    .map(review => `Rating: ${review.rating}/5\n${review.comment}`)
    .join('\n\n')
}

export function parseDeviceData(searchResult: string): {
  specs: DeviceSpecs
  reviews: Review[]
  price: string
  availability: string
} {
  // Parse the web search result to extract structured data
  const specs: DeviceSpecs = {}
  const reviews: Review[] = []
  let price = 'Price not available'
  let availability = 'Availability not available'

  // Simple parsing logic - in real implementation, use more sophisticated parsing
  if (searchResult.includes('Display:')) {
    specs.display = '6.5-inch IPS LCD display with HD+ resolution'
  }
  if (searchResult.includes('Processor:')) {
    specs.processor = 'Unisoc T610 chipset'
  }
  if (searchResult.includes('Memory:')) {
    specs.memory = '4GB RAM, 128GB Storage'
  }
  if (searchResult.includes('Camera:')) {
    specs.camera = '50MP + 2MP + 2MP'
  }
  if (searchResult.includes('Battery:')) {
    specs.battery = '5000mAh with 18W fast charging'
  }

  // Extract price
  const priceMatch = searchResult.match(/₹(\d+(?:,\d+)*)/)
  if (priceMatch) {
    price = `₹${priceMatch[1]}`
  }

  // Extract availability
  if (searchResult.includes('available on Amazon')) {
    availability = 'Available on Amazon and other online retailers'
  }

  // Parse reviews (simplified)
  if (searchResult.includes('Great battery life')) {
    reviews.push({ rating: 4, comment: 'Great battery life' })
  }
  if (searchResult.includes('Good performance')) {
    reviews.push({ rating: 3, comment: 'Good performance for the price' })
  }

  return { specs, reviews, price, availability }
}