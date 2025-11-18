import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import News from './News';

// --- Mocks ---

// 1. Mock EXPLÍCITO do serviço de notícias
import newsScrapingService from '../../../services/newsScrapingService.js';
vi.mock('../../../services/newsScrapingService.js', () => ({
  default: {
    fetchAllNews: vi.fn(),
    formatForFrontend: vi.fn(),
    formatFeedForFrontend: vi.fn(),
    createFixedDiversifiedFeed: vi.fn(),
    getFallbackNews: vi.fn(),
    refreshNews: vi.fn(),
  }
}));

// 2. Mocks das outras dependências
vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: { name: 'Usuário Teste' } }) }));
vi.mock('../../../hooks/useKeyboardNavigation', () => ({ useKeyboardNavigation: vi.fn() }));

// 3. Mocks dos componentes filhos
vi.mock('../../common/Sidebar', () => ({ default: () => <div data-testid="sidebar-mock" /> }));
vi.mock('../../common/Header', () => ({ default: () => <div data-testid="header-mock" /> }));
vi.mock('../../common/SearchInput', () => ({ default: React.forwardRef(({ value, onChange }, ref) => (
  <input ref={ref} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Pesquisar notícias..." />
))}));
vi.mock('../../common/NewsCard', () => ({ default: ({ title }) => <div data-testid="news-card">{title}</div> }));
vi.mock('../../common/NewsFeed', () => ({ default: ({ title }) => <div>{title}</div> }));
vi.mock('../../common/CategoryItem', () => ({ default: ({ label, onClick }) => <button onClick={onClick}>{label}</button> }));

// CORREÇÃO 1: Mock do Pagination melhorado
vi.mock('../../common/Pagination', () => ({ default: ({ currentPage, onPageChange }) => (
  <button role="button" aria-label="next-page" onClick={() => onPageChange(currentPage + 1)}>
    Próxima Página
  </button>
)}));

vi.mock('../../common/FilterButton', () => ({ default: ({ onFiltersChange }) => (
    <div>
        <button onClick={() => onFiltersChange({ category: 'Tecnologia' })}>Filtrar Tecnologia</button>
    </div>
)}));

// --- Dados Mockados ---
const mockNews = Array.from({ length: 10 }, (_, i) => ({
  title: `Notícia ${i + 1}`,
  description: `Descrição da notícia ${i + 1}.`,
  link: `#${i + 1}`,
  date: `2025-10-0${i + 1}`,
  category: i < 5 ? 'Tecnologia' : 'Sustentabilidade',
}));

describe('Página de Notícias - Teste de Integração', () => {

  beforeEach(() => {
    newsScrapingService.fetchAllNews.mockResolvedValue(mockNews);
    newsScrapingService.formatForFrontend.mockImplementation(data => data);
    newsScrapingService.formatFeedForFrontend.mockImplementation(data => data);
    newsScrapingService.createFixedDiversifiedFeed.mockImplementation(data => data.slice(0, 5));
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar a página, buscar e exibir a primeira página de notícias', async () => {
    render(<News />);
    expect(newsScrapingService.fetchAllNews).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('Notícia 1')).toBeInTheDocument();
    for (let i = 1; i <= 8; i++) {
        expect(screen.getByText(`Notícia ${i}`)).toBeInTheDocument();
    }
    expect(screen.queryByText('Notícia 9')).not.toBeInTheDocument();
  });

  test('deve filtrar as notícias ao usar a barra de busca', async () => {
    render(<News />);
    const user = userEvent.setup();
    await screen.findByText('Notícia 1');
    const searchInput = screen.getByPlaceholderText('Pesquisar notícias...');
    await user.type(searchInput, 'Notícia 3');
    await waitFor(() => {
      expect(screen.getByText('Notícia 3')).toBeInTheDocument();
      expect(screen.queryByText('Notícia 1')).not.toBeInTheDocument();
    });
  });

  test('deve filtrar as notícias ao selecionar uma categoria', async () => {
    render(<News />);
    const user = userEvent.setup();
    await screen.findByText('Notícia 1');
    const filterButton = screen.getByText('Filtrar Tecnologia');
    await user.click(filterButton);
    await waitFor(() => {
      expect(screen.getByText('Notícia 1')).toBeInTheDocument();
      expect(screen.getByText('Notícia 5')).toBeInTheDocument();
      expect(screen.queryByText('Notícia 6')).not.toBeInTheDocument();
    });
  });

  test('deve navegar para a segunda página e exibir as notícias corretas', async () => {
    render(<News />);
    const user = userEvent.setup();
    await screen.findByText('Notícia 1');

    // CORREÇÃO 2: Busca pelo botão de forma mais robusta e espera ele aparecer
    const nextPageButton = await screen.findByRole('button', { name: /next-page/i });
    
    await user.click(nextPageButton);
    
    await waitFor(() => {
      expect(screen.getByText('Notícia 9')).toBeInTheDocument();
      expect(screen.queryByText('Notícia 1')).not.toBeInTheDocument();
    });
  });
});