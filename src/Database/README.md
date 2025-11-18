<Table>
  <tr>
    <td><a href= "https://www.comgas.com.br/"><img src="../documentos/img/logo-comgas.jpg" alt="Comgás" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="../documentos/img/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
    </td>
  </tr>
</table>

# Sistema de Monitoramento Automatizado de Qualidade de Atendimento - Comgás

&emsp;O *flama_db* é o banco de dados projetado para o Sistema de Monitoramento Automatizado de Qualidade de Atendimento da Comgás. É responsável por garantir a persistência e o armazenamento estruturado das informações de atendimentos, análises de qualidade e sentimento, permitindo o monitoramento automatizado da qualidade do atendimento ao cliente.

## Implantação e configuração

&ensp;Para saber como implementar e configurar o nectar_db, acesse a seção [10.1](../documentos/Projeto.md/#101-implantação-e-configuração-do-banco-de-dados) do arquivo Projeto.md

## Estrutura de pastas

```
📁 database/
├── 📝 business_rules.sql
├── 📝 create_database.sql
├── 📝 crud_operations.py
├── 📝 initial_data.py
├── 📝 README.md
├── ⚙️ .env.example

```
- `business_rules.sql`: Script que contém as regras de negócio implementadas no banco de dados, como procedimentos armazenados e triggers para garantir a integridade e lógica dos casos.
- `create_database.sql`: Script SQL responsável pela criação da estrutura inicial do banco de dados, como tabelas, índices e cOLUNAS.
- `crud_operations.py`: Módulo Python com uma interações com o banco, incluindo CRUD e chamada de procedures.
- `initial_data.py`: Script para população inicial do banco de dados.
- `README.md`: Documento para introdução e compreensão do banco de dados.
- `.env.example`: Arquivo de exemplo para as credenciais do banco.

<div align="center">
<sub>Figura 1 - Diagrama do Banco de Dados</sub><br>
<img src="../../documentos/img/diagramas/db_diagram.png" width="70%"><br>
<sup>Fonte: Material produzido pelos autores (2025) </sup>
</div>

## Dicionário de dados - flama_db

### TABELA cliente

**Descrição**: Clientes que realizaram ligações para o atendimento da Comgás.

| Nome do Campo  | Tipo de Dado   | Restrição                     | Descrição |
|---------------|---------------|--------------------------------|-----------|
| `id_cliente`   | SERIAL        | PRIMARY KEY, NOT NULL         | Chave primária (PK) do cliente. |

---

### TABELA atendente

**Descrição**: Profissionais responsáveis por conduzir e executar os atendimentos aos clientes.

| Nome do Campo   | Tipo de Dado     | Restrição                              | Descrição                                      |
|----------------|------------------|-----------------------------------------|------------------------------------------------|
| `id_atendente`  | SERIAL           | PRIMARY KEY, NOT NULL                   | Chave primária (PK) do atendente.             |
| `nome`          | VARCHAR(100)     | NOT NULL                                | Nome completo do atendente.                   |

---

### TABELA categoria

**Descrição**: Diferentes classificações ou tipos de atendimento disponíveis, cada uma com características e critérios específicos de avaliação.

| Nome do Campo        | Tipo de Dado     | Restrição                          | Descrição                                      |
|---------------------|------------------|-------------------------------------|------------------------------------------------|
| `id_categoria`       | SERIAL           | PRIMARY KEY, NOT NULL               | Chave primária (PK) da categoria.             |
| `descricao_categoria`| VARCHAR(200)     | NOT NULL                            | Descrição detalhada da categoria de atendimento. |
| `qtde_criterios`     | INTEGER          | NOT NULL                            | Quantidade de critérios para definir se o atendimento da categoria foi bem realizado. |

---

### TABELA atendimento

**Descrição**: Entidade central que representa uma sessão completa de atendimento, incluindo todas as métricas de qualidade e análises associadas.

| Nome do Campo         | Tipo de Dado      | Restrição                                                        | Descrição                                                         |
|-----------------------|-------------------|-------------------------------------------------------------------|-------------------------------------------------------------------|
| `id_atendimento`      | SERIAL            | PRIMARY KEY, NOT NULL                                             | Chave primária (PK) do atendimento.                              |
| `id_cliente`          | INTEGER           | FOREIGN KEY, NOT NULL, ON DELETE RESTRICT                        | Cliente que solicitou o atendimento.                             |
| `id_atendente`        | INTEGER           | FOREIGN KEY, NOT NULL, ON DELETE RESTRICT                        | Atendente responsável pelo atendimento.                          |
| `id_categoria`        | INTEGER           | FOREIGN KEY, NOT NULL, ON DELETE RESTRICT                        | Categoria do atendimento.                                         |
| `protocolo`           | VARCHAR(50)       | UNIQUE, NOT NULL                                                  | Número de protocolo único do atendimento (chave para S3).        |
| `score_qualidade`     | DECIMAL(5,2)      | NULL, CHECK (0 <= score_qualidade <= 10)                         | Pontuação de qualidade do atendimento (0-10).                    |
| `conf_qualidade`      | DECIMAL(5,2)      | NULL, CHECK (0 <= conf_qualidade <= 100)                         | Nível de confiança da análise de qualidade (0-100%).             |
| `score_sentimento`    | DECIMAL(5,2)      | NULL, CHECK (-1 <= score_sentimento <= 1)                        | Análise de sentimento (-1 negativo, 0 neutro, 1 positivo).      |
| `conf_sentimento`     | DECIMAL(5,2)      | NULL, CHECK (0 <= conf_sentimento <= 100)                        | Nível de confiança da análise de sentimento (0-100%).            |
| `time_inicio`         | TIMESTAMP         | NOT NULL                                                          | Horário de início do atendimento.                                |
| `duracao`             | INTERVAL          | NOT NULL                                                          | Duração total do atendimento.                                    |
| `status`              | VARCHAR(50)       | NOT NULL, DEFAULT 'Em Processamento'                             | Status atual do atendimento no fluxo da solução.                 |
| `detalhes_qualidade`  | TEXT              | NULL                                                              | Checklist em JSON com critérios atendidos ou não no atendimento. |

---

### TABELA log_status_atendimento

**Descrição**: Tabela de auditoria para registrar todas as mudanças de status na tabela de atendimento, permitindo rastreabilidade completa do histórico de alterações.

| Nome do Campo         | Tipo de Dado           | Restrição                                                        | Descrição                                                         |
|-----------------------|------------------------|-------------------------------------------------------------------|-------------------------------------------------------------------|
| `id_log`              | SERIAL                 | PRIMARY KEY, NOT NULL                                             | Chave primária (PK) do registro de log.                          |
| `id_atendimento`      | INTEGER                | FOREIGN KEY, NOT NULL, ON DELETE CASCADE                         | Referência ao atendimento que teve o status alterado.            |
| `status_antigo`       | VARCHAR(50)            | NULL                                                              | Status anterior do atendimento antes da alteração.               |
| `status_novo`         | VARCHAR(50)            | NULL                                                              | Novo status do atendimento após a alteração.                     |
| `data_alteracao`      | TIMESTAMP WITH TIME ZONE | DEFAULT current_timestamp                                       | Data e hora da alteração do status.                              |
| `usuario_alteracao`   | VARCHAR(100)           | NULL                                                              | Usuário responsável pela alteração do status.                    |

---

### RELACIONAMENTOS

| Tabela Origem | Tabela Destino           | Tipo de Relacionamento | Descrição                                                                     |
| ------------- | ------------------------ | ---------------------- | ----------------------------------------------------------------------------- |
| `cliente`     | `atendimento`            | 1:N                    | Um cliente pode solicitar vários atendimentos ao longo do tempo.             |
| `atendente`   | `atendimento`            | 1:N                    | Um atendente pode realizar vários atendimentos.                              |
| `categoria`   | `atendimento`            | 1:N                    | Uma categoria pode classificar vários atendimentos.                          |
| `atendimento` | `log_status_atendimento` | 1:N                    | Um atendimento pode ter vários registros de log para cada mudança de status. |

### Glossário

| **Termo**                            | **Descrição**                                                                                                     |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Tipos de Dados**                   |                                                                                                                   |
| `SERIAL`                             | Tipo especial do PostgreSQL que gera números inteiros automaticamente, usado como chave primária.                 |
| `INTEGER (INT)`                      | Armazena números inteiros. Utilizado para contadores, quantidades e chaves estrangeiras.                          |
| `VARCHAR(n)`                         | Armazena texto com até *n* caracteres. Exemplo: `VARCHAR(100)`.                                                   |
| `TEXT`                               | Armazena textos longos sem limite específico de tamanho. Usado para JSON de detalhes de qualidade.               |
| `DECIMAL(p, s)`                      | Armazena números com precisão exata, com `p` dígitos no total e `s` após a vírgula. Usado para scores e confiança.|
| `TIMESTAMP`                          | Armazena data e hora completas. Usado para registrar início dos atendimentos.                                    |
| `TIMESTAMP WITH TIME ZONE`          | Armazena data e hora com informação de fuso horário. Usado para logs de auditoria.                              |
| `INTERVAL`                           | Armazena períodos de tempo. Usado para duração dos atendimentos.                                                 |
| **Restrições**                       |                                                                                                                   |
| `PRIMARY KEY (PK)`                   | Identificador único de cada registro. Não pode ser `NULL`.                                                        |
| `FOREIGN KEY (FK)`                   | Chave estrangeira que referencia outra tabela, garantindo integridade referencial.                               |
| `NOT NULL`                           | Impede que o campo fique vazio (nulo).                                                                            |
| `NULL`                               | Permite que o campo fique vazio. Usado para scores que podem não estar calculados ainda.                         |
| `UNIQUE`                             | Garante que os valores dessa coluna sejam exclusivos (não se repitam). Usado para protocolos.                    |
| `DEFAULT`                            | Define um valor padrão para o campo quando nenhum valor é informado.                                              |
| `CHECK`                              | Restringe os valores possíveis de uma coluna com base em uma condição lógica.                                     |
| **Regras de Exclusão e Atualização** |                                                                                                                   |
| `ON DELETE CASCADE`                  | Ao excluir um registro, os registros dependentes também são excluídos.                                            |
| `ON DELETE RESTRICT`                 | Impede a exclusão de registros referenciados, caso existam dependências. Usado para manter integridade.          |
| `ON UPDATE CASCADE`                  | Ao atualizar uma chave primária, as chaves estrangeiras são atualizadas automaticamente.                         |

## Regras de Negócio Implementadas (business_rules.sql)

### Views

- **`relatorio_geral_atendimentos`**: Tabela virtual que simplifica as consultas para o frontend. Ela une as tabelas atendimento, atendente e categoria para fornecer uma visão pronta para consumo, evitando a necessidade de JOINs complexos na aplicação.

### Triggers

- **`trg_after_update_atendimento`**: Dispara automaticamente a função `logar_mudanca_status` sempre que a coluna `status` de um registro na tabela `atendimento` é alterada. Isso garante que todas as mudanças de estado sejam auditadas na tabela `log_status_atendimento` sem intervenção da aplicação.

### Stored Procedures

- **`registrar_novo_atendimento(...)`**: Chamado no início do pipeline, insere um novo registro de atendimento com o status padrão 'Em Processamento'.

- **`processar_atendimento(...)`**: Chamado pela aplicação após a análise de IA, atualiza um atendimento com os scores, confiança e o JSON de detalhes, mudando o status para 'Analisado'.

- **`marcar_atendimento_erro(...)`**: Usado para tratar falhas no pipeline, atualiza o status de um atendimento para 'Erro' e registra a mensagem de erro.

### Módulo de Operações Python (crud_operations.py)
Este script é a "caixa de ferramentas" da aplicação para interagir com o banco de dados. Ele oferece um conjunto completo de funções seguras para:

#### **Principais Características:**

- **Segurança Integrada**: Todas as operações de banco de dados utilizam queries parametrizadas, o que previne completamente ataques de Injeção de SQL.

- **Modularidade**: O código é organizado por entidade, com seções claras para o CRUD de cada tabela (atendimento, atendente, categoria, cliente).

- **Tratamento de Erros e Transações**: Cada função implementa blocos try/except/finally que garantem o fechamento das conexões e o uso de transações (conn.commit() em caso de sucesso, conn.rollback() em caso de erro).

- **Integração com Regras de Negócio**: Inclui funções específicas para chamar os Stored Procedures definidos em business_rules.sql, permitindo que a aplicação execute a lógica de negócio encapsulada no banco de dados.

- **CRUD Principal**: Funções `create_atendimento`, `get_atendimento_by_protocolo`, `update_atendimento_status` e `delete_atendimento`.

- **CRUD para outras tabelas**: Funções para gerenciar as tabelas que acompanham.

## Recomendações para Produção

&emsp;Para levar o banco de dados a um nível de produção, os seguintes passos são recomendados:

### Segurança e Acesso (Roles)
&emsp;Criar roles com permissões específicas (leitura para o dashboard, escrita para a aplicação) em vez de usar o usuário master, seguindo o princípio do menor privilégio.

### Gerenciamento de Alterações (Migrations)
&emsp;Adotar uma ferramenta como o Alembic para versionar e controlar as alterações na estrutura do banco de dados de forma segura e replicável.

### Backup e Recuperação
&emsp;Garantir que a política de Point-in-Time Recovery (PITR) esteja ativada no AWS RDS para proteger contra perda de dados.

&emsp;Para mais informações sobre a modelagem completa, acesse a seção [4. Modelagem de Dados](../documentos/Projeto.md#4-modelagem-de-dados) do arquivo Projeto.md.

## Análise de Performance de Consultas Críticas 

&emsp;A seção descreve a análise de performance das consultas SQL consideradas críticas para o desempenho do sistema. O objetivo é identificar gargalos e consultas com baixo desempenho para determinar quais colunas necessitam de índices de otimização.

### Mapeamento das Consultas Críticas

As seguintes consultas foram identificadas como necessárias para a funcionalidade e experiência do usuário da aplicação:

**Consulta 1: Filtragem Principal do Dashboard**

&emsp;Busca uma lista paginada de atendimentos, permitindo filtros por status e atendente, ordenados pelos mais recentes. Esta é a consulta mais frequente do usuário.

```sql
SELECT id_atendimento, protocolo, status, time_inicio, nome_atendente
FROM relatorio_geral_atendimentos
WHERE status = 'Analisado' AND id_atendente = 1
ORDER BY time_inicio DESC
LIMIT 25;
```

**Consulta 2: Detalhamento de Atendimento**

&emsp;Busca os detalhes de um único atendimento, geralmente acionada quando o usuário clica em um item da lista do dashboard.

```sql
SELECT * FROM relatorio_geral_atendimentos 
WHERE protocolo = 'FLAMA-000258-wl52';
```

**Consulta 3: Histórico de Status**

&emsp;Busca o log de auditoria de um atendimento específico para visualizar o histórico de mudanças de status.

```sql
SELECT * FROM log_status_atendimento 
WHERE id_atendimento = 1;
```

### Análise para Otimização

- Um **índice composto** na tabela `atendimento` sobre as colunas `(status, id_atendente)`. Com o objetivo de otimizar a principal consulta do dashboard

- Um **índice simples** na tabela `log_status_atendimento` sobre a coluna `(id_atendimento)`. Visando acelerar a busca por histórico de atendimentos.

#### Implementação dos Índices

Os seguintes comandos SQL foram executados no banco de dados para criar os índices recomendados:

```sql
CREATE INDEX IF NOT EXISTS idx_atendimento_status_atendente 
ON atendimento (status, id_atendente);

CREATE INDEX IF NOT EXISTS idx_log_id_atendimento 
ON log_status_atendimento (id_atendimento);
```