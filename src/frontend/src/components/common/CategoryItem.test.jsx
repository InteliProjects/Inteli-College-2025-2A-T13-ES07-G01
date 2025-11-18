import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CategoryItem from './CategoryItem'

describe('CategoryItem', () => {
  it('renders category item with icon, label and count', () => {
    const mockProps = {
      icon: '📰',
      label: 'Notícias',
      count: 25
    }

    render(<CategoryItem {...mockProps} />)

    expect(screen.getByText('📰')).toBeInTheDocument()
    expect(screen.getByText('Notícias')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument()
  })

  it('renders with zero count', () => {
    const mockProps = {
      icon: '🏠',
      label: 'Casa',
      count: 0
    }

    render(<CategoryItem {...mockProps} />)

    expect(screen.getByText('🏠')).toBeInTheDocument()
    expect(screen.getByText('Casa')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('renders with string icon', () => {
    const mockProps = {
      icon: 'icon-string',
      label: 'Test Category',
      count: 100
    }

    render(<CategoryItem {...mockProps} />)

    expect(screen.getByText('icon-string')).toBeInTheDocument()
    expect(screen.getByText('Test Category')).toBeInTheDocument()
    expect(screen.getByText('100')).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    const mockProps = {
      icon: '🔍',
      label: 'Search',
      count: 5
    }

    render(<CategoryItem {...mockProps} />)

    // Just verify that the elements have classes (CSS modules will have hashed names)
    const categoryItem = screen.getByText('🔍').closest('div').parentElement
    expect(categoryItem).toHaveAttribute('class')
    expect(categoryItem.className).toContain('categoryItem')

    const categoryContent = screen.getByText('🔍').parentElement
    expect(categoryContent).toHaveAttribute('class')
    expect(categoryContent.className).toContain('categoryContent')

    const icon = screen.getByText('🔍')
    expect(icon).toHaveAttribute('class')
    expect(icon.className).toContain('categoryIcon')

    const label = screen.getByText('Search')
    expect(label).toHaveAttribute('class')
    expect(label.className).toContain('categoryLabel')

    const badge = screen.getByText('5')
    expect(badge).toHaveAttribute('class')
    expect(badge.className).toContain('categoryBadge')
  })
})