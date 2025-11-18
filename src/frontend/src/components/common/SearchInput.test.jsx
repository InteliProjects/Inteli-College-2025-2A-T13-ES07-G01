import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import SearchInput from './SearchInput'

describe('SearchInput', () => {
  it('renders with default props', () => {
    render(<SearchInput />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    expect(input).toBeInTheDocument()
    expect(input).not.toBeDisabled()
    expect(input).toHaveValue('')
  })

  it('renders with custom placeholder', () => {
    render(<SearchInput placeholder="Buscar produtos..." />)
    
    const input = screen.getByPlaceholderText('Buscar produtos...')
    expect(input).toBeInTheDocument()
  })

  it('shows initial value when provided', () => {
    render(<SearchInput value="test value" />)
    
    const input = screen.getByDisplayValue('test value')
    expect(input).toBeInTheDocument()
  })

  it('calls onChange when typing', async () => {
    const user = userEvent.setup()
    const mockOnChange = vi.fn()
    
    render(<SearchInput onChange={mockOnChange} />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    await user.type(input, 'test')
    
    expect(mockOnChange).toHaveBeenCalledTimes(4) // one for each character
    expect(mockOnChange).toHaveBeenLastCalledWith('test')
  })

  it('calls onSearch when Enter key is pressed', async () => {
    const user = userEvent.setup()
    const mockOnSearch = vi.fn()
    
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    await user.type(input, 'search term')
    await user.keyboard('{Enter}')
    
    expect(mockOnSearch).toHaveBeenCalledWith('search term')
  })

  it('calls onSearch when search button is clicked', async () => {
    const user = userEvent.setup()
    const mockOnSearch = vi.fn()
    
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    await user.type(input, 'search term')
    
    const buttons = screen.getAllByRole('button')
    const searchButton = buttons[0] // First button is search
    await user.click(searchButton)
    
    expect(mockOnSearch).toHaveBeenCalledWith('search term')
  })

  it('shows clear button when there is text and clears on click', async () => {
    const user = userEvent.setup()
    const mockOnClear = vi.fn()
    const mockOnChange = vi.fn()
    
    render(<SearchInput onClear={mockOnClear} onChange={mockOnChange} />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    await user.type(input, 'test')
    
    // Clear button should appear (second button after search)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
    const clearButton = buttons[1] // Second button is clear
    
    await user.click(clearButton)
    
    expect(mockOnClear).toHaveBeenCalled()
    expect(mockOnChange).toHaveBeenLastCalledWith('')
  })

  it('does not show clear button when showClearButton is false', async () => {
    const user = userEvent.setup()
    
    render(<SearchInput showClearButton={false} />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    await user.type(input, 'test')
    
    // Should only have search button, not clear button
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(1)
  })

  it('is disabled when disabled prop is true', () => {
    render(<SearchInput disabled={true} />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    expect(input).toBeDisabled()
    
    const searchButton = screen.getByRole('button')
    expect(searchButton).toBeDisabled()
  })

  it('applies different size classes', () => {
    const { rerender } = render(<SearchInput size="small" />)
    let container = screen.getByPlaceholderText('Pesquisar...').closest('div')
    expect(container).toHaveClass(/searchInputSmall/)
    
    rerender(<SearchInput size="medium" />)
    container = screen.getByPlaceholderText('Pesquisar...').closest('div')
    expect(container).toHaveClass(/searchInputMedium/)
    
    rerender(<SearchInput size="large" />)
    container = screen.getByPlaceholderText('Pesquisar...').closest('div')
    expect(container).toHaveClass(/searchInputLarge/)
  })

  it('applies custom className', () => {
    render(<SearchInput className="custom-class" />)
    
    const container = screen.getByPlaceholderText('Pesquisar...').closest('div')
    expect(container).toHaveClass('custom-class')
  })

  it('applies focus styles when focused', async () => {
    const user = userEvent.setup()
    
    render(<SearchInput />)
    
    const input = screen.getByPlaceholderText('Pesquisar...')
    const container = input.closest('div')
    
    await user.click(input)
    expect(container).toHaveClass(/searchFocused/)
    
    await user.tab()
    expect(container).not.toHaveClass(/searchFocused/)
  })
})