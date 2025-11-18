<Table>
  <tr>
    <td><a href= "https://www.comgas.com.br/"><img src="img/logos/logo-comgas.jpg" alt="Comgás" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="img/logos/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
    </td>
  </tr>
</table>

# Nome do projeto: Ganímedes

## Nome do Grupo: Júpiter

# Manual de Instalação

## Sumário

1. Pré-requisitos
2. Estrutura do Projeto
3. Variáveis de Ambiente
4. Instalação
5. Configuração
6. Uso da Plataforma
7. Troubleshooting
8. Comandos Úteis

## Pré-requisitos

- **Docker** 20.10+
- **Docker Compose** 2.0+
- **Git**
- **PostgreSQL** 16+ (opcional, se não usar Docker)
- **Python** 3.11+ (para desenvolvimento)
- **Node.js** 18+ (para frontend)
- **AWS CLI** (para deploy em produção)

## Estrutura do Projeto

```
├── src/
│   ├── backend/           # API FastAPI
│   ├── frontend/          # Interface React
│   ├── Database/          # Scripts SQL e operações CRUD
│   ├── services/          # Serviços Lambda AWS
│   ├── infra/            # Infraestrutura Terraform
│   └── terraform/        # Configurações AWS
├── documentos/           # Documentação do projeto
├── docker-compose.yml    # Orquestração de containers
├── README.md
└── .gitignore
```

## Variáveis de Ambiente

Antes de iniciar, configure as variáveis de ambiente necessárias:

### 1. Copie o arquivo de exemplo
```bash
cp src/Database/.env.example src/Database/.env
```

### 2. Configure as variáveis no arquivo `.env`
```env
# Configurações do Banco de Dados
DB_HOST=localhost
DB_PORT=5432
DB_NAME=flama_db
DB_USER=flama_user
DB_PASSWORD=sua_senha_segura

# Configurações da API
API_HOST=localhost
API_PORT=8000

# Configurações do Frontend
REACT_APP_API_URL=http://localhost:8000

# AWS (para produção)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=sua_access_key
AWS_SECRET_ACCESS_KEY=sua_secret_key
```

## Instalação

### Opção 1: Docker Compose (Recomendado)

#### 1. Clone o repositório
```bash
git clone https://github.com/Inteli-College/2025-2A-T13-ES07-G01.git
cd 2025-2A-T13-ES07-G01
```

#### 2. Configure as variáveis de ambiente
```bash
cp src/Database/.env.example src/Database/.env
# Edite o arquivo .env com suas configurações
```

#### 3. Execute o ambiente completo
```bash
docker-compose up -d
```

#### 4. Verifique se os serviços estão rodando
```bash
docker-compose ps
```

#### 5. Inicialize o banco de dados
```bash
# Execute os scripts de criação do banco
docker-compose exec postgres psql -U flama_user -d flama_db -f /sql/create_database.sql

# Popule com dados iniciais
docker-compose exec postgres python /database/initial_data.py
```

### Opção 2: Instalação Local

#### 1. Configure o banco PostgreSQL
```bash
# Criar banco de dados
createdb flama_db

# Executar scripts de criação
psql -d flama_db -f src/Database/create_database.sql
psql -d flama_db -f src/Database/business_rules.sql

# Popular dados iniciais
cd src/Database
python initial_data.py
```

#### 2. Configure e execute a API Backend
```bash
cd src/backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

#### 3. Configure e execute o Frontend
```bash
cd src/frontend
npm install
npm start
```

#### 4. Configure APIs de Análise (Opcional)
```bash
# API de Sentimento
cd src/backend/app/docker-api-sentimento
docker build -t api-sentimento .
docker run -p 8001:8000 api-sentimento

# API de Qualidade
cd src/backend
python -m app.routers.quality
```

## Configuração

### Configuração do Banco de Dados

#### 1. Verifique a conexão
```bash
psql -h localhost -U flama_user -d flama_db -c "SELECT COUNT(*) FROM atendimento;"
```

#### 2. Execute as regras de negócio
```bash
cd src/Database
psql -d flama_db -f business_rules.sql
```

#### 3. Teste as operações CRUD
```bash
cd src/Database
python crud_operations.py
```

### Configuração da API

#### 1. Teste a API principal
```bash
curl http://localhost:8000/
curl http://localhost:8000/health
```

#### 2. Teste as APIs de análise
```bash
# Análise de Sentimento
curl -X POST http://localhost:8000/sentiment \
  -H "Content-Type: application/json" \
  -d '{"text": "O atendimento foi excelente!"}'

# Análise de Qualidade
curl -X POST http://localhost:8000/quality/analyze \
  -H "Content-Type: application/json" \
  -d '{"transcription": "Bom dia, em que posso ajudá-lo?"}'
```

#### 3. Verifique os logs
```bash
docker-compose logs backend
```

### Configuração AWS (Produção)

#### 1. Configure credenciais AWS
```bash
aws configure
```

#### 2. Deploy da infraestrutura
```bash
cd src/infra
terraform init
terraform plan
terraform apply
```

#### 3. Deploy dos serviços Lambda
```bash
cd src/services
# Siga as instruções específicas de cada serviço
```

## Uso da Plataforma

### Acesso à Plataforma

Após a instalação bem-sucedida, acesse:
- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **API Backend:** [http://localhost:8000](http://localhost:8000)
- **Documentação da API:** [http://localhost:8000/docs](http://localhost:8000/docs)

### Funcionalidades Principais

#### 1. **Dashboard Principal**
- Visão geral das métricas de qualidade
- Indicadores de sentimento
- Performance por atendente
- Gráficos de tendências

#### 2. **Gestão de Atendimentos**
- Lista de atendimentos processados
- Filtros por status, período, atendente
- Detalhes de análise de qualidade e sentimento
- Scores de confiança

#### 3. **Upload de Arquivos**
- Interface para envio de áudios
- Acompanhamento do status de processamento
- Histórico de uploads

#### 4. **Sistema de Notícias**
- Comunicados internos
- Atualizações do sistema
- Alertas importantes

#### 5. **Painel Administrativo**
- Configurações do sistema
- Gerenciamento de usuários
- Relatórios avançados

### Fluxo de Uso

1. **Login:** Acesse com credenciais válidas
2. **Upload:** Envie arquivos de áudio para análise
3. **Monitoramento:** Acompanhe o processamento no dashboard
4. **Análise:** Visualize resultados de qualidade e sentimento
5. **Relatórios:** Gere insights a partir dos dados

## Troubleshooting

### Problemas Comuns

#### 1. **Erro: Conexão recusada ao banco**
```
Sintoma: ECONNREFUSED ou Connection refused
```
**Solução:**
```bash
# Verifique o status do Docker Compose
docker-compose ps

# Confirme as variáveis de ambiente
cat src/Database/.env

# Reinicie os containers
docker-compose restart

# Verifique os logs
docker-compose logs postgres
```

#### 2. **Erro: Porta já em uso**
```
Sintoma: Port 5432 is already in use
```
**Solução:**
```bash
# Pare o PostgreSQL local
sudo systemctl stop postgresql

# Ou altere a porta no .env
echo "DB_PORT=5433" >> src/Database/.env

# Reinicie o Docker Compose
docker-compose up -d
```

#### 3. **Erro: Tabelas não encontradas**
```
Sintoma: relation "atendimento" does not exist
```
**Solução:**
```bash
# Execute os scripts de criação
docker-compose exec postgres psql -U flama_user -d flama_db -f /sql/create_database.sql

# Verifique se as tabelas foram criadas
docker-compose exec postgres psql -U flama_user -d flama_db -c "\dt"
```

#### 4. **Erro: API não responde**
```
Sintoma: Connection timeout ou 502 Bad Gateway
```
**Solução:**
```bash
# Verifique se a API está rodando
docker-compose ps

# Verifique os logs da API
docker-compose logs backend

# Teste a conectividade
curl http://localhost:8000/health

# Reinicie o serviço
docker-compose restart backend
```

#### 5. **Erro: Modelos ML não carregam**
```
Sintoma: Model loading failed
```
**Solução:**
```bash
# Verifique se está em modo de teste
export TEST_MODE=1
export DISABLE_ML_MODELS=1

# Ou baixe os modelos necessários
python -c "import transformers; transformers.pipeline('sentiment-analysis', model='neuralmind/bert-base-portuguese-cased')"
```

### Problemas de Performance

#### 1. **Banco de dados lento**
```bash
# Verifique o índices
docker-compose exec postgres psql -U flama_user -d flama_db -c "
SELECT schemaname, tablename, indexname 
FROM pg_indexes 
WHERE schemaname = 'public';"

# Execute análise de performance
cd src/Database/tests
python -c "import psycopg2; # Execute teste de carga"
```

#### 2. **API lenta**
```bash
# Monitore recursos
docker stats

# Verifique logs de performance
docker-compose logs backend | grep "took"
```

## Comandos Úteis

### Docker e Containers
```bash
# Verificar status dos containers
docker-compose ps

# Ver logs de um serviço específico
docker-compose logs -f backend

# Reiniciar um serviço
docker-compose restart postgres

# Acessar o banco de dados
docker-compose exec postgres psql -U flama_user -d flama_db

# Limpar volumes e reiniciar
docker-compose down -v
docker-compose up -d

# Verificar conectividade de rede
docker-compose exec backend ping postgres
```

### Banco de Dados
```bash
# Backup do banco
docker-compose exec postgres pg_dump -U flama_user flama_db > backup.sql

# Restaurar backup
docker-compose exec postgres psql -U flama_user -d flama_db < backup.sql

# Executar queries
docker-compose exec postgres psql -U flama_user -d flama_db -c "SELECT COUNT(*) FROM atendimento;"

# Ver tabelas
docker-compose exec postgres psql -U flama_user -d flama_db -c "\dt"
```

### Desenvolvimento
```bash
# Testes unitários do backend
cd src/backend
python -m pytest tests/

# Testes do frontend
cd src/frontend
npm test

# Testes do banco
cd src/Database
python crud_operations.py
```

### Monitoramento
```bash
# Logs da API
docker-compose logs backend

# Logs do Banco
docker-compose logs postgres

# Logs do Frontend
docker-compose logs frontend

# Métricas de Sistema
docker stats

# Monitorar uso de recursos
htop
```

### AWS (Produção)
```bash
# Status dos serviços Lambda
aws lambda list-functions --region us-east-1

# Logs do CloudWatch
aws logs describe-log-groups

# Status do RDS
aws rds describe-db-instances

# Status do S3
aws s3 ls
```

## Suporte

Para mais informações e suporte:

- **Documentação Completa:** [Projeto.md](Projeto.md)
- **Gestão de Configuração:**[GestaoConfiguracao.md](GestaoConfiguracao.md)
- **Repositório:** [GitHub](https://github.com/Inteli-College/2025-2A-T13-ES07-G01)

---

**Desenvolvido por:** Grupo Jupiter  
**Parceiro:** Comgás  
**Instituição:** Instituto de Tecnologia e Liderança (Inteli)  
**Ano:** 2025