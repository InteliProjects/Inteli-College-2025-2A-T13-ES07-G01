import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import Pagination from './Pagination'

describe('Pagination', () => {
  const mockOnPageChange = vi.fn()

  beforeEach(() => {
    mockOnPageChange.mockClear()
  })

  it('renders pagination with basic props', () => {
    render(
      <Pagination 
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('Anterior')).toBeInTheDocument()
    expect(screen.getByText('Próximo')).toBeInTheDocument()
  })

  it('calls onPageChange when page number is clicked', async () => {
    const user = userEvent.setup()
    
    render(
      <Pagination 
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    const page3Button = screen.getByText('3')
    await user.click(page3Button)
    
    expect(mockOnPageChange).toHaveBeenCalledWith(3)
  })

  it('calls onPageChange when next button is clicked', async () => {
    const user = userEvent.setup()
    
    render(
      <Pagination 
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    const nextButton = screen.getByText('Próximo')
    await user.click(nextButton)
    
    expect(mockOnPageChange).toHaveBeenCalledWith(3)
  })

  it('calls onPageChange when previous button is clicked', async () => {
    const user = userEvent.setup()
    
    render(
      <Pagination 
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    const prevButton = screen.getByText('Anterior')
    await user.click(prevButton)
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2)
  })

  it('does not call onPageChange when current page is clicked', async () => {
    const user = userEvent.setup()
    
    render(
      <Pagination 
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    const currentPageButton = screen.getByText('3')
    await user.click(currentPageButton)
    
    expect(mockOnPageChange).not.toHaveBeenCalled()
  })

  it('disables previous button on first page', () => {
    render(
      <Pagination 
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    const prevButton = screen.getByText('Anterior').closest('button')
    expect(prevButton).toBeDisabled()
  })

  it('disables next button on last page', () => {
    render(
      <Pagination 
        currentPage={5}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    const nextButton = screen.getByText('Próximo').closest('button')
    expect(nextButton).toBeDisabled()
  })

  it('shows first and last buttons when showFirstLast is true', async () => {
    const user = userEvent.setup()
    
    render(
      <Pagination 
        currentPage={3}
        totalPages={10}
        onPageChange={mockOnPageChange}
        showFirstLast={true}
      />
    )
    
    expect(screen.getByText('Primeira')).toBeInTheDocument()
    expect(screen.getByText('Última')).toBeInTheDocument()
    
    const firstButton = screen.getByText('Primeira')
    await user.click(firstButton)
    expect(mockOnPageChange).toHaveBeenCalledWith(1)
    
    const lastButton = screen.getByText('Última')
    await user.click(lastButton)
    expect(mockOnPageChange).toHaveBeenCalledWith(10)
  })

  it('does not show prev/next buttons when showPrevNext is false', () => {
    render(
      <Pagination 
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
        showPrevNext={false}
      />
    )
    
    expect(screen.queryByText('Anterior')).not.toBeInTheDocument()
    expect(screen.queryByText('Próximo')).not.toBeInTheDocument()
  })

  it('is completely disabled when disabled prop is true', async () => {
    const user = userEvent.setup()
    
    render(
      <Pagination 
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
        disabled={true}
      />
    )
    
    const buttons = screen.getAllByRole('button')
    buttons.forEach(button => {
      expect(button).toBeDisabled()
    })
    
    const page4Button = screen.getByText('4')
    await user.click(page4Button)
    
    expect(mockOnPageChange).not.toHaveBeenCalled()
  })

  it('applies custom className', () => {
    render(
      <Pagination 
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
        className="custom-pagination"
      />
    )
    
    const paginationContainer = screen.getByText('1').closest('div').parentElement
    expect(paginationContainer).toHaveClass('custom-pagination')
  })

  it('uses custom text for prev/next buttons', () => {
    render(
      <Pagination 
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
        prevText="Voltar"
        nextText="Avançar"
      />
    )
    
    expect(screen.getByText('Voltar')).toBeInTheDocument()
    expect(screen.getByText('Avançar')).toBeInTheDocument()
  })

  it('handles single page correctly', () => {
    render(
      <Pagination 
        currentPage={1}
        totalPages={1}
        onPageChange={mockOnPageChange}
      />
    )
    
    // Check if pagination is rendered (might be empty or minimal for single page)
    const prevButton = screen.queryByText('Anterior')
    const nextButton = screen.queryByText('Próximo')
    
    if (prevButton) {
      expect(prevButton.closest('button')).toBeDisabled()
    }
    if (nextButton) {
      expect(nextButton.closest('button')).toBeDisabled()
    }
  })

  it('validates currentPage bounds', () => {
    // Test currentPage less than 1
    const { rerender } = render(
      <Pagination 
        currentPage={0}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    expect(screen.getByText('1')).toBeInTheDocument()
    
    // Test currentPage greater than totalPages
    rerender(
      <Pagination 
        currentPage={10}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    )
    
    expect(screen.getByText('5')).toBeInTheDocument()
  })
})