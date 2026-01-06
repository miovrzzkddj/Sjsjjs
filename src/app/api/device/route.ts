import { NextRequest, NextResponse } from 'next/server'
import { parseDeviceData } from '@/utils/dataUtils'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('query') || 'Realme C25 Y smartphone'

    // In a real implementation, this would call web_search tool
    // For now, we'll use mock data based on our research
    const mockSearchResult = `
      Display: 6.5-inch IPS LCD display with HD+ resolution
      Processor: Unisoc T610 chipset
      Memory: 4GB RAM, 128GB Storage
      Camera: 50MP + 2MP + 2MP
      Battery: 5000mAh with 18W fast charging
      Price: ₹8,490
      Available on Amazon
      Reviews: Great battery life, Good performance for the price
    `

    const { specs, reviews, price, availability } = parseDeviceData(mockSearchResult)

    return NextResponse.json({
      device: 'Realme C25 Y',
      specs,
      reviews,
      price,
      availability,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching device data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch device information' },
      { status: 500 }
    )
  }
}