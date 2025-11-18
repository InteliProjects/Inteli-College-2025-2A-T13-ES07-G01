# Relatório de Teste de Carga – Banco de Dados flama

## Objetivo

&emsp;Validar a capacidade do banco de dados de suportar a carga de trabalho esperada da aplicação de monitoramento, simulando múltiplos usuários realizando leituras e escritas concorrentes.

## Cenário e Parâmetros do Teste

### Operações Simuladas
- **Leituras do Dashboard (90%)**: Filtragem e visualização de atendimentos.
- **Escritas das Análises (10%)**: Atualização de status/classificações processadas pelo pipeline.

### 2.2 Parâmetros (pgbench)
| Parâmetro                | Valor            |
|--------------------------|------------------|
| Clientes simultâneos     | 10               |
| Threads                  | 10               |
| Duração                  | 60 s             |
| Modo de acesso           | Máquina local (externo) |
| Banco alvo               | AWS RDS |
| Scripts                  | leitura_dashboard.sql / escrita_analise.sql |

## Resultados Obtidos

&emsp;O teste de carga foi executado com sucesso, sem nenhuma falha de transação. Os resultados consolidados são apresentados abaixo.

``` sql
Resumo da Execução do pgbench
transaction type: multiple scripts
scaling factor: 1
query mode: simple
number of clients: 10
number of threads: 10
maximum number of tries: 1
duration: 60 s
number of transactions actually processed: 3746
number of failed transactions: 0 (0.000%)
latency average = 157.300 ms
latency stddev = 13.856 ms
initial connection time = 1167.708 ms
tps = 63.521126 (without initial connection time)
```

### Detalhamento por Operação

| Script                                   | Peso | Transações | % Total | Latência Média |
|------------------------------------------|------|-----------:|--------:|---------------:|
| leitura_dashboard.sql (Leitura)          | 90%  | 3351       | 89.5%   | 157.273 ms     |
| escrita_analise.sql (Escrita)            | 10%  | 394        | 10.5%   | 157.484 ms     |

## Análise de Performance

### Estabilidade
0% de falhas (3.746 transações bem-sucedidas).

### Vazão (Throughput)
63,5 TPS médios sob acesso externo. Adequado para fase inicial.

### Latência
~157 ms média. Dentro do aceitável para workload híbrido leitura/escrita remoto.

### Observações de Monitoramento (AWS RDS)
- **CPU Utilization:** Baixa a moderada, sem saturação.   
- **Database Connections:** Estável em ~10 conexões.  

## Conclusão

&emsp;O banco demonstrou estabilidade e desempenho adequados para o cenário testado (10 usuários simultâneos / carga mista). A arquitetura atual está apta para a fase inicial da aplicação. 

## Próximos Passos

| Ação                                  | Prioridade | Objetivo |
|--------------------------------------|-----------|----------|
| Teste com 30–50 clientes             | Alta      | Projeção de escalabilidade |
| Monitorar I/O e Cache hit ratio      | Média     | Otimização futura |
| Criar alertas de métricas críticas   | Média     | Observabilidade |
| Index review baseado em queries reais| Média     | Redução de latência |

## 7. Anexos e Observações

### Pré-requisitos
- `pgbench` instalado (parte do PostgreSQL).
- Variável de ambiente ou uso de prompt interativo.
- Role com permissão de EXECUTE na procedure processar_um_atendimento_aleatorio e SELECT na view relatorio_geral_atendimentos.

Os scripts usados nos testes foram o [escrita_analise](escrita_analise.sql) e [leitura_dashboard](leitura_dashboard.sql)
