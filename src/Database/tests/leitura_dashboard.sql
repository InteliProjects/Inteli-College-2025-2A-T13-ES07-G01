-- Simula um analista filtrando os atendimentos no dashboard.
\set id_atendente random(1, 15)
-- Gera um número aleatório (0, 1, ou 2) para representar o status
\set status_id random(0, 2)

SELECT * FROM relatorio_geral_atendimentos 
WHERE 
    id_atendente = :id_atendente AND
    status = CASE :status_id 
                WHEN 0 THEN 'Analisado' 
                WHEN 1 THEN 'Em Processamento' 
                ELSE 'Erro' 
             END
ORDER BY time_inicio DESC 
LIMIT 50;