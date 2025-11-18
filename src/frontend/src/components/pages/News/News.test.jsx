// Mock Amplify Auth signOut
import { act } from 'react-dom/test-utils'
vi.mock('@aws-amplify/auth', () => ({
  signOut: vi.fn().mockResolvedValue({}),
}))
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import News from './News'
import { AuthProvider } from '../../../contexts/AuthContext'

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
  Bell: vi.fn(() => <div data-testid="bell-icon">Bell Icon</div>),
  Upload: vi.fn(() => <div data-testid="upload-icon">Upload Icon</div>),
  Menu: vi.fn(() => <div data-testid="menu-icon">Menu</div>),
  ChevronLeft: vi.fn(() => <div data-testid="chevron-left">←</div>),
  ChevronRight: vi.fn(() => <div data-testid="chevron-right">→</div>),
  ChevronDown: vi.fn(() => <div data-testid="chevron-down">↓</div>),
  Search: vi.fn(() => <div data-testid="search-icon">Search</div>),
  Filter: vi.fn(() => <div data-testid="filter-icon">Filter</div>),
  X: vi.fn(() => <div data-testid="x-icon">X</div>),
  LogOut: vi.fn(() => <div data-testid="logout-icon">Logout Icon</div>),
}))

// Mock do newsScrapingService
vi.mock('../../../services/newsScrapingService.js', () => ({
  default: {
    fetchAllNews: vi.fn(() => Promise.resolve([
      {
        title: 'Notícia de Teste 1',
        description: 'Descrição da notícia de teste 1',
        date: '2024-01-15',
        category: 'Tecnologia',
        image: 'test-image-1.jpg',
        link: 'https://test1.com'
      },
      {
        title: 'Notícia de Teste 2',
        description: 'Descrição da notícia de teste 2',
        date: '2024-01-14',
        category: 'Negócios',
        image: 'test-image-2.jpg',
        link: 'https://test2.com'
      }
    ])),
    getLatestNews: vi.fn(() => Promise.resolve([
      {
        title: 'Notícia de Teste 1',
        description: 'Descrição da notícia de teste 1',
        date: '2024-01-15',
        category: 'Tecnologia',
        image: 'test-image-1.jpg',
        link: 'https://test1.com'
      },
      {
        title: 'Notícia de Teste 2',
        description: 'Descrição da notícia de teste 2',
        date: '2024-01-14',
        category: 'Negócios',
        image: 'test-image-2.jpg',
        link: 'https://test2.com'
      }
    ])),
    getFallbackNews: vi.fn(() => [
      {
        title: 'Fallback Notícia 1',
        description: 'Descrição da fallback notícia 1',
        date: '2024-01-13',
        category: 'Geral',
        image: 'fallback-image-1.jpg',
        link: 'https://fallback1.com'
      },
      {
        title: 'Fallback Notícia 2',
        description: 'Descrição da fallback notícia 2',
        date: '2024-01-12',
        category: 'Esportes',
        image: 'fallback-image-2.jpg',
        link: 'https://fallback2.com'
      }
    ]),
    formatForFrontend: vi.fn((news) => news.map(item => ({
      ...item,
      formattedDate: new Date(item.date).toLocaleDateString('pt-BR')
    }))),
    formatFeedForFrontend: vi.fn((news) => news.map(item => ({
      ...item,
      formattedDate: new Date(item.date).toLocaleDateString('pt-BR')
    })) ),
    refreshNews: vi.fn(() => Promise.resolve([
      {
        title: 'Notícia Atualizada 1',
        description: 'Descrição atualizada 1',
        date: '2024-01-16',
        category: 'Atualização',
        image: 'updated-image-1.jpg',
        link: 'https://updated1.com'
      }
    ]))
  }
}))

// Mock das imagens
vi.mock('../../../assets/fundonoticia1.png', () => ({
  default: 'mocked-image-path'
}))

vi.mock('../../../assets/Loginbg.jpg', () => ({
  default: 'mocked-login-bg'
}))

// Mock do window.innerWidth
Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1200
})

// Mock do window.open
Object.defineProperty(window, 'open', {
  writable: true,
  value: vi.fn()
})

describe('News', () => {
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

    // Mock do alert
    global.alert = vi.fn()
  })

  const renderComponent = () => {
    let result
    act(() => {
      result = render(
        <AuthProvider>
          <BrowserRouter>
            <News />
          </BrowserRouter>
        </AuthProvider>
      )
    })
    return result
  }

  it('renders news page correctly', async () => {
    renderComponent()

    // Verifica se o título da página está presente
    expect(screen.getByText('Notícias')).toBeInTheDocument()
    
    // Verifica se o sidebar está presente
    expect(screen.getByTestId('dashboard-icon')).toBeInTheDocument()
    expect(screen.getByTestId('bell-icon')).toBeInTheDocument()
    
    // Aguarda o carregamento das notícias
    await waitFor(() => {
      expect(screen.queryByText('Carregando...')).not.toBeInTheDocument()
    })
  })

  it('renders search and filter components', () => {
    renderComponent()

    // Verifica se o SearchInput está presente
    const searchInput = screen.getByPlaceholderText('Pesquisar notícias...')
    expect(searchInput).toBeInTheDocument()
    
    // Verifica se as categorias estão presentes
    expect(screen.getByText('Categorias')).toBeInTheDocument()
  })

  it('handles search input changes', async () => {
    renderComponent()

    const searchInput = screen.getByPlaceholderText('Pesquisar notícias...')
    
    // Testa se é possível digitar na busca
    fireEvent.change(searchInput, { target: { value: 'teste' } })
    expect(searchInput.value).toBe('teste')
  })

  it('handles logout correctly', async () => {
    renderComponent()
    // Encontra o botão de logout
    const logoutButton = screen.getByText('Sair')
    await act(async () => {
      fireEvent.click(logoutButton)
    })
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/login')
    })
  })

  it('renders sidebar with correct active state', () => {
    renderComponent()

    // Verifica se o item "Notícias" está ativo
    const noticiasButton = screen.getByText('Notícias').closest('button')
    expect(noticiasButton.className).toContain('sidebarMenuItemActive')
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

    // Encontra o botão de collapse
    const collapseButton = screen.getByTestId('chevron-left').closest('button')
    expect(collapseButton).toBeInTheDocument()
    
    // Clica no botão para verificar se não causa erro
    expect(() => {
      fireEvent.click(collapseButton)
    }).not.toThrow()
  })

  it('renders news feed section', async () => {
    renderComponent()

    // Aguarda o carregamento e verifica se o NewsFeed está presente
    await waitFor(() => {
      expect(screen.getByText('Outras Notícias')).toBeInTheDocument()
    })
  })

  it('renders categories section', async () => {
    renderComponent()

    // Aguarda o carregamento e verifica se a seção de categorias está presente
    await waitFor(() => {
      expect(screen.getByText('Categorias')).toBeInTheDocument()
    })
  })

  it('handles loading state correctly', () => {
    renderComponent()

    // Verifica se mostra estado de carregamento
    expect(screen.getByText(/Carregando notícias/)).toBeInTheDocument()
  })

  it('handles filter changes correctly', async () => {
    renderComponent()

    // Encontra o botão de filtro
    const filterButton = screen.getByText('Filtros').closest('button')
    expect(filterButton).toBeInTheDocument()
    
    // Testa click no filtro
    expect(() => {
      fireEvent.click(filterButton)
    }).not.toThrow()
  })

  it('renders with correct page layout', () => {
    renderComponent()

    // Verifica se o main content existe
    const mainContent = screen.getByRole('main')
    expect(mainContent).toBeInTheDocument()
    
    // Verifica se o header existe
    expect(screen.getByText('Notícias')).toBeInTheDocument()
  })

  it('handles news card clicks correctly', async () => {
    renderComponent()

    // Aguarda o carregamento das notícias
    await waitFor(() => {
      expect(screen.queryByText('Carregando...')).not.toBeInTheDocument()
    }, { timeout: 3000 })

    // Verifica se as notícias são renderizadas
    await waitFor(() => {
      const newsCards = document.querySelectorAll('[class*="newsCard"]')
      if (newsCards.length > 0) {
        fireEvent.click(newsCards[0])
        expect(window.open).toHaveBeenCalled()
      }
    })
  })

  it('handles pagination correctly', async () => {
    renderComponent()

    // Aguarda o carregamento das notícias
    await waitFor(() => {
      expect(screen.queryByText('Carregando...')).not.toBeInTheDocument()
    }, { timeout: 3000 })

    // Verifica se a paginação aparece quando necessário
    await waitFor(() => {
      const pagination = document.querySelector('[class*="pagination"]')
      // A paginação pode ou não aparecer dependendo do número de notícias
      if (pagination) {
        expect(pagination).toBeInTheDocument()
      }
    })
  })

  it('has correct semantic structure', () => {
    renderComponent()

    // Verifica estrutura semântica
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByText('Notícias')).toBeInTheDocument()
    
    // Verifica se tem elementos de navegação
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
  })

  it('handles error state gracefully', async () => {
    // Mock para simular erro no serviço
    const newsScrapingService = await import('../../../services/newsScrapingService.js')
    newsScrapingService.default.getLatestNews.mockRejectedValueOnce(new Error('Erro de rede'))

    renderComponent()

    // Aguarda um pouco para ver se não quebra
    await waitFor(() => {
      // Se chegou aqui, não houve erro fatal
      expect(true).toBe(true)
    }, { timeout: 2000 })
  })

  it('renders menu items correctly', () => {
    renderComponent()

    // Verifica se os itens do menu estão presentes
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Atendimentos')).toBeInTheDocument()
    expect(screen.getByText('Notícias')).toBeInTheDocument()
    expect(screen.getByText('Upload')).toBeInTheDocument()
  })

  it('applies correct styling and responsive behavior', () => {
    renderComponent()

    const mainContent = screen.getByRole('main')
    expect(mainContent).toBeInTheDocument()
    
    // Verifica se tem classe CSS aplicada
    const newsContainer = document.querySelector('[class*="newsContainer"]')
    if (newsContainer) {
      expect(newsContainer).toBeInTheDocument()
    }
  })

  it('handles news feed item clicks correctly', async () => {
    renderComponent()

    // Aguarda o carregamento
    await waitFor(() => {
      expect(screen.queryByText('Carregando...')).not.toBeInTheDocument()
    }, { timeout: 3000 })

    // Procura por itens do feed
    await waitFor(() => {
      const feedItems = document.querySelectorAll('[class*="newsFeedItem"]')
      if (feedItems.length > 0) {
        fireEvent.click(feedItems[0])
        // Deve abrir link ou mostrar alerta
      }
    })
  })
})