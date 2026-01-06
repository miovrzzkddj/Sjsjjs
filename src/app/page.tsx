'use client'

import { useState, useEffect } from 'react'
import SearchBar from '@/components/SearchBar'
import DeviceCard from '@/components/DeviceCard'
import { DeviceSpecs, Review } from '@/utils/dataUtils'

interface DeviceData {
  device: string
  specs: DeviceSpecs
  reviews: Review[]
  price: string
  availability: string
}

export default function Home() {
  const [deviceData, setDeviceData] = useState<DeviceData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchDeviceData = async (query: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/device?query=${encodeURIComponent(query)}`)
      if (!response.ok) {
        throw new Error('Failed to fetch device data')
      }
      const data = await response.json()
      setDeviceData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    // Load initial data
    fetchDeviceData('Realme C25 Y')
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 py-6 flex flex-col justify-center sm:py-12">
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-light-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <div className="divide-y divide-gray-200">
              <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                <h1 className="text-2xl font-bold text-center mb-8 text-gray-900">
                  Realme C25 Y Research Agent
                </h1>

                <SearchBar onSearch={fetchDeviceData} isLoading={isLoading} />

                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}

                {isLoading && (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Searching...</p>
                  </div>
                )}

                {deviceData && !isLoading && (
                  <DeviceCard
                    device={deviceData.device}
                    specs={deviceData.specs}
                    reviews={deviceData.reviews}
                    price={deviceData.price}
                    availability={deviceData.availability}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}