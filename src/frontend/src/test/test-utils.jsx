import { render } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { vi } from 'vitest'

// Custom render function that includes providers
export function renderWithProviders(ui, options = {}) {
  const { initialEntries = ['/'], ...renderOptions } = options

  function Wrapper({ children }) {
    return (
      <BrowserRouter>
        {children}
      </BrowserRouter>
    )
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}

// Mock functions commonly used in tests
export const mockProps = {
  onClick: vi.fn(),
  onChange: vi.fn(),
  onSubmit: vi.fn(),
  onSearch: vi.fn(),
  onClear: vi.fn(),
  onPageChange: vi.fn(),
  onFiltersChange: vi.fn(),
}

// Common test data
export const mockNewsData = {
  image: 'https://example.com/news-image.jpg',
  title: 'Test News Title',
  description: 'Test news description',
  date: '22 de setembro, 2025'
}

export const mockFilters = [
  {
    key: 'category',
    label: 'Categoria',
    options: [
      { value: 'tech', label: 'Tecnologia' },
      { value: 'sports', label: 'Esportes' },
      { value: 'business', label: 'Negócios' }
    ]
  }
]

// Helper to wait for element to appear/disappear
export const waitForElementToBeRemoved = async (element) => {
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!document.contains(element)) {
        observer.disconnect()
        resolve()
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })
  })
}

// Helper to simulate image load error
export const simulateImageError = (image) => {
  const errorEvent = new Event('error')
  image.dispatchEvent(errorEvent)
}

export * from '@testing-library/react'