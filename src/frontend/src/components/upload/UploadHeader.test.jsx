import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import UploadHeader from './UploadHeader'

// Mock do SearchInput
vi.mock('../common/SearchInput', () => ({
  default: ({ placeholder, value, onChange, size, className }) => (
    <input
      data-testid="mock-search-input"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      data-size={size}
      className={className}
    />
  )
}))

describe('UploadHeader', () => {
  const defaultProps = {
    title: "Upload",
    onSignOut: vi.fn(),
    searchValue: "",
    onSearchChange: vi.fn(),
    onFilterClick: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders with default props', () => {
    render(<UploadHeader {...defaultProps} />)
    
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Upload')
    expect(screen.getByText('Sair')).toBeInTheDocument()
    expect(screen.getByTestId('mock-search-input')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /filtros/i })).toBeInTheDocument()
  })

  it('renders with custom title', () => {
    render(<UploadHeader {...defaultProps} title="Meus Arquivos" />)
    
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Meus Arquivos')
  })

  it('handles sign out click', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const signOutButton = screen.getByText('Sair')
    fireEvent.click(signOutButton)
    
    expect(defaultProps.onSignOut).toHaveBeenCalledTimes(1)
  })

  it('handles filter click', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const filterButton = screen.getByRole('button', { name: /filtros/i })
    fireEvent.click(filterButton)
    
    expect(defaultProps.onFilterClick).toHaveBeenCalledTimes(1)
  })

  it('passes correct props to SearchInput', () => {
    render(<UploadHeader {...defaultProps} searchValue="test query" />)
    
    const searchInput = screen.getByTestId('mock-search-input')
    expect(searchInput).toHaveAttribute('placeholder', 'Pesquisar...')
    expect(searchInput).toHaveValue('test query')
    expect(searchInput).toHaveAttribute('data-size', 'medium')
  })

  it('handles search input change', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const searchInput = screen.getByTestId('mock-search-input')
    fireEvent.change(searchInput, { target: { value: 'novo termo' } })
    
    expect(defaultProps.onSearchChange).toHaveBeenCalledWith('novo termo')
  })

  it('applies custom className', () => {
    render(<UploadHeader {...defaultProps} className="custom-header" />)
    
    const header = screen.getByRole('banner')
    expect(header.className).toContain('custom-header')
    expect(header.className).toContain('header')
  })

  it('has proper semantic structure', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const header = screen.getByRole('banner')
    expect(header).toBeInTheDocument()
    expect(header.tagName).toBe('HEADER')
    
    const title = screen.getByRole('heading', { level: 1 })
    expect(title).toBeInTheDocument()
  })

  it('filter button has proper accessibility attributes', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const filterButton = screen.getByRole('button', { name: /filtros/i })
    expect(filterButton).toHaveAttribute('title', 'Filtros')
    expect(filterButton).toHaveAttribute('aria-label', 'Filtros')
  })

  it('renders filter button with icon and text', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const filterButton = screen.getByRole('button', { name: /filtros/i })
    expect(filterButton).toHaveTextContent('Filtros')
    
    const filterIcon = screen.getByAltText('Filtros')
    expect(filterIcon).toBeInTheDocument()
    expect(filterIcon).toHaveAttribute('src', expect.stringContaining('filtro.png'))
  })

  it('applies correct CSS classes to elements', () => {
    render(<UploadHeader {...defaultProps} />)
    
    const header = screen.getByRole('banner')
    expect(header.className).toContain('header')
    
    const title = screen.getByRole('heading', { level: 1 })
    expect(title.className).toContain('title')
    
    const signOutButton = screen.getByText('Sair')
    expect(signOutButton.className).toContain('signOut')
    
    const searchInput = screen.getByTestId('mock-search-input')
    expect(searchInput.className).toContain('searchInput')
    
    const filterButton = screen.getByRole('button', { name: /filtros/i })
    expect(filterButton.className).toContain('filterBtn')
  })

  it('handles missing callbacks gracefully', () => {
    const propsWithoutCallbacks = {
      title: "Upload",
      searchValue: "",
    }
    
    render(<UploadHeader {...propsWithoutCallbacks} />)
    
    const signOutButton = screen.getByText('Sair')
    const filterButton = screen.getByRole('button', { name: /filtros/i })
    const searchInput = screen.getByTestId('mock-search-input')
    
    // Deve não quebrar quando callbacks não estão definidos
    expect(() => {
      fireEvent.click(signOutButton)
      fireEvent.click(filterButton)
      fireEvent.change(searchInput, { target: { value: 'test' } })
    }).not.toThrow()
  })

  it('renders with empty search value', () => {
    render(<UploadHeader {...defaultProps} searchValue="" />)
    
    const searchInput = screen.getByTestId('mock-search-input')
    expect(searchInput).toHaveValue('')
  })

  it('renders header structure with divider', () => {
    render(<UploadHeader {...defaultProps} />)
    
    // Verifica se a estrutura do header está presente
    const header = screen.getByRole('banner')
    const headerTop = header.querySelector('[class*="headerTop"]')
    const headerDivider = header.querySelector('[class*="headerDivider"]')
    const headerActions = header.querySelector('[class*="headerActions"]')
    
    expect(headerTop).toBeInTheDocument()
    expect(headerDivider).toBeInTheDocument()
    expect(headerActions).toBeInTheDocument()
  })
})