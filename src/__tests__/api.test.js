import { GET } from '../app/api/device/route'

describe('Device API Route', () => {
  test('should return device information', async () => {
    const request = new Request('http://localhost:3000/api/device')
    const response = await GET(request)

    expect(response.status).toBe(200)
    const data = await response.json()

    expect(data).toHaveProperty('device', 'Realme C25 Y')
    expect(data).toHaveProperty('specs')
    expect(data).toHaveProperty('reviews')
    expect(data).toHaveProperty('price')
    expect(data).toHaveProperty('availability')
  })

  test('should handle query parameter', async () => {
    const request = new Request('http://localhost:3000/api/device?query=Realme C25 Y specs')
    const response = await GET(request)

    expect(response.status).toBe(200)
    const data = await response.json()
    expect(data.device).toBe('Realme C25 Y')
  })
})