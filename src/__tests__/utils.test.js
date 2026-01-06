import { formatSpecs, formatReviews } from '../utils/dataUtils'

describe('Data Utils', () => {
  describe('formatSpecs', () => {
    test('should format specifications correctly', () => {
      const specs = {
        display: '6.5-inch IPS LCD',
        processor: 'Unisoc T610',
        memory: '4GB RAM, 128GB Storage',
        camera: '50MP + 2MP + 2MP',
        battery: '5000mAh'
      }
      const result = formatSpecs(specs)
      expect(result).toContain('Display: 6.5-inch IPS LCD')
      expect(result).toContain('Processor: Unisoc T610')
    })

    test('should handle empty specs', () => {
      const result = formatSpecs({})
      expect(result).toBe('')
    })
  })

  describe('formatReviews', () => {
    test('should format reviews correctly', () => {
      const reviews = [
        { rating: 4, comment: 'Great battery life' },
        { rating: 3, comment: 'Good performance' }
      ]
      const result = formatReviews(reviews)
      expect(result).toContain('Rating: 4/5')
      expect(result).toContain('Great battery life')
    })

    test('should handle empty reviews', () => {
      const result = formatReviews([])
      expect(result).toBe('No reviews available')
    })
  })
})