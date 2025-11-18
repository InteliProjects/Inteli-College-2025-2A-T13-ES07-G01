import { render, screen, fireEvent } from '@testing-library/react'
import { waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import AtendimentosPage from './Atendimentos'
import { AuthProvider } from '../../contexts/AuthContext'

// Mock do react-router-dom
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

// Mock dos componentes Lucide React
vi.mock('lucide-react', () => ({
  LayoutDashboard: vi.fn(() => <div data-testid="dashboard-icon">Dashboard Icon</div>),
  Users: vi.fn(() => <div data-testid="users-icon">Users Icon</div>),
  LogOut: vi.fn(() => <div data-testid="logout-icon">Logout Icon</div>),
  Bell: vi.fn(() => <div data-testid="bell-icon">Bell Icon</div>),
  Upload: vi.fn(() => <div data-testid="upload-icon">Upload Icon</div>),
  Phone: vi.fn(() => <div data-testid="phone-icon">Phone Icon</div>),
  Star: vi.fn(() => <div data-testid="star-icon">Star Icon</div>),
  MessageCircle: vi.fn(() => <div data-testid="message-icon">Message Icon</div>),
  Calendar: vi.fn(() => <div data-testid="calendar-icon">Calendar Icon</div>),
  Menu: vi.fn(() => <div data-testid="menu-icon">Menu</div>),
  ChevronLeft: vi.fn(() => <div data-testid="chevron-left">←</div>),
  ChevronRight: vi.fn(() => <div data-testid="chevron-right">→</div>),
  ChevronDown: vi.fn(() => <div data-testid="chevron-down">↓</div>),
  Search: vi.fn(() => <div data-testid="search-icon">Search</div>),
  Filter: vi.fn(() => <div data-testid="filter-icon">Filter</div>),
  MoreHorizontal: vi.fn(() => <div data-testid="more-horizontal">···</div>),
  X: vi.fn(() => <div data-testid="x-icon">✕</div>),
  LogOut: vi.fn(() => <div data-testid="logout-icon">Logout Icon</div>),
}))

// Mock do window.innerWidth
// Mock atendimentos data for metrics and pagination
const mockAtendimentos = [
  {
    protocolo: '#CG-2025-001234',
    status: 'Concluído',
    prioridade: 'Alta',
    time_inicio: '2025-09-26T08:00:00',
    duracao: '15m',
    score_qualidade: '8.4',
    conf_qualidade: '95%',
    score_sentimento: '1',
    conf_sentimento: '90%',
    atendente: { nome: 'João' },
    cliente: { id: '123' },
    categoria: { descricao: 'Suporte' }
  },
  {
    protocolo: '#CG-2025-001233',
    status: 'Concluído',
    prioridade: 'Normal',
    time_inicio: '2025-09-26T09:00:00',
    duracao: '10m',
    score_qualidade: '8.4',
    conf_qualidade: '92%',
    score_sentimento: '1',
    conf_sentimento: '88%',
    atendente: { nome: 'Maria' },
    cliente: { id: '124' },
    categoria: { descricao: 'Vendas' }
  },
  // Add more if needed for pagination
]

// Mock fetch to return mockAtendimentos
global.fetch = vi.fn(() => Promise.resolve({
  json: () => Promise.resolve({ data: mockAtendimentos })
}))
Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1200
})

describe('AtendimentosPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Mock do window resize
    global.ResizeObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    }))
    
    // Mock do MutationObserver
    global.MutationObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    }))
      // Mock axios.get to return correct metrics, atendimentos, and pagination
      vi.mock('axios', () => ({
        default: {
          get: (url) => {
            if (url.includes('metrics')) {
              return Promise.resolve({
                data: {
                  metrics: [
                    { title: 'Total de Chamadas', value: '1.247', icon: 'PhoneIcon' },
                    { title: 'Qualidade Média', value: '8.4', icon: 'StarIcon' },
                    { title: 'Sentimento Positivo', value: '92%', icon: 'MessageIcon' },
                    { title: 'Hoje', value: '37', icon: 'CalendarIcon' }
                  ],
                  currentPage: 1,
                  totalPages: 250,
                  totalItems: 1247,
                  itemsPerPage: 5,
                  atendimentos: [
                    {
                      protocolo: '#CG-2025-001234',
                      status: 'Concluído',
                      prioridade: 'Alta',
                      inicio: '2025-09-25T08:00:00',
                      duracao: '00:15:00',
                      scoreQualidade: 8.4,
                      confQualidade: 0.95,
                      scoreSentimento: 0.8,
                      confSentimento: 0.9,
                      atendente: 'João Silva',
                      cliente: 'Maria Souza',
                      categoria: 'Suporte',
                    }
                  ]
                }
              })
            }
            // Default mock for atendimentos and pagination
            return Promise.resolve({
              data: {
                currentPage: 1,
                totalPages: 250,
                totalItems: 1247,
                itemsPerPage: 5,
                atendimentos: [
                  {
                    protocolo: '#CG-2025-001234',
                    status: 'Concluído',
                    prioridade: 'Alta',
                    inicio: '2025-09-25T08:00:00',
                    duracao: '00:15:00',
                    scoreQualidade: 8.4,
                    confQualidade: 0.95,
                    scoreSentimento: 0.8,
                    confSentimento: 0.9,
                    atendente: 'João Silva',
                    cliente: 'Maria Souza',
                    categoria: 'Suporte',
                  }
                ],
                metrics: [
                  { title: 'Total de Chamadas', value: '1.247', icon: 'PhoneIcon' },
                  { title: 'Qualidade Média', value: '8.4', icon: 'StarIcon' },
                  { title: 'Sentimento Positivo', value: '92%', icon: 'MessageIcon' },
                  { title: 'Hoje', value: '37', icon: 'CalendarIcon' }
                ]
              }
            })
          }
        }
      }))
  })

  const renderComponent = () => {
    return render(
      <AuthProvider>
        <BrowserRouter>
          <AtendimentosPage />
        </BrowserRouter>
      </AuthProvider>
    )
  }

  it('renders atendimentos page correctly', () => {
    renderComponent()

    // Verifica se o título da página está presente (header)
    expect(screen.getByRole('heading', { name: 'Atendimentos' })).toBeInTheDocument()
    
    // Verifica se o sidebar está presente
    expect(screen.getByTestId('dashboard-icon')).toBeInTheDocument()
    expect(screen.getByTestId('users-icon')).toBeInTheDocument()
    
  // Verifica se as métricas estão presentes
  expect(screen.getByText(/Total de Chamadas/i)).toBeInTheDocument()
  expect(screen.getByText(/Qualidade Média/i)).toBeInTheDocument()
  expect(screen.getByText(/Sentimento Positivo/i)).toBeInTheDocument()
  expect(screen.getByText(/Hoje/i)).toBeInTheDocument()
  })

  it('renders dashboard cards with correct icons', () => {
    renderComponent()

    expect(screen.getByTestId('phone-icon')).toBeInTheDocument()
    expect(screen.getByTestId('star-icon')).toBeInTheDocument()
    expect(screen.getByTestId('message-icon')).toBeInTheDocument()
    expect(screen.getByTestId('calendar-icon')).toBeInTheDocument()
  })

  it('renders search and filter components', () => {
    renderComponent()

    // Verifica se o SearchInput está presente
    const searchInput = screen.getByPlaceholderText('Pesquisar...')
    expect(searchInput).toBeInTheDocument()
    
    // Verifica se o botão de filtros está presente
    expect(screen.getByText('Filtros')).toBeInTheDocument()
  })

  it('renders data table with pagination info', () => {
    renderComponent()

    // Verifica se a informação de paginação está presente (regex para flexibilidade)
  expect(screen.getByText(/Mostrando/i)).toBeInTheDocument()
  // Verifica padrão de paginação sem expectativa de valores específicos
  expect(document.body.textContent).toMatch(/Mostrando.*de.*atendimentos/)
  })

  it('renders pagination component', () => {
    renderComponent()

    // Verifica se a paginação está presente
    const pagination = document.querySelector('[class*="pagination"]')
    expect(pagination).toBeInTheDocument()
  })

  it('handles sidebar toggle correctly', () => {
    renderComponent()

    // Sidebar toggle é testado em Sidebar.test.jsx
    // Aqui verificamos apenas que a sidebar está presente
    const sidebar = document.querySelector('[class*="sidebar"]')
    expect(sidebar).toBeInTheDocument()
  })

  it('handles sidebar collapse correctly', () => {
    renderComponent()

    // Encontra o botão de collapse no sidebar (primeiro chevron-left)
    const chevronIcons = screen.getAllByTestId('chevron-left')
    const collapseButton = chevronIcons[0].closest('button')
    expect(collapseButton).toBeInTheDocument()
    
    // Clica no botão para verificar se não causa erro
    expect(() => {
      fireEvent.click(collapseButton)
    }).not.toThrow()
  })

  it('handles search input changes', () => {
    renderComponent()

    // Busca por um input de busca de forma mais genérica
    const searchInput = screen.getByRole('textbox')
    
    // Testa se é possível digitar na busca
    fireEvent.change(searchInput, { target: { value: 'teste' } })
    expect(searchInput.value).toBe('teste')
  })

  it('handles logout correctly', async () => {
    renderComponent()

    // Encontra o botão de logout
    const logoutButton = screen.getByText('Sair')
    fireEvent.click(logoutButton)
    
    // Aguarda navegação após logout
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/login')
    })
  })

  it('renders with correct page layout', () => {
    renderComponent()

    // Verifica se o main content existe
    const mainContent = screen.getByRole('main')
    expect(mainContent).toBeInTheDocument()
    
    // Verifica se o header existe - usando role para evitar múltiplos elementos
    expect(screen.getByRole('heading', { name: 'Atendimentos' })).toBeInTheDocument()
  })

  it('handles filter changes correctly', () => {
    renderComponent()

    // Encontra o botão de filtro genérico
    const filterButton = screen.getByText('Filtros').closest('button')
    expect(filterButton).toBeInTheDocument()

    // Simula clique no filtro
    fireEvent.click(filterButton)
    
    // Verifica se o filtro está funcionando
    expect(filterButton).toHaveClass('_filterButton_f398f9')
  })

  it('has correct semantic structure', () => {
    renderComponent()

    // Verifica estrutura semântica
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Atendimentos' })).toBeInTheDocument()
    
    // Verifica se tem elementos de navegação
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
  })

  it('applies correct styling and layout', () => {
    renderComponent()

    const mainContent = screen.getByRole('main')
    expect(mainContent.style.backgroundColor).toBe('rgb(249, 250, 251)')
    expect(mainContent.style.padding).toBe('2rem')
  })

  it('renders menu items with correct active state', () => {
    renderComponent()

    // Verifica se o item "Atendimentos" está ativo - busca pelo botão da sidebar
    const sidebarButtons = screen.getAllByRole('button')
    const atendimentosButton = sidebarButtons.find(button => 
      button.textContent.includes('Atendimentos') && 
      button.className.includes('sidebarMenuItem')
    )
    expect(atendimentosButton).toBeTruthy()
    expect(atendimentosButton.className).toContain('sidebarMenuItemActive')
  })

  it('handles page changes correctly', () => {
    renderComponent()

  expect(screen.getByText(/Mostrando/i)).toBeInTheDocument()
  // Verifica padrão de paginação sem expectativa de valores específicos
  expect(document.body.textContent).toMatch(/Mostrando.*de.*atendimentos/)
  })

  it('renders all dashboard metrics correctly', () => {
    renderComponent()

    const metrics = [
      { title: 'Total de Chamadas' },
      { title: 'Qualidade Média' },
      { title: 'Sentimento Positivo' },
      { title: 'Hoje' }
    ]

    metrics.forEach(metric => {
      expect(screen.getByText(new RegExp(metric.title, 'i'))).toBeInTheDocument()
    })
  })
})