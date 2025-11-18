import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import axios from 'axios';
import Upload from './Upload';

// Mocks
vi.mock('axios');
vi.mock('react-router-dom', () => ({ ...require('react-router-dom'), useNavigate: () => vi.fn() }));
vi.mock('../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: { name: 'Usuário de Teste' }, logout: vi.fn() }) }));
vi.mock('../../../hooks/useKeyboardNavigation', () => ({ useKeyboardNavigation: vi.fn() }));
vi.mock('../../common/Sidebar', () => ({ default: () => <div data-testid="sidebar-mock" /> }));
vi.mock('../../common/Header', () => ({ default: () => <div data-testid="header-mock" /> }));

describe('Tela de Upload - Teste de Integração', () => {
  const mockAtendentes = [{ id_atendente: 1, nome: 'Dr. House' }];
  const mockClientes = [{ id_cliente: 101, nome: 'Cliente Fantasma' }];

  beforeEach(() => {
    axios.get.mockImplementation((url) => {
      if (url.includes('/list-attendentes')) return Promise.resolve({ data: { atendentes: mockAtendentes } });
      if (url.includes('/list-clientes')) return Promise.resolve({ data: { clientes: mockClientes } });
      if (url.includes('/list-audio')) return Promise.resolve({ data: { files: [] } });
      return Promise.reject(new Error(`URL não mockada no GET: ${url}`));
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('deve preencher o formulário, enviar um áudio com sucesso e limpar os campos', async () => {
    axios.post.mockResolvedValue({ data: { message: 'Upload com sucesso!' } });
    render(<Upload />);
    const user = userEvent.setup();
    
    await screen.findByText('Dr. House');

    const atendenteLabel = screen.getByText('Atendente', { selector: 'label' });
    const atendenteSelect = atendenteLabel.parentElement.querySelector('select');
    
    const clienteLabel = screen.getByText('Cliente', { selector: 'label' });
    const clienteSelect = clienteLabel.parentElement.querySelector('select');
    
    await user.selectOptions(atendenteSelect, '1');
    await user.selectOptions(clienteSelect, '101');
    
    const audioFile = new File(['conteudo-do-audio'], 'atendimento_urgente.mp3', { type: 'audio/mpeg' });
    
    // --- CORREÇÃO APLICADA AQUI ---
    const fileInput = screen.getByText('Arquivo de Áudio').parentElement.querySelector('input[type="file"]');
    
    await user.upload(fileInput, audioFile);
    await user.click(screen.getByRole('button', { name: /Enviar Áudio/i }));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledTimes(1);
    });

    expect(atendenteSelect).toHaveValue('');
    expect(clienteSelect).toHaveValue('');
    expect(screen.getByText('Nenhum arquivo')).toBeInTheDocument();
  });

  test('deve exibir uma mensagem de erro se o envio para a API falhar', async () => {
    axios.post.mockRejectedValue({ response: { data: { message: 'Erro de servidor simulado.' } } });
    render(<Upload />);
    const user = userEvent.setup();

    await screen.findByText('Dr. House');
    
    const atendenteLabel = screen.getByText('Atendente', { selector: 'label' });
    const atendenteSelect = atendenteLabel.parentElement.querySelector('select');
    
    const clienteLabel = screen.getByText('Cliente', { selector: 'label' });
    const clienteSelect = clienteLabel.parentElement.querySelector('select');

    await user.selectOptions(atendenteSelect, '1');
    await user.selectOptions(clienteSelect, '101');

    const audioFile = new File(['audio'], 'falha.mp3', { type: 'audio/mpeg' });
    
    // --- CORREÇÃO APLICADA AQUI ---
    const fileInput = screen.getByText('Arquivo de Áudio').parentElement.querySelector('input[type="file"]');
    
    await user.upload(fileInput, audioFile);
    
    await user.click(screen.getByRole('button', { name: /Enviar Áudio/i }));

    expect(await screen.findByText('Erro de servidor simulado.')).toBeInTheDocument();

    expect(atendenteSelect).toHaveValue('1');
    expect(clienteSelect).toHaveValue('101');
    expect(screen.getByText('falha.mp3')).toBeInTheDocument();
  });
});