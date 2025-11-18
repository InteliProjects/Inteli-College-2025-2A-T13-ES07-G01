import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import DashboardPage from './Dashboard'
import { AuthProvider } from '../../contexts/AuthContext'
// Mock Amplify Auth signOut
import { act } from 'react-dom/test-utils'
vi.mock('@aws-amplify/auth', () => ({
  signOut: vi.fn().mockResolvedValue({}),
}))

// Mock do react-router-dom
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    BrowserRouter: ({ children }) => <div>{children}</div>
  }
})

// Mock dos componentes filhos
vi.mock('../common/Sidebar', () => ({
  default: ({ isOpen, activeItem, menuItems, onToggle, onCollapse }) => (
    <div 
      data-testid="mock-sidebar"
      data-is-open={isOpen}
      data-active-item={activeItem}
    >
      {menuItems.map(item => (
        <button 
          key={item.id}
          onClick={item.onClick}
          data-testid={`menu-${item.id}`}
        >
          {item.label}
        </button>
      ))}
      <button onClick={() => onToggle(!isOpen)}>Toggle</button>
      <button onClick={() => onCollapse(true)}>Collapse</button>
    </div>
  )
}))

vi.mock('../common/Header', () => ({
  default: ({ title, sidebarOpen, sidebarCollapsed, onLogout }) => (
    <div 
      data-testid="mock-header"
      data-title={title}
      data-sidebar-open={sidebarOpen}
      data-sidebar-collapsed={sidebarCollapsed}
    >
      <button onClick={onLogout} data-testid="logout-btn">Logout</button>
    </div>
  )
}))

vi.mock('../common/SearchInput', () => ({
  default: ({ placeholder, value, onChange }) => (
    <input
      data-testid="mock-search-input"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}))

vi.mock('../common/FilterButton', () => ({
  default: ({ label, filters, selectedFilters, onFiltersChange, showCount, multiSelect, clearable, size, variant }) => (
    <button 
      data-testid="mock-filter-button"
      data-label={label}
      data-show-count={showCount}
      data-multi-select={multiSelect}
      data-clearable={clearable}
      data-size={size}
      data-variant={variant}
      onClick={() => onFiltersChange({ status: 'open' })}
    >
      {label}
    </button>
  )
}))

vi.mock('../dashboard/DashboardCard', () => ({
  default: ({ title, children }) => (
    <div data-testid="mock-dashboard-card" data-title={title}>
      <h3>{title}</h3>
      {children}
    </div>
  )
}))

describe('DashboardPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mock('@aws-amplify/auth', () => ({
      Auth: {
        signOut: vi.fn().mockResolvedValue({}),
      },
    }))
  })

  it('renders dashboard page correctly', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    expect(screen.getByTestId('mock-sidebar')).toBeInTheDocument()
    expect(screen.getByTestId('mock-header')).toBeInTheDocument()
    expect(screen.getByTestId('mock-search-input')).toBeInTheDocument()
    expect(screen.getByTestId('mock-filter-button')).toBeInTheDocument()
  })

  it('renders all dashboard cards', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const dashboardCards = screen.getAllByTestId('mock-dashboard-card')
    expect(dashboardCards).toHaveLength(4)
    
    expect(screen.getByText('Tendência de Qualidade')).toBeInTheDocument()
    expect(screen.getByText('Critérios de Qualidade')).toBeInTheDocument()
    expect(screen.getByText('Performance por Atendente')).toBeInTheDocument()
    expect(screen.getByText('Análise de Sentimento')).toBeInTheDocument()
  })

  it('handles navigation correctly', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    // Test navigation to atendimentos
    const atendimentosButton = screen.getByTestId('menu-atendimentos')
    fireEvent.click(atendimentosButton)
    expect(mockNavigate).toHaveBeenCalledWith('/atendimentos')
    
    // Test navigation to noticias
    const noticiasButton = screen.getByTestId('menu-noticias')
    fireEvent.click(noticiasButton)
    expect(mockNavigate).toHaveBeenCalledWith('/noticias')
    
    // Test navigation to upload
    const uploadButton = screen.getByTestId('menu-upload')
    fireEvent.click(uploadButton)
    expect(mockNavigate).toHaveBeenCalledWith('/upload')
  })

  it('handles logout correctly', async () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    const logoutButton = screen.getByTestId('logout-btn')
    await act(async () => {
      fireEvent.click(logoutButton)
    })
    expect(mockNavigate).toHaveBeenCalledWith('/login')
  })

  it('handles search input change', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const searchInput = screen.getByTestId('mock-search-input')
    fireEvent.change(searchInput, { target: { value: 'test search' } })
    
    expect(searchInput.value).toBe('test search')
  })

  it('handles filter changes', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const filterButton = screen.getByTestId('mock-filter-button')
    fireEvent.click(filterButton)
    
    // A mudança de filtros foi simulada no mock
    expect(filterButton).toBeInTheDocument()
  })

  it('configures sidebar correctly', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const sidebar = screen.getByTestId('mock-sidebar')
    expect(sidebar).toHaveAttribute('data-is-open', 'true')
    expect(sidebar).toHaveAttribute('data-active-item', 'dashboard')
  })

  it('configures header correctly', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const header = screen.getByTestId('mock-header')
    expect(header).toHaveAttribute('data-title', 'Dashboard')
    expect(header).toHaveAttribute('data-sidebar-open', 'true')
    expect(header).toHaveAttribute('data-sidebar-collapsed', 'false')
  })

  it('configures search input correctly', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const searchInput = screen.getByTestId('mock-search-input')
    expect(searchInput).toHaveAttribute('placeholder', 'Pesquisar...')
    expect(searchInput.value).toBe('')
  })

  it('configures filter button correctly', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const filterButton = screen.getByTestId('mock-filter-button')
    expect(filterButton).toHaveAttribute('data-label', 'Filtros')
    expect(filterButton).toHaveAttribute('data-show-count', 'true')
    expect(filterButton).toHaveAttribute('data-multi-select', 'true')
    expect(filterButton).toHaveAttribute('data-clearable', 'true')
    expect(filterButton).toHaveAttribute('data-size', 'medium')
    expect(filterButton).toHaveAttribute('data-variant', 'default')
  })

  it('handles sidebar toggle', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const toggleButton = screen.getByText('Toggle')
    fireEvent.click(toggleButton)
    
    // Deve funcionar sem erros
    expect(toggleButton).toBeInTheDocument()
  })

  it('handles sidebar collapse', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    
    const collapseButton = screen.getByText('Collapse')
    fireEvent.click(collapseButton)
    
    // Deve funcionar sem erros
    expect(collapseButton).toBeInTheDocument()
  })

  it('renders main content area', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    const mainContent = screen.getByRole('main')
    expect(mainContent).toBeInTheDocument()
    expect(mainContent).toHaveStyle({
      backgroundColor: '#f9fafb',
      minHeight: 'calc(100vh - 100px)'
    })
  })

  it('has proper menu items structure', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    expect(screen.getByTestId('menu-dashboard')).toHaveTextContent('Dashboard')
    expect(screen.getByTestId('menu-atendimentos')).toHaveTextContent('Atendimentos')
    expect(screen.getByTestId('menu-noticias')).toHaveTextContent('Notícias')
    expect(screen.getByTestId('menu-upload')).toHaveTextContent('Upload')
  })

  it('renders with proper layout structure', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </AuthProvider>
    )
    // Verifica se a estrutura de layout básica existe
    expect(screen.getByTestId('mock-sidebar')).toBeInTheDocument()
    expect(screen.getByTestId('mock-header')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getAllByTestId('mock-dashboard-card')).toHaveLength(4)
  })
})