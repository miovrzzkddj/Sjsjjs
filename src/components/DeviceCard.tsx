'use client'

import { DeviceSpecs, Review } from '@/utils/dataUtils'

interface DeviceCardProps {
  device: string
  specs: DeviceSpecs
  reviews: Review[]
  price: string
  availability: string
}

export default function DeviceCard({
  device,
  specs,
  reviews,
  price,
  availability
}: DeviceCardProps) {
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
      <div className="md:flex">
        <div className="p-8 w-full">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            {device}
          </div>
          <h2 className="block mt-1 text-lg leading-tight font-medium text-black">
            Realme C25 Y Smartphone
          </h2>
          <p className="mt-2 text-gray-500">{price}</p>
          <p className="mt-1 text-gray-600">{availability}</p>

          <div className="mt-4">
            <h3 className="text-md font-semibold text-gray-900">Specifications</h3>
            <div className="mt-2 text-sm text-gray-600">
              {Object.entries(specs).map(([key, value]) => (
                <p key={key} className="mb-1">
                  <span className="font-medium capitalize">{key}:</span>{' '}
                  {Array.isArray(value) ? value.join(', ') : value}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-md font-semibold text-gray-900">Reviews</h3>
            <div className="mt-2 space-y-2">
              {reviews.length > 0 ? (
                reviews.map((review, index) => (
                  <div key={index} className="border-l-4 border-indigo-500 pl-4">
                    <p className="text-sm font-medium text-gray-900">
                      Rating: {review.rating}/5
                    </p>
                    <p className="text-sm text-gray-600">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-600">No reviews available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}