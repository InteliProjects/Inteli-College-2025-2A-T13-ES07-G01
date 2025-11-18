import { getPool } from './database';
import { 
  Atendimento, 
  AtendimentoRow, 
  UpdateAtendimentoRequest, 
  LogStatusAtendimento 
} from './types';

/**
 * Converte uma linha do banco de dados para o formato da API
 */
function formatDuracao(duracao: any): string {
  if (!duracao) return '-';
  if (typeof duracao === 'string') return duracao;
  if (typeof duracao === 'object') {
    // Para objetos do tipo { hours, minutes, seconds }
    const h = duracao.hours?.toString().padStart(2, '0') ?? '00';
    const m = duracao.minutes?.toString().padStart(2, '0') ?? '00';
    const s = duracao.seconds?.toString().padStart(2, '0') ?? '00';
    return `${h}:${m}:${s}`;
  }
  return String(duracao);
}

const mapRowToAtendimento = (row: AtendimentoRow): Atendimento => {
  console.log('DEBUG DURACAO:', row.duracao);
  return {
    id_atendimento: row.id_atendimento,
    protocolo: row.protocolo,
    status: row.status,
    time_inicio: row.time_inicio.toISOString(),
    duracao: formatDuracao(row.duracao),
    score_qualidade: row.score_qualidade,
    conf_qualidade: row.conf_qualidade,
    score_sentimento: row.score_sentimento,
    conf_sentimento: row.conf_sentimento,
    atendente: {
      id: row.id_atendente,
      nome: row.nome_atendente
    },
    cliente: {
      id: row.id_cliente
    },
    categoria: {
      id: row.id_categoria,
      descricao: row.descricao_categoria
    }
  };
};

/**
 * Consulta todos os atendimentos com joins
 */
export const queryAllAtendimentos = async (): Promise<Atendimento[]> => {
  const pool = getPool();
  
  const query = `
    SELECT 
      a.id_atendimento,
      a.protocolo,
      a.status,
      a.time_inicio,
      a.duracao,
      a.score_qualidade,
      a.conf_qualidade,
      a.score_sentimento,
      a.conf_sentimento,
      at.id_atendente,
      at.nome as nome_atendente,
      c.id_cliente,
      cat.id_categoria,
      cat.descricao_categoria
    FROM atendimento a
    INNER JOIN atendente at ON a.id_atendente = at.id_atendente
    INNER JOIN cliente c ON a.id_cliente = c.id_cliente
    INNER JOIN categoria cat ON a.id_categoria = cat.id_categoria
    ORDER BY a.time_inicio DESC
  `;

  try {
    const result = await pool.query<AtendimentoRow>(query);
    return result.rows.map(mapRowToAtendimento);
  } catch (error) {
    console.error('Erro ao consultar atendimentos:', error);
    throw error;
  }
};

/**
 * Busca um atendimento específico pelo ID
 */
export const getAtendimentoById = async (id: number): Promise<AtendimentoRow | null> => {
  const pool = getPool();
  
  const query = `
    SELECT 
      a.id_atendimento,
      a.protocolo,
      a.status,
      a.time_inicio,
      a.duracao,
      a.score_qualidade,
      a.conf_qualidade,
      a.score_sentimento,
      a.conf_sentimento,
      at.id_atendente,
      at.nome as nome_atendente,
      c.id_cliente,
      cat.id_categoria,
      cat.descricao_categoria
    FROM atendimento a
    INNER JOIN atendente at ON a.id_atendente = at.id_atendente
    INNER JOIN cliente c ON a.id_cliente = c.id_cliente
    INNER JOIN categoria cat ON a.id_categoria = cat.id_categoria
    WHERE a.id_atendimento = $1
  `;

  try {
    const result = await pool.query<AtendimentoRow>(query, [id]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Erro ao buscar atendimento por ID:', error);
    throw error;
  }
};

/**
 * Registra mudança de status no log
 */
const logStatusChange = async (
  id_atendimento: number, 
  status_antigo: string | null, 
  status_novo: string,
  usuario_alteracao?: string
): Promise<void> => {
  const pool = getPool();
  
  const query = `
    INSERT INTO log_status_atendimento 
    (id_atendimento, status_antigo, status_novo, usuario_alteracao)
    VALUES ($1, $2, $3, $4)
  `;

  try {
    await pool.query(query, [id_atendimento, status_antigo, status_novo, usuario_alteracao || 'system']);
  } catch (error) {
    console.error('Erro ao registrar log de status:', error);
    throw error;
  }
};

/**
 * Atualiza um atendimento
 */
export const updateAtendimento = async (data: UpdateAtendimentoRequest): Promise<Atendimento | null> => {
  const pool = getPool();
  
  // Primeiro, busca o atendimento atual para verificar se existe e obter o status antigo
  const currentAtendimento = await getAtendimentoById(data.id_atendimento);
  if (!currentAtendimento) {
    return null;
  }

  // Constrói a query dinamicamente baseada nos campos fornecidos
  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (data.status !== undefined) {
    updates.push(`status = $${paramIndex++}`);
    values.push(data.status);
  }

  if (data.score_qualidade !== undefined) {
    updates.push(`score_qualidade = $${paramIndex++}`);
    values.push(data.score_qualidade);
  }

  if (data.conf_qualidade !== undefined) {
    updates.push(`conf_qualidade = $${paramIndex++}`);
    values.push(data.conf_qualidade);
  }

  if (data.score_sentimento !== undefined) {
    updates.push(`score_sentimento = $${paramIndex++}`);
    values.push(data.score_sentimento);
  }

  if (data.conf_sentimento !== undefined) {
    updates.push(`conf_sentimento = $${paramIndex++}`);
    values.push(data.conf_sentimento);
  }

  if (updates.length === 0) {
    // Se nenhum campo foi fornecido para atualizar, retorna o atendimento atual
    return mapRowToAtendimento(currentAtendimento);
  }

  // Adiciona o ID do atendimento como último parâmetro
  values.push(data.id_atendimento);

  const updateQuery = `
    UPDATE atendimento 
    SET ${updates.join(', ')} 
    WHERE id_atendimento = $${paramIndex}
    RETURNING *
  `;

  try {
    // Executa a atualização
    await pool.query(updateQuery, values);

    // Se o status foi alterado, registra no log
    if (data.status !== undefined && data.status !== currentAtendimento.status) {
      await logStatusChange(
        data.id_atendimento, 
        currentAtendimento.status, 
        data.status
      );
    }

    // Busca o atendimento atualizado
    const updatedAtendimento = await getAtendimentoById(data.id_atendimento);
    return updatedAtendimento ? mapRowToAtendimento(updatedAtendimento) : null;

  } catch (error) {
    console.error('Erro ao atualizar atendimento:', error);
    throw error;
  }
};