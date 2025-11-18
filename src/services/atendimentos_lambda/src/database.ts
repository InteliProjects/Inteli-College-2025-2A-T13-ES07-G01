import { Pool, PoolConfig } from 'pg';

// Configuração do pool de conexões
const poolConfig: PoolConfig = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // Configurações do pool para otimizar conexões
  max: 20, // máximo de 20 conexões no pool
  min: 2, // mínimo de 2 conexões sempre ativas
  idleTimeoutMillis: 30000, // 30 segundos antes de fechar conexões inativas
  connectionTimeoutMillis: 5000, // 5 segundos para timeout de conexão
};

// Instância única do pool (singleton)
let pool: Pool | null = null;

export const getPool = (): Pool => {
  if (!pool) {
    pool = new Pool(poolConfig);
    
    // Listener para erros do pool
    pool.on('error', (err) => {
      console.error('Erro no pool de conexões PostgreSQL:', err);
    });

    // Listener para quando uma nova conexão é estabelecida
    pool.on('connect', () => {
      console.log('Nova conexão estabelecida com PostgreSQL');
    });
  }
  
  return pool;
};

// Função para testar a conexão
export const testConnection = async (): Promise<boolean> => {
  try {
    const client = getPool();
    const result = await client.query('SELECT 1 as test');
    return result.rows[0].test === 1;
  } catch (error) {
    console.error('Erro ao testar conexão com PostgreSQL:', error);
    return false;
  }
};

// Função para fechar o pool (útil para testes ou shutdown)
export const closePool = async (): Promise<void> => {
  if (pool) {
    await pool.end();
    pool = null;
  }
};