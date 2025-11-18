<Table>
  <tr>
    <td><a href= "https://www.comgas.com.br/"><img src="img/logos/logo-comgas.jpg" alt="Comgás" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="img//logos/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
    </td>
  </tr>
</table>

# Nome do projeto: Ganímedes

# Nome do Grupo: Júpiter

## Integrantes:

- <a href="https://www.linkedin.com/in/gabriel-nascimento3/">Gabriel Nascimento</a>
- <a href="https://www.linkedin.com/in/giacomo-zema-matizonkas-7ab9072b2/?originalSubdomain=br">Giacomo Zema</a>
- <a href="https://www.linkedin.com/in/iasmim-/">Iasmim Jesus</a>
- <a href="https://www.linkedin.com/in/lucas-nunes-matheus/">Lucas Matheus Nunes</a>
- <a href="https://www.linkedin.com/in/renan-reis1907/">Renan Reis</a>
- <a href="https://www.linkedin.com/in/thalyta-viana/">Thalyta Viana</a>
- <a href="https://www.linkedin.com/in/vinicius-maciel-flor/">Vinicius Maciel Flor</a>
- <a href="https://www.linkedin.com/in/viniciussavian/">Vinicius Savian</a>

# Sumário

- [1. Introdução](#1-introdução)
  - [1.1 Objetivo do Documento](#11-objetivo-do-documento)
- [2. Padrões de Codificação](#2-padrões-de-codificação)
  - [2.1 Naming Conventions](#21-naming-conventions)
    - [2.1.1 Frontend (React/JavaScript)](#211-frontend-reactjavascript)
    - [2.1.2 Backend (Python/FastAPI)](#212-backend-pythonfastapi)
    - [2.1.3 Database (PostgreSQL)](#213-database-postgresql)
  - [2.2 Formatação de Código](#22-formatação-de-código)
    - [2.2.1 Frontend (JavaScript/React)](#221-frontend-javascriptreact)
    - [2.2.2 Backend (Python)](#222-backend-python)
  - [2.3 Comentários e Documentação](#23-comentários-e-documentação)
    - [2.3.1 Frontend (JavaScript/React)](#231-frontend-javascriptreact)
    - [2.3.2 Backend (Python)](#232-backend-python)
    - [2.3.3 Documentação da API](#233-documentação-da-api)
- [3. Padrões de Projeto](#3-padrões-de-projeto)
  - [3.1 Design Patterns](#31-design-patterns)
    - [3.1.1 Frontend Patterns](#311-frontend-patterns)
    - [3.1.2 Backend Patterns](#312-backend-patterns)
  - [3.2 Arquitetura de Software](#32-arquitetura-de-software)
    - [3.2.1 Arquitetura Geral](#321-arquitetura-geral)
    - [3.2.2 Estrutura de Pastas](#322-estrutura-de-pastas)
    - [3.2.3 Fluxo de Dados](#323-fluxo-de-dados)
- [4. Práticas de Desenvolvimento](#4-práticas-de-desenvolvimento)
  - [4.1 Testes Automatizados](#41-testes-automatizados)
    - [4.1.1 Frontend (React/Vitest)](#411-frontend-reactvitest)
    - [4.1.2 Backend (Python/Pytest)](#412-backend-pythonpytest)
    - [4.1.3 Cobertura de Testes](#413-cobertura-de-testes)
  - [4.2 Controle de Qualidade](#42-controle-de-qualidade)
    - [4.2.1 Revisão de Código](#421-revisão-de-código)
    - [4.2.2 Análise Estática de Código](#422-análise-estática-de-código)
    - [4.2.3 Commits e Branches](#423-commits-e-branches)
- [5. Ferramentas e Tecnologias](#5-ferramentas-e-tecnologias)
  - [5.1 Ferramentas de Desenvolvimento](#51-ferramentas-de-desenvolvimento)
    - [5.1.1 IDEs e Editores](#511-ides-e-editores)
    - [5.1.2 Controle de Versão](#512-controle-de-versão)
    - [5.1.3 Gerenciamento de Dependências](#513-gerenciamento-de-dependências)
    - [5.1.4 Containerização](#514-containerização)
    - [5.1.5 Infraestrutura como Código](#515-infraestrutura-como-código)
  - [5.2 Tecnologias e Frameworks](#52-tecnologias-e-frameworks)
    - [5.2.1 Stack Principal](#521-stack-principal)
    - [5.2.2 Ferramentas de Desenvolvimento](#522-ferramentas-de-desenvolvimento)
    - [5.2.3 Bibliotecas Auxiliares](#523-bibliotecas-auxiliares)
    - [5.2.4 Configurações de Ambiente](#524-configurações-de-ambiente)
- [6. Padrões Específicos do Projeto](#6-padrões-específicos-do-projeto)
  - [6.1 Análise de Sentimento](#61-análise-de-sentimento)
    - [6.1.1 Estrutura de Resposta](#611-estrutura-de-resposta)
    - [6.1.2 Validações](#612-validações)
  - [6.2 Qualidade de Atendimento](#62-qualidade-de-atendimento)
    - [6.2.1 Critérios do Formulário N1](#621-critérios-do-formulário-n1)
    - [6.2.2 Scoring](#622-scoring)
  - [6.3 Classificação de Chamadas](#63-classificação-de-chamadas)
    - [6.3.1 Categorias](#631-categorias)
    - [6.3.2 Estrutura de Dados](#632-estrutura-de-dados)
- [7. Boas Práticas Específicas](#7-boas-práticas-específicas)
  - [7.1 Segurança](#71-segurança)
    - [7.1.1 Autenticação](#711-autenticação)
    - [7.1.2 Autorização](#712-autorização)
    - [7.1.3 Dados Sensíveis](#713-dados-sensíveis)
  - [7.2 Performance](#72-performance)
    - [7.2.1 Frontend](#721-frontend)
    - [7.2.2 Backend](#722-backend)
    - [7.2.3 ML Models](#723-ml-models)
  - [7.3 Monitoramento e Logs](#73-monitoramento-e-logs)
    - [7.3.1 Logging](#731-logging)
    - [7.3.2 Métricas](#732-métricas)
- [8. Processo de Deploy](#8-processo-de-deploy)
  - [8.1 Ambientes](#81-ambientes)
    - [8.1.1 Desenvolvimento](#811-desenvolvimento)
    - [8.1.2 Homologação](#812-homologação)
    - [8.1.3 Produção](#813-produção)
  - [8.2 Pipeline CI/CD](#82-pipeline-cicd)
- [9. Conclusão](#9-conclusão)
  - [9.1 Responsabilidades da Equipe](#91-responsabilidades-da-equipe)
  - [9.2 Atualizações do Documento](#92-atualizações-do-documento)

# 1. Introdução

Este documento estabelece padrões de codificação e práticas de desenvolvimento para o projeto **Ganímedes**, uma solução de análise de sentimento e qualidade de atendimento para a Comgás. O projeto utiliza uma arquitetura moderna baseada em React, FastAPI, PostgreSQL e AWS.

## 1.1 Objetivo do Documento

Este documento tem como objetivo:

- Estabelecer padrões de codificação consistentes entre todos os membros da equipe
- Definir práticas de desenvolvimento que garantam qualidade e manutenibilidade
- Documentar as tecnologias e ferramentas utilizadas no projeto
- Facilitar a integração de novos desenvolvedores
- Promover colaboração eficiente e código limpo

A importância de seguir padrões de desenvolvimento inclui:
- **Manutenibilidade**: Código padronizado é mais fácil de manter e evoluir
- **Legibilidade**: Facilita a compreensão do código por diferentes desenvolvedores
- **Colaboração**: Reduz conflitos e melhora a integração entre equipes
- **Qualidade**: Previne bugs e problemas de performance
- **Escalabilidade**: Permite crescimento sustentável da aplicação

# 2. Padrões de Codificação

## 2.1 Naming Conventions

### 2.1.1 Frontend (React/JavaScript)

- **Variáveis e Funções**: Utilize camelCase
  - Exemplos:
    - `const userName = "João";`
    - `function analyzesentiment() { ... }`
    - `const handleSubmit = () => { ... }`

- **Componentes React**: Utilize PascalCase
  - Exemplos:
    - `const LoginComponent = () => { ... }`
    - `export default DashboardPage;`
    - `import ProtectedRoute from "./components/ProtectedRoute";`

- **Constantes**: Utilize UPPER_CASE com underscores
  - Exemplos:
    - `const API_BASE_URL = "http://localhost:8000";`
    - `const MAX_FILE_SIZE = 10485760;`

- **Arquivos e Pastas**: 
  - Componentes: PascalCase (`Login.jsx`, `Dashboard/`)
  - Utilitários: camelCase (`apiService.js`, `authUtils.js`)
  - Páginas: PascalCase (`AtendimentosPage.jsx`)

### 2.1.2 Backend (Python/FastAPI)

- **Variáveis e Funções**: Utilize snake_case
  - Exemplos:
    - `user_name = "João"`
    - `def analyze_sentiment():`
    - `async def get_atendimentos():`

- **Classes**: Utilize PascalCase
  - Exemplos:
    - `class SentimentAnalysisRequest(BaseModel):`
    - `class DatabaseService:`

- **Constantes**: Utilize UPPER_CASE com underscores
  - Exemplos:
    - `MAX_TEXT_LENGTH = 5000`
    - `DEFAULT_LANGUAGE = "pt"`

- **Módulos e Pacotes**: Utilize snake_case
  - Exemplos: `sentiment_service.py`, `call_classifier.py`

### 2.1.3 Database (PostgreSQL)

- **Tabelas**: Utilize snake_case no singular
  - Exemplos: `atendimento`, `cliente`, `categoria`

- **Colunas**: Utilize snake_case
  - Exemplos: `id_atendimento`, `score_qualidade`, `time_inicio`

- **Chaves Estrangeiras**: Prefixo `id_` + nome da tabela
  - Exemplos: `id_cliente`, `id_atendente`

## 2.2 Formatação de Código

### 2.2.1 Frontend (JavaScript/React)

- **Indentação**: 2 espaços (configurado no ESLint)
- **Linhas**: Máximo 80 caracteres
- **Chaves**: Coloque chaves de abertura na mesma linha
- **Aspas**: Utilize aspas duplas para strings
- **Ponto e vírgula**: Sempre incluir no final das declarações

```javascript
// ✅ Correto
if (condition) {
  return "resultado";
}

const userData = {
  name: "João",
  email: "joao@email.com"
};

// ❌ Incorreto
if(condition)
{
    return 'resultado'
}
```

### 2.2.2 Backend (Python)

- **Indentação**: 4 espaços (padrão PEP 8)
- **Linhas**: Máximo 88 caracteres (Black formatter)
- **Aspas**: Prefira aspas duplas para strings
- **Imports**: Organizados em grupos (stdlib, third-party, local)

```python
# ✅ Correto
from fastapi import APIRouter, HTTPException
from typing import Optional, List

from ..schemas.sentiment_schemas import SentimentAnalysisRequest
from ..services.sentiment_service import sentiment_service

async def analyze_sentiment(request: SentimentAnalysisRequest):
    """Analisa o sentimento de um texto."""
    try:
        result = sentiment_service.analyze_sentiment(
            text=request.text,
            language=request.language
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

## 2.3 Comentários e Documentação

### 2.3.1 Frontend (JavaScript/React)

- **Comentários de Linha**: Use para explicar lógica complexa
```javascript
// Calcula score de qualidade baseado nos critérios da Comgás
const qualityScore = calculateQualityScore(criteria);
```

- **Comentários JSDoc**: Para funções e componentes importantes
```javascript
/**
 * Componente para análise de sentimento
 * @param {Object} props - Propriedades do componente
 * @param {string} props.text - Texto para análise
 * @param {Function} props.onAnalyze - Callback para análise
 * @returns {JSX.Element} Componente renderizado
 */
const SentimentAnalyzer = ({ text, onAnalyze }) => {
  // implementação
};
```

### 2.3.2 Backend (Python)

- **Docstrings**: Obrigatórias para todas as funções, classes e módulos
```python
async def analyze_sentiment(request: SentimentAnalysisRequest):
    """
    Analisa o sentimento de um texto utilizando modelo de ML.
    
    Args:
        request (SentimentAnalysisRequest): Dados da requisição contendo texto e idioma
        
    Returns:
        BasicSentimentAnalysisResponse: Resultado da análise com score e confiança
        
    Raises:
        HTTPException: Quando ocorre erro na análise
    """
```

- **Comentários Inline**: Para lógica complexa
```python
# Normaliza o score para escala 0-1 compatível com formulário N1
normalized_score = (raw_score + 1) / 2
```

### 2.3.3 Documentação da API

- **FastAPI Docs**: Automática via `/docs` e `/redoc`
- **Schemas Pydantic**: Bem documentados com descriptions
- **README**: Instruções de setup e uso da API

# 3. Padrões de Projeto

## 3.1 Design Patterns

### 3.1.1 Frontend Patterns

- **Component Composition**: Componentes reutilizáveis e compostos
```javascript
// ✅ Composição de componentes
<ProtectedRoute>
  <DashboardLayout>
    <AtendimentosPage />
  </DashboardLayout>
</ProtectedRoute>
```

- **Custom Hooks**: Para lógica reutilizável
```javascript
// Exemplo: useAuth hook para gerenciar autenticação
const useAuth = () => {
  const [user, setUser] = useState(null);
  // lógica de autenticação
  return { user, login, logout };
};
```

- **Service Layer**: Separação de lógica de API
```javascript
// apiService.js - Centraliza chamadas para API
export const sentimentService = {
  analyze: (text) => axios.post('/sentiment/analyze', { text }),
  getHistory: () => axios.get('/sentiment/history')
};
```

### 3.1.2 Backend Patterns

- **Repository Pattern**: Para acesso a dados
```python
class AtendimentoRepository:
    """Repositório para operações de atendimento"""
    
    async def create(self, atendimento_data: dict):
        # lógica de criação
        pass
    
    async def find_by_id(self, id: int):
        # lógica de busca
        pass
```

- **Service Layer**: Para lógica de negócio
```python
class SentimentService:
    """Serviço para análise de sentimento"""
    
    def __init__(self, model_path: str):
        self.model = self._load_model(model_path)
    
    def analyze_sentiment(self, text: str) -> dict:
        # lógica de análise
        pass
```

- **Dependency Injection**: Via FastAPI
```python
from fastapi import Depends

async def get_sentiment_service() -> SentimentService:
    return SentimentService(model_path="models/sentiment")

@router.post("/analyze")
async def analyze(
    request: SentimentRequest,
    service: SentimentService = Depends(get_sentiment_service)
):
    return service.analyze_sentiment(request.text)
```

## 3.2 Arquitetura de Software

### 3.2.1 Arquitetura Geral

O projeto segue uma **arquitetura em camadas** com separação clara de responsabilidades:

```
┌─────────────────────────────────────┐
│           Frontend (React)           │
│     • Components • Pages • Hooks    │
└─────────────────┬───────────────────┘
                  │ HTTP/REST
┌─────────────────▼───────────────────┐
│            API Gateway              │
│         (FastAPI Backend)           │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│          Business Layer             │
│    • Services • ML Models          │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│           Data Layer                │
│    • PostgreSQL • AWS S3           │
└─────────────────────────────────────┘
```

### 3.2.2 Estrutura de Pastas

```
src/
├── frontend/                # React App
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── services/       # Chamadas de API
│   │   ├── hooks/          # Custom hooks
│   │   └── contexts/       # Contextos React
├── backend/                # FastAPI App
│   ├── app/
│   │   ├── routers/        # Endpoints da API
│   │   ├── services/       # Lógica de negócio
│   │   ├── schemas/        # Modelos Pydantic
│   │   └── models/         # Modelos de dados
├── database/               # Scripts SQL
├── services/               # AWS Lambdas
└── infra/                  # Terraform/AWS
```

### 3.2.3 Fluxo de Dados

1. **Requisição**: Frontend → API Gateway
2. **Processamento**: Router → Service → Model/Database
3. **Resposta**: Service → Router → Frontend
4. **ML Processing**: Texto → Modelo → Resultado

# 4. Práticas de Desenvolvimento

## 4.1 Testes Automatizados

### 4.1.1 Frontend (React/Vitest)

- **Testes Unitários**: Vitest + Testing Library
```javascript
// Exemplo: test/components/Login.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Login from '../components/Login';

describe('Login Component', () => {
  it('should render login form', () => {
    render(<Login />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
  });

  it('should call onSubmit when form is submitted', () => {
    const mockSubmit = vi.fn();
    render(<Login onSubmit={mockSubmit} />);
    
    fireEvent.click(screen.getByRole('button', { name: /entrar/i }));
    expect(mockSubmit).toHaveBeenCalled();
  });
});
```

- **Scripts de Teste**:
  - `npm run test` - Executa testes em modo watch
  - `npm run test:run` - Executa testes uma vez
  - `npm run coverage` - Gera relatório de cobertura

### 4.1.2 Backend (Python/Pytest)

- **Testes Unitários**: pytest + pytest-asyncio
```python
# tests/test_sentiment_service.py
import pytest
from backend.app.services.sentiment_service import sentiment_service

@pytest.mark.asyncio
async def test_analyze_sentiment_positive():
    """Teste para análise de sentimento positivo"""
    text = "Estou muito satisfeito com o atendimento!"
    result = sentiment_service.analyze_sentiment(text, "pt")
    
    assert result["sentiment_label"] == "positive"
    assert result["sentiment_score"] > 0.5
    assert "confidence" in result

@pytest.mark.asyncio
async def test_analyze_sentiment_empty_text():
    """Teste para texto vazio"""
    with pytest.raises(ValueError, match="O texto não pode estar vazio"):
        sentiment_service.analyze_sentiment("", "pt")
```

- **Testes de Integração**: TestClient do FastAPI
```python
# tests/test_sentiment_router.py
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_sentiment_analyze_endpoint():
    """Teste do endpoint de análise de sentimento"""
    response = client.post(
        "/sentiment/analyze",
        json={"text": "Ótimo atendimento!", "language": "pt"}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert "sentiment_score" in data
    assert "confidence" in data
```

- **Scripts de Teste**:
  - `pytest` - Executa todos os testes
  - `pytest -v` - Modo verbose
  - `pytest --cov` - Com cobertura

### 4.1.3 Cobertura de Testes

- **Frontend**: Mínimo 80% de cobertura
- **Backend**: Mínimo 85% de cobertura
- **Critérios de Qualidade**:
  - Todos os componentes principais testados
  - Todos os endpoints da API testados
  - Casos de erro testados

## 4.2 Controle de Qualidade

### 4.2.1 Revisão de Código

- **Pull Requests**: Obrigatório para todas as mudanças
- **Reviewers**: Pelo menos 1 revisor diferente do autor
- **Critérios de Aprovação**:
  - Código segue padrões estabelecidos
  - Testes passando
  - Cobertura mantida ou melhorada
  - Documentação atualizada

### 4.2.2 Análise Estática de Código

#### Frontend
- **ESLint**: Configurado com regras React e Prettier
- **Prettier**: Formatação automática de código

```bash
# Executar lint
npm run lint

# Corrigir automaticamente
npm run lint:fix
```

#### Backend
- **Black**: Formatação automática de código Python
- **Flake8**: Linting e verificação de estilo
- **MyPy**: Verificação de tipos (opcional)

```bash
# Formatar código
black src/backend/

# Verificar estilo
flake8 src/backend/

# Verificar tipos
mypy src/backend/
```

### 4.2.3 Commits e Branches

- **Conventional Commits**: Configurado via commitlint
  - `feat:` - Nova funcionalidade
  - `fix:` - Correção de bug
  - `docs:` - Documentação
  - `test:` - Testes
  - `refactor:` - Refatoração

```bash
# Exemplos de commits válidos
git commit -m "feat: add sentiment analysis endpoint"
git commit -m "fix: resolve authentication bug"
git commit -m "docs: update API documentation"
```

- **Git Flow**: Branch strategy
  - `main` - Código em produção
  - `develop` - Integração de funcionalidades
  - `feature/*` - Novas funcionalidades
  - `hotfix/*` - Correções urgentes

# 5. Ferramentas e Tecnologias

## 5.1 Ferramentas de Desenvolvimento

### 5.1.1 IDEs e Editores
- **VS Code**: Editor principal recomendado
- **Extensões Recomendadas**:
  - Python (Microsoft)
  - ES7+ React/Redux/React-Native snippets
  - Prettier - Code formatter
  - ESLint
  - GitLens
  - Thunder Client (para testes de API)

### 5.1.2 Controle de Versão
- **Git**: Sistema de controle de versão
- **GitHub**: Repositório remoto e colaboração
- **Git Flow**: Estratégia de branching

### 5.1.3 Gerenciamento de Dependências
- **Frontend**: npm (Node Package Manager)
- **Backend**: pip + requirements.txt
- **Database**: SQL scripts versionados

### 5.1.4 Containerização
- **Docker**: Para padronização de ambiente
- **Docker Compose**: Orquestração local

### 5.1.5 Infraestrutura como Código
- **Terraform**: Provisionamento de recursos AWS
- **AWS CLI**: Interface de linha de comando

## 5.2 Tecnologias e Frameworks

### 5.2.1 Stack Principal

#### Frontend
- **React 19.1.1**: Biblioteca para UI
- **Vite 7.1.2**: Build tool e dev server
- **React Router Dom 7.8.2**: Roteamento
- **Axios 1.11.0**: Cliente HTTP
- **AWS Amplify 6.15.6**: Autenticação e integração AWS

#### Backend
- **FastAPI**: Framework web Python
- **Uvicorn**: Servidor ASGI
- **Pydantic 2.6.0**: Validação de dados
- **SQLAlchemy 2.0.0**: ORM para banco de dados
- **Transformers 4.40.0**: Modelos de ML
- **PyTorch 2.2.0**: Framework de ML

#### Database
- **PostgreSQL**: Banco de dados principal
- **AWS RDS**: Hosting do banco em produção

#### Cloud & Infrastructure
- **AWS**: Plataforma cloud principal
  - **S3**: Armazenamento de arquivos
  - **Lambda**: Funções serverless
  - **API Gateway**: Gateway de APIs
  - **Cognito**: Autenticação
  - **EC2**: Instâncias de computação
  - **RDS**: Banco de dados gerenciado

### 5.2.2 Ferramentas de Desenvolvimento

#### Testing
- **Frontend**: Vitest + Testing Library
- **Backend**: pytest + pytest-asyncio + pytest-cov
- **Coverage**: Relatórios de cobertura de testes

#### Code Quality
- **Frontend**: ESLint + Prettier
- **Backend**: Black + Flake8
- **Commits**: Commitlint com Conventional Commits

#### Build & Deploy
- **Frontend**: Vite build
- **Backend**: Docker containers
- **Infrastructure**: Terraform

### 5.2.3 Bibliotecas Auxiliares

#### Frontend
- **Lucide React**: Ícones
- **React Icons**: Ícones adicionais
- **D3.js**: Visualizações de dados
- **React Testing Library**: Testes de componentes

#### Backend
- **python-dotenv**: Variáveis de ambiente
- **httpx**: Cliente HTTP assíncrono
- **openpyxl**: Manipulação de Excel
- **requests**: Cliente HTTP

### 5.2.4 Configurações de Ambiente

#### Desenvolvimento Local
```bash
# Frontend
cd src/frontend
npm install
npm run dev

# Backend
cd src/backend
pip install -r requirements.txt
uvicorn app.main:app --reload

# Database
docker-compose up postgres
```

#### Produção
- **Frontend**: Build estático servido via nginx
- **Backend**: Container Docker no AWS ECS/EC2
- **Database**: AWS RDS PostgreSQL
- **Files**: AWS S3
- **Functions**: AWS Lambda

# 6. Padrões Específicos do Projeto

## 6.1 Análise de Sentimento

### 6.1.1 Estrutura de Resposta
```python
# Resposta padrão para análise de sentimento
{
    "sentiment_score": float,      # -1.0 a 1.0
    "sentiment_label": str,        # "positive", "negative", "neutral"
    "confidence": float,           # 0.0 a 1.0
    "processing_time": float,      # tempo em segundos
    "text": str                    # texto analisado
}
```

### 6.1.2 Validações
- Texto não pode estar vazio
- Limite máximo de 5000 caracteres
- Idioma padrão: "pt" (português)

## 6.2 Qualidade de Atendimento

### 6.2.1 Critérios do Formulário N1
O sistema implementa 14 dos 22 critérios do formulário de qualidade da Comgás:

1. **Apresentação**: Identificação do atendente
2. **Cortesia**: Tom respeitoso e profissional
3. **Escuta Ativa**: Demonstra atenção ao cliente
4. **Objetividade**: Respostas diretas e claras
5. **Conhecimento Técnico**: Domínio do assunto
6. **Resolução**: Capacidade de resolver problemas
7. **Empatia**: Compreensão da situação do cliente
8. **Controle Emocional**: Manter calma em situações difíceis
9. **Procedimentos**: Seguir protocolos estabelecidos
10. **Linguagem**: Uso adequado da linguagem
11. **Tempo de Resposta**: Agilidade nas respostas
12. **Follow-up**: Acompanhamento quando necessário
13. **Informações Corretas**: Precisão das informações
14. **Encerramento**: Finalização adequada

### 6.2.2 Scoring
- **Score Individual**: 0-10 para cada critério
- **Score Geral**: Média ponderada dos critérios
- **Confiança**: Nível de certeza da análise
- **NCG (Não Conformidades Graves)**: Violações críticas

## 6.3 Classificação de Chamadas

### 6.3.1 Categorias
- **Comercial**: Vendas, contratos, faturas
- **Técnico**: Problemas técnicos, instalação
- **Reclamação**: Insatisfação, problemas
- **Informação**: Dúvidas, consultas
- **Emergência**: Vazamentos, situações urgentes

### 6.3.2 Estrutura de Dados
```python
{
    "category": str,               # categoria identificada
    "confidence": float,           # confiança da classificação
    "subcategory": str,           # subcategoria específica
    "priority": str,              # "low", "medium", "high", "critical"
    "keywords": List[str]         # palavras-chave identificadas
}
```

# 7. Boas Práticas Específicas

## 7.1 Segurança

### 7.1.1 Autenticação
- **AWS Cognito**: Gerenciamento de usuários
- **JWT Tokens**: Autenticação stateless
- **Multi-Factor Authentication**: Para usuários administrativos

### 7.1.2 Autorização
- **Role-Based Access Control (RBAC)**: Controle por perfis
- **Protected Routes**: Rotas protegidas no frontend
- **API Security**: Validação de tokens em todos os endpoints

### 7.1.3 Dados Sensíveis
- **Logs**: Não registrar dados pessoais
- **Criptografia**: Dados sensíveis em trânsito e repouso
- **LGPD**: Compliance com lei de proteção de dados

## 7.2 Performance

### 7.2.1 Frontend
- **Code Splitting**: Carregamento lazy de componentes
- **Memoization**: React.memo para componentes pesados
- **Virtual Scrolling**: Para listas grandes de dados

### 7.2.2 Backend
- **Async/Await**: Operações assíncronas sempre que possível
- **Database Indexing**: Índices apropriados nas consultas
- **Caching**: Cache de resultados de ML quando adequado
- **Rate Limiting**: Proteção contra abuso de API

### 7.2.3 ML Models
- **Model Optimization**: Modelos otimizados para produção
- **Batch Processing**: Processamento em lote quando possível
- **GPU Utilization**: Uso eficiente de recursos computacionais

## 7.3 Monitoramento e Logs

### 7.3.1 Logging
```python
# Padrão de logging para backend
import logging

logger = logging.getLogger(__name__)

# Níveis de log
logger.info("Informação geral")
logger.warning("Situação atípica mas não crítica")
logger.error("Erro que precisa atenção")
logger.critical("Erro crítico do sistema")
```

### 7.3.2 Métricas
- **Response Time**: Tempo de resposta das APIs
- **Error Rate**: Taxa de erros por endpoint
- **Resource Usage**: CPU, memória, storage
- **Business Metrics**: Número de análises, acurácia dos modelos

# 8. Processo de Deploy

## 8.1 Ambientes

### 8.1.1 Desenvolvimento
- **Local**: Docker Compose para desenvolvimento
- **Database**: PostgreSQL local ou container
- **External Services**: Mocks quando possível

### 8.1.2 Homologação
- **AWS**: Ambiente similar à produção
- **Database**: RDS com dados de teste
- **CI/CD**: Deploy automático via GitHub Actions

### 8.1.3 Produção
- **AWS**: Infraestrutura completa
- **High Availability**: Multi-AZ deployment
- **Backup**: Backups automáticos do banco
- **Monitoring**: CloudWatch e alertas

## 8.2 Pipeline CI/CD

```yaml
# Exemplo de workflow GitHub Actions
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm run test:run
      - name: Run linting
        run: npm run lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to AWS
        run: |
          # Deploy steps
```

# 9. Conclusão

Este guia estabelece os padrões fundamentais para o desenvolvimento do projeto Ganímedes. É um documento vivo que deve ser atualizado conforme a evolução do projeto e novas necessidades identificadas.

## 9.1 Responsabilidades da Equipe

- **Todos os desenvolvedores**: Seguir padrões estabelecidos
- **Tech Lead**: Garantir aderência aos padrões
- **Code Reviewers**: Validar conformidade nas revisões
- **DevOps**: Manter pipeline de qualidade

## 9.2 Atualizações do Documento

- **Revisão mensal**: Avaliação da efetividade dos padrões
- **Propostas de mudança**: Via Pull Request com justificativa
- **Comunicação**: Mudanças comunicadas a toda equipe