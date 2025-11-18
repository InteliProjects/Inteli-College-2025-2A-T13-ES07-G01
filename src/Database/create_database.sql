-- Tabela de Clientes
CREATE TABLE IF NOT EXISTS cliente (
    id_cliente SERIAL PRIMARY KEY
);

-- Tabela de Atendentes
CREATE TABLE IF NOT EXISTS atendente (
    id_atendente SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL
);

-- Tabela de Categorias
CREATE TABLE IF NOT EXISTS categoria (
    id_categoria SERIAL PRIMARY KEY,
    descricao_categoria VARCHAR(200) NOT NULL,
    qtde_criterios INTEGER NOT NULL
);

-- Tabela de Atendimentos (entidade principal)
CREATE TABLE IF NOT EXISTS atendimento (
    id_atendimento SERIAL PRIMARY KEY,
    id_cliente INTEGER NOT NULL,
    id_atendente INTEGER NOT NULL,
    id_categoria INTEGER NOT NULL,
    protocolo VARCHAR(50) UNIQUE NOT NULL,
    score_qualidade DECIMAL(5,2) NULL,
    conf_qualidade DECIMAL(5,2) NULL,
    score_sentimento DECIMAL(5,2) NULL,
    conf_sentimento DECIMAL(5,2) NULL,
    time_inicio TIMESTAMP NOT NULL,
    duracao INTERVAL NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Em Processamento',
    detalhes_qualidade TEXT NULL,
    
    -- Constraints de integridade referencial
    CONSTRAINT fk_atendimento_cliente 
        FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente) 
        ON DELETE RESTRICT ON UPDATE CASCADE,
        
    CONSTRAINT fk_atendimento_atendente 
        FOREIGN KEY (id_atendente) REFERENCES atendente(id_atendente) 
        ON DELETE RESTRICT ON UPDATE CASCADE,
        
    CONSTRAINT fk_atendimento_categoria 
        FOREIGN KEY (id_categoria) REFERENCES categoria(id_categoria) 
        ON DELETE RESTRICT ON UPDATE CASCADE,

    -- Constraints de validação
    CONSTRAINT chk_score_qualidade 
        CHECK (score_qualidade IS NULL OR (score_qualidade >= 0 AND score_qualidade <= 10)),
        
    CONSTRAINT chk_conf_qualidade 
        CHECK (conf_qualidade IS NULL OR (conf_qualidade >= 0 AND conf_qualidade <= 100)),
        
    CONSTRAINT chk_score_sentimento 
        CHECK (score_sentimento IS NULL OR (score_sentimento >= -1 AND score_sentimento <= 1)),
        
    CONSTRAINT chk_conf_sentimento 
        CHECK (conf_sentimento IS NULL OR (conf_sentimento >= 0 AND conf_sentimento <= 100)),
        
    CONSTRAINT chk_status 
        CHECK (status IN ('Em Processamento', 'Analisado', 'Concluído', 'Erro'))
);

-- Tabela de LOGS (armazena o histórico de mudanças de status)
CREATE TABLE IF NOT EXISTS log_status_atendimento (
    id_log SERIAL PRIMARY KEY,
    id_atendimento INTEGER NOT NULL,
    status_antigo VARCHAR(50),
    status_novo VARCHAR(50),
    data_alteracao TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    usuario_alteracao VARCHAR(100),
    -- Constraint de FK para a tabela de atendimento
    CONSTRAINT fk_log_atendimento
        FOREIGN KEY (id_atendimento) REFERENCES atendimento(id_atendimento) 
        ON DELETE CASCADE
);

-- Índices para otimização de consultas
CREATE INDEX IF NOT EXISTS idx_atendimento_protocolo ON atendimento(protocolo);
CREATE INDEX IF NOT EXISTS idx_atendimento_cliente ON atendimento(id_cliente);
CREATE INDEX IF NOT EXISTS idx_atendimento_atendente ON atendimento(id_atendente);
CREATE INDEX IF NOT EXISTS idx_atendimento_categoria ON atendimento(id_categoria);
CREATE INDEX IF NOT EXISTS idx_atendimento_status ON atendimento(status);
CREATE INDEX IF NOT EXISTS idx_atendimento_time_inicio ON atendimento(time_inicio);
CREATE INDEX IF NOT EXISTS idx_atendimento_status_atendente ON atendimento (status, id_atendente);
CREATE INDEX IF NOT EXISTS idx_log_id_atendimento ON log_status_atendimento (id_atendimento);

-- Comentários para documentação
COMMENT ON TABLE cliente IS 'Representa os clientes que realizaram ligações para o atendimento da Comgás';
COMMENT ON TABLE atendente IS 'Representa os profissionais responsáveis pelos atendimentos';
COMMENT ON TABLE categoria IS 'Representa as diferentes classificações de atendimento';
COMMENT ON TABLE atendimento IS 'Entidade central que representa uma sessão completa de atendimento';
COMMENT ON TABLE log_status_atendimento IS 'Tabela de auditoria para registrar todas as mudanças de status na tabela de atendimento.';

COMMENT ON COLUMN atendimento.protocolo IS 'Identificador único para localizar áudios e transcrições no S3';
COMMENT ON COLUMN atendimento.score_qualidade IS 'Pontuação de qualidade (0-10) gerada pela IA';
COMMENT ON COLUMN atendimento.conf_qualidade IS 'Nível de confiança da análise de qualidade (0-100%)';
COMMENT ON COLUMN atendimento.score_sentimento IS 'Análise de sentimento (-1 negativo, 0 neutro, 1 positivo)';
COMMENT ON COLUMN atendimento.conf_sentimento IS 'Nível de confiança da análise de sentimento (0-100%)';
COMMENT ON COLUMN atendimento.detalhes_qualidade IS 'JSON com checklist detalhado dos critérios avaliados';