

# Roadmap e Próximos Passos

> Documento de referência para continuidade do projeto na pós-Sprint 5. Consolida visão, objetivos, critérios de priorização, backlog por releases e próximos passos imediatos.

## 1. Visão e Objetivos

- Entregar uma solução que automatize a avaliação de qualidade de atendimentos telefônicos, analisando ≥ 20% das ligações com custo operacional estável.
- Evoluir para uma plataforma escalável, auditável e com modelos de NLP/ML continuamente melhorados.

### Objetivos por horizonte
- Curto prazo (0–1 mês): estabilizar MVP, criar piloto controlado e medir métricas básicas.
- Médio prazo (1–3 meses): ampliar cobertura, refinar modelos e dashboards, automatizar reprocessamentos e alertas.
- Longo prazo (3–6 meses): integrar sistemas corporativos (CRM/BI), expandir canais (chat/e‑mail), recomendar ações.

## 2. Critérios de Priorização

Priorização considerando: Impacto (I), Esforço (E), Risco (R) e Alinhamento (A). Score = (I + A) − (E + R), cada fator 1–5.

Diretrizes:
- Maximizar impacto no negócio (aumentar cobertura analisada e acionabilidade dos insights).
- Reduzir riscos de compliance e operação (LGPD, disponibilidade, custos).
- Entregar ganhos incrementais em ciclos curtos (releases quinzenais ou mensais).

## 3. Roadmap por Release

### Release R1 — Estabilização do MVP e Piloto (0–1 mês)
- Pipeline de ingestão/transcrição robusto com monitoramento e retries.
- Consolidação das regras de qualidade e análise de sentimento já implementadas.
- Dashboard: filtros por data/equipe, exportação CSV e gráfico de tendência de score.
- Observabilidade: logs estruturados, métricas básicas e alertas (erros/transcrições pendentes).
- Segurança: RBAC básico no frontend; anonimização/mascaração nos dados exibidos.
- Documentação operacional: runbooks, playbooks de incidentes e checklists de deploy.

### Release R2 — Escala e Inteligência (1–3 meses)
- Classificador de motivo de contato e detecção de script compliance avançada.
- Rotina de reprocessamento/re-treino com dados anotados (active learning leve).
- Dashboard: segmentações por squad/campanha, drill-down por ligação, alertas por desvio.
- Infra: filas/assíncrono para cargas maiores, storage padronizado e custos monitorados.
- Qualidade: benchmark contínuo contra avaliação humana (amostragem mensal).

### Release R3 — Integrações e Recomendações (3–6 meses)
- Integração com CRM/BI para fechar o loop de ações e resultados.
- Recomendações de melhoria de atendimento e coaching assistido.
- Expansão para novos canais (chat/e-mail) reaproveitando a arquitetura.
- Hardening de compliance (auditoria, trilhas de acesso, retenção e descarte).

## 4. Backlog Priorizado (resumo)

| Item | Descrição | Release | Tipo | Responsável (papel) |
| --- | --- | --- | --- | --- |
| B1 | Monitoramento de falhas e fila de reprocesso | R1 | Ops/BE | Eng. Backend |
| B2 | Exportação CSV e filtros no dashboard | R1 | FE | Eng. Frontend |
| B3 | RBAC simples (admin, analista) | R1 | FE/BE | Eng. Fullstack |
| B4 | Logs estruturados e alertas (erros) | R1 | Ops | Eng. DevOps |
| B5 | Classificador motivo de contato | R2 | ML | Eng. ML |
| B6 | Script compliance avançado | R2 | ML/NLP | Eng. ML |
| B7 | Re-treino com dados anotados | R2 | ML | Eng. ML |
| B8 | Segmentação e drill-down no dashboard | R2 | FE | Eng. Frontend |
| B9 | Integração CRM/BI | R3 | BE/Integr. | Eng. Backend |
| B10 | Recomendações/coaching | R3 | ML/Produto | Eng. ML |

Observação: a equipe deve detalhar DoR/DoD por item no board de tarefas.

## 5. Métricas de Sucesso

- Cobertura de ligações analisadas: alvo ≥ 20% no piloto, crescer para ≥ 50% (R2).
- Precisão das regras/modelos vs. avaliação humana: alvo ≥ 80% no conjunto de validação.
- Tempo de processamento por ligação: alvo P50 ≤ 90s, P95 ≤ 180s.
- Adoção: usuários ativos mensais no dashboard e taxa de exportações/alertas acionados.
- Confiabilidade: taxa de falhas < 1% por lote; tempo de recuperação < 30 min.
- Custos: custo por 1000 min de áudio dentro do orçamento acordado.

## 6. Riscos e Mitigações

- Dados reais e rotulagem insuficiente: cronograma de amostragem mensal e parceria com negócio.
- Privacidade/LGPD: anonimização, RBAC, trilhas de auditoria e política de retenção.
- Dependência cloud/serviços externos: alternativas documentadas e testes de fallback.
- Viés de modelo: amostragem estratificada e revisão periódica de fairness.
- Sustentação: runbooks e monitoramento pró-ativo com SLOs mínimos.

## 7. Plano de Handoff e Operação

- Documentação técnica e operacional atualizada no repositório (`documentos/`).
- Checklists: deploy, rollback, incident response e validação pós-release.
- Rotina mensal de revisão das métricas e retrabalho priorizado no board.

## 8. Próximos Passos Imediatos (Sprint de Encerramento)

1. Consolidar e versionar este `Roadmap.md`.
2. Revisar dashboard e corrigir bugs bloqueadores do piloto (R1).
3. Configurar alertas mínimos e logs estruturados (R1).
4. Fechar definição de RBAC e perfis de acesso (R1).
5. Definir amostragem de validação humana e acordo de medição (R1).
6. Planejar experimentos do classificador de motivo (R2) com cronograma.
7. Alinhar com stakeholders os marcos R1/R2/R3 e critérios de sucesso.

---

<sub>Fonte: Material produzido pelos autores (2025). Este documento deve ser revisado a cada ciclo de release.</sub>