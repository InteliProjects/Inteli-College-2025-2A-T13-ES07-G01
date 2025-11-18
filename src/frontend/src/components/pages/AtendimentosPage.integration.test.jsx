import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import AtendimentosPage from './Atendimentos';

// Mocks
vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('../../contexts/AuthContext', () => ({ useAuth: () => ({ user: { name: 'Usuário Teste' }, logout: vi.fn() }) }));
vi.mock('../../hooks/useKeyboardNavigation', () => ({ default: vi.fn() }));
vi.mock('../common/Sidebar', () => ({ default: () => <div data-testid="sidebar-mock" /> }));
vi.mock('../common/Header', () => ({ default: () => <div data-testid="header-mock" /> }));
vi.mock('../common/FilterButton', () => ({ default: () => <button>Filtros</button> }));
vi.mock('../common/SearchInput', () => ({ default: React.forwardRef(({ value, onChange, placeholder }, ref) => (<input ref={ref} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label="search-input" />)) }));
vi.mock('../common/DataTable', () => ({ default: ({ data }) => (<div data-testid="datatable-mock">{data.map(item => <div key={item.protocolo}>{item.protocolo}</div>)}</div>) }));
vi.mock('../dashboard/SquareDashboard', () => ({ default: ({ titulo, valor }) => (<div data-testid="squaredashboard-mock"><span>{titulo}</span><span>{valor}</span></div>) }));
vi.mock('../common/Pagination', () => ({ default: ({ currentPage, totalPages, onPageChange }) => (<div><span>Página {currentPage} de {totalPages}</span><button onClick={() => onPageChange(2)} aria-label="página 2">2</button></div>) }));

// Dados Mockados
const mockAtendimentos = Array.from({ length: 12 }, (_, i) => ({
  protocolo: `PROTO-00${i + 1}`,
  status: i % 2 === 0 ? 'Finalizado' : 'Em Análise',
  score_qualidade: (8 - i * 0.5).toString(),
  score_sentimento: (i % 3 - 1).toString(),
  time_inicio: `2025-10-07T10:0${i}:00`,
  atendente: { nome: `Agente ${i + 1}` },
  cliente: { id: `CLI-${i + 1}` },
}));

describe('Página de Atendimentos - Teste de Integração', () => {
  beforeEach(() => {
    global.fetch = vi.fn(() => Promise.resolve({ json: () => Promise.resolve({ data: mockAtendimentos }) }));
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar a página, buscar e exibir os 10 primeiros atendimentos', async () => {
    render(<AtendimentosPage />);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('PROTO-001')).toBeInTheDocument();
    for (let i = 1; i <= 10; i++) {
      expect(screen.getByText(`PROTO-00${i}`)).toBeInTheDocument();
    }
    expect(screen.queryByText('PROTO-0011')).not.toBeInTheDocument();
    const totalChamadasCard = screen.getAllByTestId('squaredashboard-mock').find(card => card.textContent.includes('Total de Chamadas'));
    expect(totalChamadasCard.textContent).toContain('12');
  });

  test('deve filtrar os atendimentos ao digitar na busca', async () => {
    render(<AtendimentosPage />);
    const user = userEvent.setup();
    await screen.findByText('PROTO-001');
    const searchInput = screen.getByPlaceholderText('Pesquisar...');
    await user.type(searchInput, 'PROTO-003');
    await waitFor(() => {
      expect(screen.getByText('PROTO-003')).toBeInTheDocument();
      expect(screen.queryByText('PROTO-001')).not.toBeInTheDocument();
    });
    const totalChamadasCard = screen.getAllByTestId('squaredashboard-mock').find(card => card.textContent.includes('Total de Chamadas'));
    expect(totalChamadasCard.textContent).toContain('1');
  });
  
  test('deve navegar para a segunda página e exibir os itens corretos', async () => {
    render(<AtendimentosPage />);
    const user = userEvent.setup();
    await screen.findByText('PROTO-001');
    expect(screen.queryByText('PROTO-0011')).not.toBeInTheDocument();
    const page2Button = screen.getByRole('button', { name: /página 2/i });
    await user.click(page2Button);
    await waitFor(() => {
        // CORREÇÃO FINAL APLICADA AQUI
        expect(screen.getByText('PROTO-0011')).toBeInTheDocument();
        expect(screen.queryByText('PROTO-001')).not.toBeInTheDocument();
    });
  });
});