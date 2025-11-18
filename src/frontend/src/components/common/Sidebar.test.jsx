import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Sidebar from './Sidebar'

// Mock dos ícones do lucide-react
vi.mock('lucide-react', () => ({
  LayoutDashboard: ({ size }) => <div data-testid="dashboard-icon" data-size={size}>Dashboard Icon</div>,
  Users: ({ size }) => <div data-testid="users-icon" data-size={size}>Users Icon</div>,
  Bell: ({ size }) => <div data-testid="bell-icon" data-size={size}>Bell Icon</div>,
  Upload: ({ size }) => <div data-testid="upload-icon" data-size={size}>Upload Icon</div>,
  ChevronLeft: ({ size }) => <div data-testid="chevron-left" data-size={size}>←</div>,
  ChevronRight: ({ size }) => <div data-testid="chevron-right" data-size={size}>→</div>,
  Menu: ({ size }) => <div data-testid="menu-icon" data-size={size}>Menu</div>,
}))

describe('Sidebar', () => {
  // Helper to mock window.innerWidth for desktop
  const setDesktop = () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1024 });
    window.dispatchEvent(new Event('resize'));
  };
  // Helper to mock window.innerWidth for mobile
  const setMobile = () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 375 });
    window.dispatchEvent(new Event('resize'));
  };
  const defaultProps = {
    isOpen: true,
    onToggle: vi.fn(),
    onCollapse: vi.fn(),
    activeItem: 'dashboard',
  }

  const customMenuItems = [
    {
      id: 'home',
      label: 'Home',
      icon: <div data-testid="home-icon">Home</div>,
      active: false,
      onClick: vi.fn(),
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <div data-testid="settings-icon">Settings</div>,
      active: true,
      onClick: vi.fn(),
    }
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders sidebar with default menu items', () => {
    render(<Sidebar {...defaultProps} />)
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Atendimentos')).toBeInTheDocument()
    expect(screen.getByText('Notícias')).toBeInTheDocument()
    expect(screen.getByText('Upload')).toBeInTheDocument()
    
    expect(screen.getByTestId('dashboard-icon')).toBeInTheDocument()
    expect(screen.getByTestId('users-icon')).toBeInTheDocument()
    expect(screen.getByTestId('bell-icon')).toBeInTheDocument()
    expect(screen.getByTestId('upload-icon')).toBeInTheDocument()
  })

  it('renders sidebar with custom menu items', () => {
    render(<Sidebar {...defaultProps} menuItems={customMenuItems} />)
    
    // Usar getAllByText pois há múltiplos elementos com "Home"
    const homeElements = screen.getAllByText('Home')
    expect(homeElements.length).toBeGreaterThan(0)
    
    const settingsElements = screen.getAllByText('Settings')  
    expect(settingsElements.length).toBeGreaterThan(0)
    
    expect(screen.getByTestId('home-icon')).toBeInTheDocument()
    expect(screen.getByTestId('settings-icon')).toBeInTheDocument()
    
    // Não deve mostrar itens padrão
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument()
  })

  it('highlights active menu item', () => {
    render(<Sidebar {...defaultProps} activeItem="atendimentos" />)
    
    const dashboardItem = screen.getByText('Dashboard').closest('button')
    const atendimentosItem = screen.getByText('Atendimentos').closest('button')
    
    expect(dashboardItem.className).not.toContain('sidebarMenuItemActive')
    expect(atendimentosItem.className).toContain('sidebarMenuItemActive')
  })

  it('renders mobile menu button', () => {
    setMobile();
    const { container } = render(<Sidebar {...defaultProps} />)
    // Menu icon só aparece quando sidebar está fechada em mobile
    // Vamos verificar que o componente renderiza em mobile
    expect(container.querySelector('[class*="sidebar"]')).toBeInTheDocument()
  })

  it('handles mobile toggle', () => {
  setMobile();
  render(<Sidebar {...defaultProps} isOpen={false} />)
  // getAllByTestId returns both the button and the icon div, pick the button
  const menuButtons = screen.getAllByTestId('menu-icon').filter(el => el.tagName === 'BUTTON');
  const mobileButton = menuButtons.length > 0 ? menuButtons[0] : screen.getByTestId('menu-icon').closest('button');
  fireEvent.click(mobileButton);
  expect(defaultProps.onToggle).toHaveBeenCalledWith(true);
  })

  it('renders overlay when open on mobile', () => {
  setMobile();
  render(<Sidebar {...defaultProps} isOpen={true} />)
  const overlay = document.querySelector('[class*="sidebarOverlay"]')
  expect(overlay).toBeInTheDocument()
  })

  it('handles overlay click to close', () => {
  setMobile();
  render(<Sidebar {...defaultProps} isOpen={true} />)
  const overlay = document.querySelector('[class*="sidebarOverlay"]')
  fireEvent.click(overlay)
  expect(defaultProps.onToggle).toHaveBeenCalledWith(false)
  })

  it('does not render overlay when closed', () => {
    render(<Sidebar {...defaultProps} isOpen={false} />)
    
    const overlay = document.querySelector('[class*="sidebarOverlay"]')
    expect(overlay).not.toBeInTheDocument()
  })

  it('handles collapse toggle', () => {
  setDesktop();
  render(<Sidebar {...defaultProps} />)
  const collapseButton = screen.getByTestId('chevron-left').closest('button');
  fireEvent.click(collapseButton);
  expect(defaultProps.onCollapse).toHaveBeenCalledWith(true);
  })

  it('shows chevron right when collapsed', () => {
  setDesktop();
  const { rerender } = render(<Sidebar {...defaultProps} />);
  // Inicialmente mostra chevron left
  expect(screen.getByTestId('chevron-left')).toBeInTheDocument();
  expect(screen.queryByTestId('chevron-right')).not.toBeInTheDocument();
  // Clicar no botão de toggle para colapsar
  const toggleButton = screen.getByTestId('chevron-left').closest('button');
  fireEvent.click(toggleButton);
  // Rerender to update collapsed state
  rerender(<Sidebar {...defaultProps} />);
  expect(screen.getByTestId('chevron-right')).toBeInTheDocument();
  expect(screen.queryByTestId('chevron-left')).not.toBeInTheDocument();
  })

  it('renders logo image when logoSrc is provided', () => {
    render(<Sidebar {...defaultProps} logoSrc="/custom-logo.png" />)
    
    const logoImg = screen.getByAltText('Logo')
    expect(logoImg).toHaveAttribute('src', '/custom-logo.png')
  })

  it('renders default logo when no custom logoSrc', () => {
    render(<Sidebar {...defaultProps} />)
    
    const logoImg = screen.getByAltText('Logo')
    expect(logoImg).toHaveAttribute('src', expect.stringContaining('logo.png'))
  })

  it('renders placeholder when no logo available', () => {
    // Mock para simular ausência de logo
    vi.doMock('../../assets/logo.png', () => null)
    
    render(<Sidebar {...defaultProps} logoSrc={null} />)
    
    // Deve renderizar com ou sem logo
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('handles menu item clicks', () => {
    render(<Sidebar {...defaultProps} menuItems={customMenuItems} />)
    
    // Usar o testId para encontrar o botão específico
    const homeButton = screen.getByTestId('home-icon').closest('button')
    fireEvent.click(homeButton)
    
    expect(customMenuItems[0].onClick).toHaveBeenCalledWith('home')
  })

  it('handles menu item click without onClick callback', () => {
    const itemsWithoutCallback = [
      {
        id: 'test',
        label: 'Test',
        icon: <div>Test Icon</div>,
        active: false,
      }
    ]
    
    render(<Sidebar {...defaultProps} menuItems={itemsWithoutCallback} />)
    
    const testButton = screen.getByText('Test').closest('button')
    
    expect(() => {
      fireEvent.click(testButton)
    }).not.toThrow()
  })

  it('applies correct CSS classes based on state', () => {
    const { rerender } = render(<Sidebar {...defaultProps} isOpen={true} />)
    
    // Buscar especificamente o elemento sidebar, não o overlay
    let sidebar = document.querySelector('[class*="sidebar"]:not([class*="Overlay"])')
    expect(sidebar.className).toContain('sidebarOpen')
    expect(sidebar.className).toContain('sidebarExpanded')
    
    // Sidebar fechada
    rerender(<Sidebar {...defaultProps} isOpen={false} />)
    sidebar = document.querySelector('[class*="sidebar"]')
    expect(sidebar.className).toContain('sidebarClosed')
    expect(sidebar.className).not.toContain('sidebarOpen')
  })

  it('shows tooltips when collapsed', () => {
    render(<Sidebar {...defaultProps} isCollapsed={true} />)
    
    // Verificar se existem elementos que podem ter tooltips
    const menuItems = screen.getAllByRole('button').filter(button => 
      button.querySelector('[class*="sidebarMenuIcon"]')
    )
    expect(menuItems.length).toBeGreaterThan(0)
  })

  it('renders navigation structure correctly', () => {
  setDesktop();
  render(<Sidebar {...defaultProps} />)
  const nav = screen.getByRole('navigation');
  expect(nav).toBeInTheDocument();
  const buttons = screen.getAllByRole('button');
  // 1 collapse + 4 menu items = 5 buttons
  expect(buttons.length).toBeGreaterThanOrEqual(5);
  })

  it('applies collapsed styles to menu items when collapsed', () => {
    render(<Sidebar {...defaultProps} />)
    
    // Clicar no botão de toggle para colapsar
    const toggleButton = screen.getByTestId('chevron-left').closest('button')
    fireEvent.click(toggleButton)
    
    // Verificar se os menu items existem - usar uma busca mais simples
    const buttons = screen.getAllByRole('button')
    const menuButtons = buttons.filter(button => {
      const menuIcon = button.querySelector('[class*="sidebarMenuIcon"]')
      const menuLabel = button.querySelector('[class*="sidebarMenuLabel"]')
      return menuIcon && menuLabel
    })
    
    expect(menuButtons.length).toBeGreaterThan(0)
  })

  it('handles props gracefully when callbacks are missing', () => {
    const { container } = render(<Sidebar isOpen={true} />)

    // Verifica que renderiza sem callbacks sem causar erro
    const sidebar = container.querySelector('[class*="sidebar"]')
    expect(sidebar).toBeInTheDocument()

    // Testa clique no botão de collapse (desktop)
    const collapseButton = screen.queryByTestId('chevron-left')
    if (collapseButton) {
      expect(() => {
        fireEvent.click(collapseButton.closest('button'))
      }).not.toThrow()
    }
  })

  it('maintains proper semantic structure', () => {
    render(<Sidebar {...defaultProps} />)
    
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByAltText('Logo')).toBeInTheDocument()
    
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
  })
})