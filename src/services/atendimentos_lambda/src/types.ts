// Tipos para as entidades do banco de dados
export interface Atendimento {
  id_atendimento: number;
  protocolo: string;
  status: string;
  time_inicio: string;
  duracao: string;
  score_qualidade: number | null;
  conf_qualidade: number | null;
  score_sentimento: number | null;
  conf_sentimento: number | null;
  atendente: {
    id: number;
    nome: string;
  };
  cliente: {
    id: number;
  };
  categoria: {
    id: number;
    descricao: string;
  };
}

// Tipo para o payload de atualização
export interface UpdateAtendimentoRequest {
  id_atendimento: number;
  status?: string;
  score_qualidade?: number;
  conf_qualidade?: number;
  score_sentimento?: number;
  conf_sentimento?: number;
}

// Tipo para o resultado da query do banco
export interface AtendimentoRow {
  id_atendimento: number;
  protocolo: string;
  status: string;
  time_inicio: Date;
  duracao: any; // PostgreSQL INTERVAL type
  score_qualidade: number | null;
  conf_qualidade: number | null;
  score_sentimento: number | null;
  conf_sentimento: number | null;
  id_atendente: number;
  nome_atendente: string;
  id_cliente: number;
  id_categoria: number;
  descricao_categoria: string;
}

// Tipo para resposta da API
export interface ApiResponse {
  statusCode: number;
  headers?: { [key: string]: string };
  body: string;
}

// Tipos para log de status
export interface LogStatusAtendimento {
  id_atendimento: number;
  status_antigo: string | null;
  status_novo: string;
  usuario_alteracao?: string;
}