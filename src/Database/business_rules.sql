
-- Função que será executada pelo trigger
CREATE OR REPLACE FUNCTION logar_mudanca_status()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO log_status_atendimento(id_atendimento, status_antigo, status_novo, usuario_alteracao)
        VALUES(NEW.id_atendimento, OLD.status, NEW.status, current_user);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger que observa a tabela 'atendimento' e dispara a função de log
DROP TRIGGER IF EXISTS trg_after_update_atendimento ON atendimento; -- Garante que não haja duplicatas
CREATE TRIGGER trg_after_update_atendimento
AFTER UPDATE ON atendimento
FOR EACH ROW
EXECUTE FUNCTION logar_mudanca_status();


CREATE OR REPLACE VIEW relatorio_geral_atendimentos AS
SELECT
    a.protocolo,
    a.time_inicio,
    a.duracao,
    a.status,
    a.score_qualidade,
    a.conf_qualidade,
    a.score_sentimento,
    a.conf_sentimento,
    atend.nome AS nome_atendente,
    cat.descricao_categoria AS categoria,
    a.id_atendimento,
    a.id_cliente,
    atend.id_atendente,
    cat.id_categoria
FROM
    atendimento a
LEFT JOIN
    atendente atend ON a.id_atendente = atend.id_atendente
LEFT JOIN
    categoria cat ON a.id_categoria = cat.id_categoria;


-- =========== SEÇÃO 5: STORED PROCEDURES (INTERFACE DA APLICAÇÃO) ===========

-- Procedure para REGISTRAR um novo atendimento no início do pipeline
CREATE OR REPLACE PROCEDURE registrar_novo_atendimento(
    p_protocolo VARCHAR(50),
    p_id_cliente INTEGER,
    p_id_atendente INTEGER,
    p_id_categoria INTEGER,
    p_time_inicio TIMESTAMP,
    p_duracao INTERVAL
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO atendimento (protocolo, id_cliente, id_atendente, id_categoria, time_inicio, duracao)
    VALUES (p_protocolo, p_id_cliente, p_id_atendente, p_id_categoria, p_time_inicio, p_duracao);
END;
$$;

-- Procedure ATUALIZADO para PROCESSAR um atendimento com os resultados da IA
CREATE OR REPLACE PROCEDURE processar_atendimento(
    p_protocolo VARCHAR(50),
    p_score_qualidade DECIMAL(5,2),
    p_conf_qualidade DECIMAL(5,2),
    p_score_sentimento DECIMAL(5,2),
    p_conf_sentimento DECIMAL(5,2),
    p_detalhes_qualidade TEXT
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE atendimento
    SET 
        score_qualidade = p_score_qualidade,
        conf_qualidade = p_conf_qualidade,
        score_sentimento = p_score_sentimento,
        conf_sentimento = p_conf_sentimento,
        status = 'Analisado',
        detalhes_qualidade = p_detalhes_qualidade
    WHERE 
        protocolo = p_protocolo;
END;
$$;

-- Procedure para MARCAR um atendimento com erro durante o processamento
CREATE OR REPLACE PROCEDURE marcar_atendimento_erro(
    p_protocolo VARCHAR(50),
    p_mensagem_erro TEXT
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE atendimento
    SET 
        status = 'Erro',
        detalhes_qualidade = p_mensagem_erro
    WHERE 
        protocolo = p_protocolo;
END;
$$;

COMMENT ON VIEW relatorio_geral_atendimentos IS 'View consolidada com informações de atendimento, atendente e categoria para facilitar a criação de relatórios.';

COMMENT ON FUNCTION logar_mudanca_status IS 'Função que insere o status antigo e novo de um atendimento na tabela de log.';
COMMENT ON TRIGGER trg_after_update_atendimento ON atendimento IS 'Dispara a função de log sempre que uma linha na tabela atendimento é atualizada.';

COMMENT ON PROCEDURE registrar_novo_atendimento IS 'Insere um novo registro de atendimento com status inicial. Ideal para ser chamado no início do pipeline de análise.';
COMMENT ON PROCEDURE processar_atendimento IS 'Procedimento para ATUALIZAR um atendimento com os resultados da análise de IA, recebidos como parâmetros.';
COMMENT ON PROCEDURE marcar_atendimento_erro IS 'Atualiza o status de um atendimento para Erro e registra a causa da falha.';

COMMENT ON TABLE log_status_atendimento IS 'Tabela de auditoria para registrar todas as mudanças de status na tabela de atendimento.';