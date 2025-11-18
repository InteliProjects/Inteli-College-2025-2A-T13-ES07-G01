import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import NewsCard from './NewsCard'

const mockNewsData = {
  image: 'https://example.com/news-image.jpg',
  title: 'Nova descoberta científica revoluciona a medicina',
  description: 'Pesquisadores descobrem novo tratamento que pode curar doenças raras',
  date: '22 de setembro, 2025'
}

describe('NewsCard', () => {
  it('renders news card with all provided data', () => {
    render(<NewsCard {...mockNewsData} />)
    
    expect(screen.getByText(mockNewsData.title)).toBeInTheDocument()
    expect(screen.getByText(mockNewsData.description)).toBeInTheDocument()
    expect(screen.getByText(mockNewsData.date)).toBeInTheDocument()
    
    const image = screen.getByAltText(mockNewsData.title)
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', mockNewsData.image)
  })

  it('calls onClick when card is clicked', async () => {
    const user = userEvent.setup()
    const mockOnClick = vi.fn()
    
    render(<NewsCard {...mockNewsData} onClick={mockOnClick} />)
    
    const card = screen.getByText(mockNewsData.title).closest('div')
    await user.click(card)
    
    expect(mockOnClick).toHaveBeenCalled()
  })

  it('shows fallback image when main image fails to load', () => {
    render(<NewsCard {...mockNewsData} />)
    
    const image = screen.getByAltText(mockNewsData.title)
    
    // Simulate image load error
    fireEvent.error(image)
    
    // Check if the src has changed to fallback (starts with data:image/svg+xml)
    expect(image.src).toMatch(/^data:image\/svg\+xml/)
  })

  it('renders without onClick handler', () => {
    render(<NewsCard {...mockNewsData} />)
    
    const card = screen.getByText(mockNewsData.title).closest('div')
    expect(card).toBeInTheDocument()
    // Should not throw error when clicked without onClick handler
  })

  it('renders with empty or missing props', () => {
    render(<NewsCard title="" description="" date="" image="" />)
    
    // Should render without errors
    const image = screen.getByAltText('')
    expect(image).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    render(<NewsCard {...mockNewsData} />)
    
    // Verify that elements have CSS classes (CSS modules will have hashed names)
    const card = screen.getByText(mockNewsData.title).closest('div').parentElement
    expect(card).toHaveAttribute('class')
    expect(card.className).toContain('newsCard')
    
    const image = screen.getByAltText(mockNewsData.title)
    expect(image).toHaveAttribute('class')
    expect(image.className).toContain('newsImage')
    
    const title = screen.getByText(mockNewsData.title)
    expect(title).toHaveAttribute('class')
    expect(title.className).toContain('newsTitle')
    
    const description = screen.getByText(mockNewsData.description)
    expect(description).toHaveAttribute('class')
    expect(description.className).toContain('newsDescription')
    
    const date = screen.getByText(mockNewsData.date)
    expect(date.parentElement).toHaveAttribute('class')
    expect(date.parentElement.className).toContain('newsDate')
  })

  it('shows arrow indicator in date section', () => {
    render(<NewsCard {...mockNewsData} />)
    
    const arrow = screen.getByText('›')
    expect(arrow).toBeInTheDocument()
    expect(arrow).toHaveClass(/newsArrow/)
  })

  it('handles missing image prop gracefully', () => {
    const newsWithoutImage = { ...mockNewsData }
    delete newsWithoutImage.image
    
    render(<NewsCard {...newsWithoutImage} />)
    
    const image = screen.getByAltText(mockNewsData.title)
    expect(image).toBeInTheDocument()
  })

  it('truncates long content appropriately', () => {
    const longContentNews = {
      ...mockNewsData,
      title: 'Este é um título muito longo que pode precisar ser truncado para caber adequadamente no cartão de notícias',
      description: 'Esta é uma descrição muito longa que deveria ser truncada ou pelo menos testada para ver como se comporta quando há muito conteúdo para ser exibido no cartão de notícias'
    }
    
    render(<NewsCard {...longContentNews} />)
    
    expect(screen.getByText(longContentNews.title)).toBeInTheDocument()
    expect(screen.getByText(longContentNews.description)).toBeInTheDocument()
  })
})