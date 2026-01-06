import { render, screen, fireEvent } from '@testing-library/react'
import DeviceCard from '../components/DeviceCard'
import SearchBar from '../components/SearchBar'

describe('Components', () => {
  describe('DeviceCard', () => {
    const mockProps = {
      device: 'Realme C25 Y',
      specs: {
        display: '6.5-inch IPS LCD',
        processor: 'Unisoc T610'
      },
      reviews: [
        { rating: 4, comment: 'Great battery life' }
      ],
      price: '₹8,490',
      availability: 'Available on Amazon'
    }

    test('renders device information correctly', () => {
      render(<DeviceCard {...mockProps} />)

      expect(screen.getByText('Realme C25 Y')).toBeInTheDocument()
      expect(screen.getByText('₹8,490')).toBeInTheDocument()
      expect(screen.getByText('Available on Amazon')).toBeInTheDocument()
      expect(screen.getByText('Display: 6.5-inch IPS LCD')).toBeInTheDocument()
      expect(screen.getByText('Rating: 4/5')).toBeInTheDocument()
    })
  })

  describe('SearchBar', () => {
    const mockOnSearch = jest.fn()

    test('renders search input and button', () => {
      render(<SearchBar onSearch={mockOnSearch} isLoading={false} />)

      expect(screen.getByPlaceholderText('Search for Realme C25 Y...')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
    })

    test('calls onSearch when form is submitted', () => {
      render(<SearchBar onSearch={mockOnSearch} isLoading={false} />)

      const input = screen.getByPlaceholderText('Search for Realme C25 Y...')
      const button = screen.getByRole('button', { name: 'Search' })

      fireEvent.change(input, { target: { value: 'Realme C25 Y specs' } })
      fireEvent.click(button)

      expect(mockOnSearch).toHaveBeenCalledWith('Realme C25 Y specs')
    })

    test('shows loading state', () => {
      render(<SearchBar onSearch={mockOnSearch} isLoading={true} />)

      expect(screen.getByRole('button', { name: 'Searching...' })).toBeInTheDocument()
      expect(screen.getByRole('button')).toBeDisabled()
    })
  })
})