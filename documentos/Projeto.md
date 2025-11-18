<Table>
  <tr>
    <td><a href= "https://www.comgas.com.br/"><img src="img/logos/logo-comgas.jpg" alt="Comgás" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="img/logos/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
    </td>
  </tr>
</table>

# Nome do projeto: Ganímedes

# Nome do Grupo: Júpiter

## Integrantes:

- <a href="https://www.linkedin.com/in/vinicius-maciel-flor/">Vinicius Maciel Flor</a>
- <a href="https://www.linkedin.com/in/iasmim-/">Iasmim Jesus</a>
- <a href="https://www.linkedin.com/in/thalyta-viana/">Thalyta Viana</a>
- <a href="https://www.linkedin.com/in/lucas-nunes-matheus/">Lucas Matheus Nunes</a>
- <a href="https://www.linkedin.com/in/renan-reis1907/">Renan Reis</a>
- <a href="https://www.linkedin.com/in/gabriel-nascimento3/">Gabriel Nascimento</a>
- <a href="https://www.linkedin.com/in/viniciussavian/">Vinicius Savian</a>
- <a href="https://www.linkedin.com/in/giacomo-zema-matizonkas-7ab9072b2/?originalSubdomain=br">Giacomo Zema</a>

# Sumário

- [Nome do Projeto: Ganímedes](#nome-do-projeto-ganimedes)
  - [Nome do Grupo: Júpiter](#nome-do-grupo-jupiter)
  - [Integrantes:](#integrantes)
- [Sumário](#sumário)
- [1. Introdução](#1-introdução)
  - [1.1 Termos e Abreviações](#11-termos-e-abreviações)
  - [1.2 Objetivo do Documento](#12-objetivo-do-documento)
  - [1.3 Roadmap e Próximos Passos](#13-roadmap-e-próximos-passos)
- [2. Entendimento do Projeto e do Negócio](#2-entendimento-do-projeto-e-do-negócio)
  - [2.1 Contexto da Indústria do Parceiro](#21-contexto-da-indústria-do-parceiro)
  - [2.2 Problema](#22-problema)
    - [2.2.1 Análise do Impacto do Problema](#221-análise-do-impacto-do-problema)
      - [Impactos na Perspectiva dos Objetivos de Desenvolvimento Sustentável (ODS)](#impactos-na-perspectiva-dos-objetivos-de-desenvolvimento-sustentável-ods)
      - [Conexão com o Contexto Nacional](#conexão-com-o-contexto-nacional)
  - [2.3 Visão do Projeto e do Produto](#23-visão-do-projeto-e-do-produto)
    - [2.3.1 Definição Geral do Produto](#231-definição-geral-do-produto)
    - [2.3.2 Objetivos do Produto](#232-objetivos-do-produto)
    - [2.3.3 Fora do Escopo](#233-fora-do-escopo)
    - [2.3.4 Metas do Produto](#234-metas-do-produto)
  - [2.4 Personas e Jornada do Usuário](#24-personas-e-jornada-do-usuário)
    - [Estudo sobre o Usuário do Sistema de Automação da Análise de Chamadas em Call Centers](#estudo-sobre-o-usuário-do-sistema-de-automação-da-análise-de-chamadas-em-call-centers)
    - [2.4.1 Personas](#241-personas)
    - [2.4.2 Jornada do usuário](#242-jornada-do-usuário)
    - [2.4.3 Fluxo do usuário no sistema](#243-fluxo-do-usuário-no-sistema)
      - [Acesso ao Sistema](#acesso-ao-sistema)
      - [Dashboard Principal](#dashboard-principal)
      - [Informações Visualizadas](#informações-visualizadas)
      - [Tela de Atendimentos](#tela-de-atendimentos)
      - [Upload de Gravações](#upload-de-gravações)
      - [Finalização](#finalização)
  - [2.5 Modelagem do Fluxo de Negócio](#25-modelagem-do-fluxo-de-negócio)
    - [2.5.1 Cadeia de Valor](#251-cadeia-de-valor)
    - [2.5.2 Fluxo de Negócio Proposto (AS-IS e TO-BE)](#252-fluxo-de-negócio-proposto-as-is-e-to-be)
      - [Fluxo do Processo AS-IS:](#fluxo-do-processo-as-is)
        - [Raia "Sistema de Telefonia"](#raia-sistema-de-telefonia)
        - [Raia "Analista"](#raia-analista)
      - [Fluxo do Processo TO-BE:](#fluxo-do-processo-to-be)
        - [Raia "Sistema de Telefonia"](#raia-sistema-de-telefonia-1)
        - [Raia "Solução Automatizada"](#raia-solução-automatizada)
        - [Raia "Analista"](#raia-analista-1)
      - [Principais Melhorias do Processo](#principais-melhorias-do-processo)
      - [Tecnologias Envolvidas](#tecnologias-envolvidas)
  - [2.6 Matriz de Risco do Projeto](#26-matriz-de-risco-do-projeto)
    - [Descrição Geral dos Riscos](#descrição-geral-dos-riscos)
    - [Plano de Mitigação](#plano-de-mitigação)
    - [Descrição Geral das Oportunidades](#descrição-geral-das-oportunidades)
    - [2.6.1 Matriz de Risco do Projeto](#261-matriz-de-risco-do-projeto)
  - [2.7 Ideação](#27-ideação)
  - [2.8 Canvas do Projeto](#28-canvas-do-projeto)
    - [2.8.1 Aprendizados da Sprint 1 e Atualizações do Canvas](#281-aprendizados-da-sprint-1-e-atualizações-do-canvas)
  - [2.9 Business Drivers](#29-business-drivers)
    - [Critérios para Medir a Qualidade do Atendimento](#critérios-para-medir-a-qualidade-do-atendimento)
    - [Uso dos Indicadores e Taxonomia para Melhoria dos Serviços](#uso-dos-indicadores-e-taxonomia-para-melhoria-dos-serviços)
    - [2.9.1 Fluxos de Negócios Automatizados](#291-fluxos-de-negócios-automatizados)
    - [2.9.2 Impacto Estratégico Esperado](#292-impacto-estratégico-esperado)
- [3. Requisitos do Projeto](#3-requisitos-do-projeto)
  - [3.1 Requisitos Funcionais (RFs)](#31-requisitos-funcionais-rfs)
  - [3.2 Requisitos Não Funcionais (RNFs)](#32-requisitos-não-funcionais-rnfs)
  - [3.3 Correlação RFs e RNFs com Business Drivers](#33-correlação-rfs-e-rnfs-com-business-drivers)
  - [3.4 Correlação RFs e RNFs](#34-correlação-rfs-e-rnfs)
- [4. Modelagem de Dados](#4-modelagem-de-dados)
  - [4.1 Especificação da Base de Dados para Modelo de Análise de Qualidade](#41-especificação-da-base-de-dados-para-modelo-de-análise-de-qualidade)
    - [4.1.1 Arquitetura de Dados para Análise de Qualidade](#411-arquitetura-de-dados-para-análise-de-qualidade)
    - [4.1.2 Estrutura de Dados de Qualidade](#412-estrutura-de-dados-de-qualidade)
    - [4.1.3 Metodologia de Detecção e Scoring](#413-metodologia-de-detecção-e-scoring)
    - [4.1.4 Integração com Pipeline de Dados](#414-integração-com-pipeline-de-dados)
    - [4.1.5 Versionamento e Rastreabilidade](#415-versionamento-e-rastreabilidade)
    - [4.1.6 Capacidades e Limitações Técnicas](#416-capacidades-e-limitações-técnicas)
  - [4.2 Modelo Conceitual de Dados](#42-modelo-conceitual-de-dados)
    - [**Entidades e Atributos**](#entidades-e-atributos)
    - [Clientes](#clientes)
    - [Atendente](#atendente)
    - [Categoria](#categoria)
    - [Atendimento](#atendimento)
    - [**Relacionamentos**](#relacionamentos)
    - [Cliente → Atendimento](#cliente--atendimento)
    - [Atendente → Atendimento](#atendente--atendimento)
    - [Categoria → Atendimento](#categoria--atendimento)
    - [**Diagrama Conceitual**](#diagrama-conceitual)
  - [4.3 Modelo Lógico de Dados](#43-modelo-lógico-de-dados)
    - [Diagrama Lógico](#diagrama-lógico)
    - [Integração com Amazon S3](#integração-com-amazon-s3)
    - [Fluxo de Integração](#fluxo-de-integração)
  - [4.4 Modelo Físico de Dados](#44-modelo-físico-de-dados)
  - [4.5 Dicionário de dados](#45-dicionário-de-dados)
    - [Dicionário de Dados – Sistema de Atendimento](#dicionário-de-dados--sistema-de-atendimento)
- [5. Solução Técnica (Design)](#5-solução-técnica-design)
  - [5.1 Diagrama de Classes](#51-diagrama-de-classes)
    - [Atendimento](#atendimento-1)
    - [Categoria](#categoria-1)
    - [Atendente](#atendente-1)
    - [Cliente](#cliente)
  - [5.2 Diagrama de Componentes da UML](#52-diagrama-de-componentes-da-uml)
    - [Descrição do Diagrama de Componentes](#descrição-do-diagrama-de-componentes)
    - [Interações e Conexões](#interações-e-conexões)
  - [5.3 Diagramas de Sequência da UML](#53-diagramas-de-sequência-da-uml)
  - [5.4 Visão Inicial sobre Tecnologias e Ferramentas](#54-visão-inicial-sobre-tecnologias-e-ferramentas)
    - [Conexão com Decisões Arquiteturais e Soluções de Engenharia](#conexão-com-decisões-arquiteturais-e-soluções-de-engenharia)
    - [Tecnologias candidatas](#tecnologias-candidatas)
    - [Solução Técnica: Estrutura da Base de Dados](#solução-técnica-estrutura-da-base-de-dados)
    - [Tabela com estimativas inicias de custo](#tabela-com-estimativas-inicias-de-custo)
    - [Justificativa das Decisões Arquiteturais](#justificativa-das-decisões-arquiteturais)
  - [5.5 Pilha de Tecnologias](#55-pilha-de-tecnologias)
    - [1. Pipeline de Dados](#1-pipeline-de-dados)
    - [2. Aplicação (Dashboard)](#2-aplicação-dashboard)
- [6. Mapeamento Técnico de Infraestrutura e Implantação](#6-mapeamento-técnico-de-infraestrutura-e-implantação)
    - [1. Criação da Conta AWS](#1-criação-da-conta-aws)
    - [2. Configuração Inicial do Ambiente](#2-configuração-inicial-do-ambiente)
    - [3. Preparação dos Serviços Necessários](#3-preparação-dos-serviços-necessários)
    - [4. Implantação do Modelo](#4-implantação-do-modelo)
    - [5. Integração com Outros Serviços](#5-integração-com-outros-serviços)
    - [6. Checklist de Pré-Requisitos para Deploy](#6-checklist-de-pré-requisitos-para-deploy)
    - [7. DoR (Definition of Ready)](#7-dor-definition-of-ready)
    - [8. DoD (Definition of Done)](#8-dod-definition-of-done)
- [7. Projeto Visual da Solução](#7-projeto-visual-da-solução)
  - [7.1 Desenvolvimento de Wireframes](#71-desenvolvimento-de-wireframes)
    - [Tela de Login](#tela-de-login)
    - [Dashboard Principal](#dashboard-principal-1)
    - [Gestão de Atendimentos](#gestão-de-atendimentos)
    - [Sistema de Notícias](#sistema-de-notícias)
    - [Painel Administrativo](#painel-administrativo)
    - [Considerações de Design](#considerações-de-design)
  - [7.2 Desenvolvimento de Mockups](#72-desenvolvimento-de-mockups)
    - [7.2.1 Tela Login](#721-tela-login)
    - [7.2.2 Tela Dashboard](#722-tela-dashboard)
    - [7.2.3 Tela Atendimento](#723-tela-atendimento)
    - [7.2.4 Tela Upload](#724-tela-upload)
    - [7.2.5 Tela Notícias](#725-tela-notícias)
  - [7.3 Guia Visual](#73-guia-visual)
    - [Cores, Tipografia, Grid, Iconografia e Logotipo](#cores-tipografia-grid-iconografia-e-logotipo)
    - [Border Radius](#border-radius)
    - [Considerações de Design](#considerações-de-design-1)
- [8. Desenvolvimento do Projeto](#8-desenvolvimento-do-projeto)
  - [8.1 Arquitetura de Codificação e Estrutura de Diretórios](#81-arquitetura-de-codificação-e-estrutura-de-diretórios)
    - [8.1.1 Modelo de Análise de Qualidade de Atendimento](#811-modelo-de-análise-de-qualidade-de-atendimento)
      - [8.1.1.1 Arquitetura do Sistema de Qualidade](#8111-arquitetura-do-sistema-de-qualidade)
      - [8.1.1.2 Critérios Implementados e Funcionais (14/22)](#8112-critérios-implementados-e-funcionais-1422)
      - [8.1.1.3 Critérios Não Implementados (8/22)](#8113-critérios-não-implementados-822)
      - [8.1.1.4 Detecção por Padrões Regex](#8114-detecção-por-padrões-regex)
      - [8.1.1.5 Cálculo de Score](#8115-cálculo-de-score)
      - [8.1.1.6 Endpoints da API de Qualidade](#8116-endpoints-da-api-de-qualidade)
      - [8.1.1.7 Capacidades e Performance](#8117-capacidades-e-performance)
  - [8.2 Modelo de Análise de Qualidade e Processamento de Linguagem Natural](#82-modelo-de-análise-de-qualidade-e-processamento-de-linguagem-natural)
    - [8.2.1 Análise de Sentimento com Hugging Face Transformers](#821-análise-de-sentimento-com-hugging-face-transformers)
      - [Visão Geral e Princípios Fundamentais](#visão-geral-e-princípios-fundamentais)
      - [Finalidade e Benefícios](#finalidade-e-benefícios)
    - [8.2.2 Análise de Qualidade (Conformidade) com Sentence-Transformers](#822-análise-de-qualidade-conformidade-com-sentence-transformers)
      - [Visão Geral e Princípios Fundamentais](#visão-geral-e-princípios-fundamentais-1)
      - [Finalidade e Benefícios](#finalidade-e-benefícios-1)
      - [Implementação e Exemplos de Código](#implementação-e-exemplos-de-código)
    - [8.2.3 Implementação da Análise de Qualidade com Sentence-Transformers](#823-implementação-da-análise-de-qualidade-com-sentence-transformers)
      - [Implementação e Exemplos de Código](#implementação-e-exemplos-de-código-1)
    - [Assembly AI - API Speech to Text](#assembly-ai---api-speech-to-text)
      - [Precisão e Recursos de Transcrição](#precisão-e-recursos-de-transcrição)
      - [Vantagens Técnicas e de Implementação](#vantagens-técnicas-e-de-implementação)
      - [Otimização de Custos](#otimização-de-custos)
      - [Conclusão](#conclusão)
    - [Amazon Polly - API Text to Speech](#amazon-polly---api-text-to-speech)
  - [8.3 Desenvolvimento de Features](#83-desenvolvimento-de-features)
    - [Cronograma de Desenvolvimento](#cronograma-de-desenvolvimento)
      - [Sprint 3 (Desenvolvimento Inicial)](#sprint-3-desenvolvimento-inicial)
      - [Sprint 4 (Integração e Refinamento)](#sprint-4-integração-e-refinamento)
      - [Sprint 5 (Finalização e Validação)](#sprint-5-finalização-e-validação)
    - [8.3.1 Sprint 3](#831-sprint-3)
      - [Visão Geral da Pipeline de Transcrição](#visão-geral-da-pipeline-de-transcrição)
      - [8.3.1.1. API para Receber Áudios](#8311-api-para-receber-áudios)
        - [Endpoints](#endpoints)
        - [Parâmetros de Entrada (Payload)](#parâmetros-de-entrada-payload)
          - [Códigos de Resposta](#códigos-de-resposta)
          - [Estrutura da Resposta](#estrutura-da-resposta)
      - [8.3.1.2. Sistema de Troca de Mensagens](#8312-sistema-de-troca-de-mensagens)
        - [Descrição do Sistema de Mensagens](#descrição-do-sistema-de-mensagens)
          - [Detalhes sobre Produtores e Consumidores](#detalhes-sobre-produtores-e-consumidores)
          - [Casos de Uso e Testes](#casos-de-uso-e-testes)
      - [8.3.1.3 API de análise de sentimento](#8313-api-de-análise-de-sentimento)
      - [8.3.1.4 API de Classificação](#8314-api-de-classificação)
    - [8.3.2 Sprint 4](#832-sprint-4)
    - [8.3.3 Sprint 5](#833-sprint-5)
  - [8.4 Testes Unitários e de Integração](#84-testes-unitários-e-de-integração)
- [9. Planejamento e Execução de Testes](#9-planejamento-e-execução-de-testes)
  - [9.1 Testes Funcionais](#91-testes-funcionais)
    - [9.1.1 Planejamento](#911-planejamento)
      - [Casos de Teste - Funcional](#casos-de-teste---funcional)
      - [Cenários de Teste Funcionais](#cenários-de-teste-funcionais)
    - [9.1.2 Resultados](#912-resultados)
  - [9.2 Testes de RNFs](#92-testes-de-rnfs)
    - [9.2.1 Planejamento](#921-planejamento)
      - [RNF01 — Eficiência: Processar ≥20% das ligações sem aumento de custo \>5%](#rnf01--eficiência-processar-20-das-ligações-sem-aumento-de-custo-5)
      - [RNF02 — Confiabilidade: Acurácia ≥80%](#rnf02--confiabilidade-acurácia-80)
      - [RNF03 — Eficiência: Tempo ≤5s por ligação](#rnf03--eficiência-tempo-5s-por-ligação)
      - [RNF04 — Usabilidade/Eficiência: Dashboard ≤2s](#rnf04--usabilidadeeficiência-dashboard-2s)
      - [RNF05 — Desempenho/Confiabilidade: ≥500 análises simultâneas](#rnf05--desempenhoconfiabilidade-500-análises-simultâneas)
      - [RNF06 — Segurança: Anonimização de dados](#rnf06--segurança-anonimização-de-dados)
      - [RNF07 — Confiabilidade: Disponibilidade ≥99,5%](#rnf07--confiabilidade-disponibilidade-995)
      - [RNF08 — Portabilidade: Compatibilidade com Docker](#rnf08--portabilidade-compatibilidade-com-docker)
      - [RNF09 — Manutenibilidade: Alteração ≤2 dias](#rnf09--manutenibilidade-alteração-2-dias)
      - [RNF10 — Usabilidade: Funções em ≤3 cliques e ≤10s](#rnf10--usabilidade-funções-em-3-cliques-e-10s)
    - [9.2.2 Resultados (a preencher após execução)](#922-resultados-a-preencher-após-execução)
    - [9.2.3 Testes de Carga](#923-testes-de-carga)
  - [9.3 Testes de Usabilidade](#93-testes-de-usabilidade)
    - [Introdução](#introdução)
    - [9.3.1 Planejamento](#931-planejamento)
      - [Metodologia](#metodologia)
      - [Seleção de Participantes](#seleção-de-participantes)
      - [Procedimento de Teste](#procedimento-de-teste)
      - [Questionário System Usability Scale (SUS)](#questionário-system-usability-scale-sus)
    - [9.3.2 Resultados](#932-resultados)
      - [Respostas Coletadas](#respostas-coletadas)
      - [Cálculo das Pontuações SUS](#cálculo-das-pontuações-sus)
      - [Análise dos Resultados](#análise-dos-resultados)
      - [Feedback Qualitativo](#feedback-qualitativo)
  - [9.4 Plano de testes de Integração](#94-plano-de-testes-de-integração)
    - [1. Objetivo](#1-objetivo)
    - [2. Escopo](#2-escopo)
      - [2.1 Inclusões](#21-inclusões)
      - [2.2 Exclusões](#22-exclusões)
    - [3. Pontos de Integração](#3-pontos-de-integração)
    - [4. Fluxo de Dados](#4-fluxo-de-dados)
    - [5. Estratégia de Validação](#5-estratégia-de-validação)
    - [6. Cenários de Teste](#6-cenários-de-teste)
    - [7. Ferramentas de Validação](#7-ferramentas-de-validação)
    - [8. Critérios de Aceitação (Definition of Done)](#8-critérios-de-aceitação-definition-of-done)
    - [9. Riscos e Mitigações](#9-riscos-e-mitigações)
- [10. Procedimentos de Implantação](#10-procedimentos-de-implantação)
  - [10.1 Implantação e Configuração do Banco de Dados](#101-implantação-e-configuração-do-banco-de-dados)
    - [10.1.1 Pré-requisitos](#1011-pré-requisitos)
    - [10.1.2 Criação da Instância RDS](#1012-criação-da-instância-rds)
    - [10.1.3 Configuração do Schema e Dados Iniciais](#1013-configuração-do-schema-e-dados-iniciais)
    - [10.1.4 Configuração de Backup e Monitoramento](#1014-configuração-de-backup-e-monitoramento)
    - [10.1.5 Configuração de Segurança](#1015-configuração-de-segurança)
  - [10.2 Interface de Usuário](#102-interface-de-usuário)
    - [10.2.1 Visão Geral](#1021-visão-geral)
    - [10.2.2 Rotas e Navegação (visão da interface)](#1022-rotas-e-navegação-visão-da-interface)
    - [10.2.3 Páginas](#1023-páginas)
      - [Upload](#upload)
      - [Notícias](#notícias)
      - [Dashboard](#dashboard)
      - [Atendimentos](#atendimentos)
      - [Login](#login)
    - [10.2.4 Componentes da Interface](#1024-componentes-da-interface)
    - [10.2.5 Instruções de Uso da Interface](#1025-instruções-de-uso-da-interface)
- [11. Planejamento Financeiro e Orçamento](#11-planejamento-financeiro-e-orçamento)
  - [11.1 Escopo do orçamento (resumo)](#111-escopo-do-orçamento-resumo)
  - [11.2 Custos do projeto (mão de obra, licenças, insumos)](#112-custos-do-projeto-mão-de-obra-licenças-insumos)
  - [11.3 Despesas operacionais associadas](#113-despesas-operacionais-associadas)
  - [11.4 Carga tributária (estimativa)](#114-carga-tributária-estimativa)
  - [11.5 Margem de lucro desejada](#115-margem-de-lucro-desejada)
  - [11.6 Preço final do projeto](#116-preço-final-do-projeto)
- [Referências](#referências)

# 1. Introdução

&emsp; Este projeto tem como objetivo desenvolver uma solução automatizada para avaliar a qualidade dos atendimentos da Comgás, utilizando Processamento de Linguagem Natural (PLN) e dashboards interativos para acompanhamento dos resultados.

## 1.1 Termos e Abreviações

&emsp;Abreviações utilizadas na elaboração dessa documentação:

<div align="center">
<sup>Quadro 1.1 - Termos e Abreviações </sup>

| **Abreviação** | **Significado**                                                                            |
| -------------- | ------------------------------------------------------------------------------------------ |
| **RF**         | Requisito Funcional                                                                        |
| **RNF**        | Requisito Não Funcional                                                                    |
| **ISO**        | International Organization for Standardization (Organização Internacional de Padronização) |
| **API**        | Application Programming Interface (Interface de Programação de Aplicação)                  |
| **CRUD**       | Create, Read, Update, Delete (Criar, Ler, Atualizar, Deletar)                              |
| **UI**         | User Interface (Interface do Usuário)                                                      |
| **UX**         | User Experience (Experiência do Usuário)                                                   |
| **DB**         | Database (Banco de Dados)                                                                  |
| **CRUD**       | Create, Read, Update, Delete (Criar, Ler, Atualizar e Excluir)                             |
| **UI/UX**      | Interface do Usuário/Experiência do Usuário                                                |
| **Log**        | Registro de eventos do sistema                                                             |
| **Deploy**     | Implementação do sistema em ambiente de produção                                           |
| **Sprint**     | Ciclo de desenvolvimento ágil                                                              |
| **Kanban**     | Método visual para gerenciamento de tarefas                                                |
| **MVP**        | Minimum Viable Product (Produto Mínimo Viável)                                             |
| **PLN**        | Processamento de Linguagem Natural                                                         |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

## 1.2 Objetivo do Documento

&emsp;O objetivo deste documento é registrar detalhadamente todas as etapas de desenvolvimento do projeto até a entrega do MVP, garantindo uma base bem estruturada para a implementação de futuras funcionalidades.

## 1.3 Roadmap e Próximos Passos

&emsp;Para orientar a continuidade após a Sprint 5, o roadmap priorizado foi consolidado em um documento próprio. Ele define releases (R1–R3), critérios de priorização, métricas de sucesso, riscos e próximos passos imediatos.

- Consulte o documento: **[Roadmap e Próximos Passos](./Roadmap.md)**.

# 2. Entendimento do Projeto e do Negócio

## 2.1 Contexto da Indústria do Parceiro

&emsp; Uma das principais tendências é a busca por um mercado de gás natural mais aberto, dinâmico e competitivo, conforme o programa "Novo Mercado de Gás" do Governo Federal <a href="#ref14">[14]</a>. Isso visa promover a flexibilidade e liquidez na oferta de gás, com projetos de estocagem e a criação de uma Bolsa de Gás Natural <a href="#ref9">[9]</a>. A inserção do biometano como fonte energética limpa e renovável também é uma tendência crescente, com empresas como a Comgás assumindo um papel de liderança nesse movimento <a href="#ref13">[13]</a>. A digitalização e o uso de tecnologias como análise de dados e inteligência artificial são cruciais para otimizar operações e personalizar ofertas, garantindo agilidade e segurança <a href="#ref2">[2]</a>.

&emsp; O mercado brasileiro de gás natural enfrenta desafios significativos. Um dos principais é a criação de um ambiente competitivo, dado que o preço médio do gás natural no Brasil em 2023 foi consideravelmente mais alto do que na OCDE <a href="#ref2">[2]</a>. A incerteza sobre a demanda futura de gás natural também afeta o planejamento do setor <a href="#ref10">[10]</a>. Além disso, a Lei do Gás, embora promova a abertura do mercado, impõe a necessidade de adaptação estratégica e conformidade regulatória <a href="#ref6">[6]</a>. A monetização da produção de gás natural, que deve dobrar até 2030, exige esforços contínuos para garantir a infraestrutura e o escoamento necessários <a href="#ref4">[4]</a>.

&emsp; A Comgás se destaca como a maior distribuidora de gás natural canalizado da América Latina, atendendo a mercados residencial, comercial, industrial, veicular, de cogeração e termogeração em sua área de concessão <a href="#ref7">[7]</a>. Com uma rede de mais de 23 mil quilômetros, a empresa atende a 96 municípios paulistas <a href="#ref1">[1]</a>.

&emsp; A Comgás tem um papel fundamental na expansão do uso do gás natural no Brasil, com uma média de 450 novos clientes por dia <a href="#ref8">[8]</a>. A empresa demonstra uma forte estratégia de digitalização, com 94% dos atendimentos realizados por canais digitais, como WhatsApp, aplicativo, site e chatbot, o que evidencia seu foco em escalar a operação com eficiência e manter a qualidade da experiência do cliente <a href="#ref8">[8]</a>. A integração inteligente entre atendimento humano e digital é um pilar estratégico para a Comgás, garantindo agilidade e resolutividade mesmo com o aumento do volume de clientes <a href="#ref8">[8]</a>.

&emsp; Um dos desafios enfrentados pela Comgás, e pelo setor em geral, é a necessidade de automatizar processos para garantir a qualidade do serviço em larga escala. Para auxílio, este projeto da Comgás visa desenvolver um modelo de monitoramento de qualidade de atendimento automático e escalável, utilizando reconhecimento de áudio e texto, visando aumentar a monitoria de qualidade para pelo menos 20% das ligações sem impacto no custo atual <a href="#ref8">[8]</a>.

&emsp; As oportunidades para a Comgás incluem a contínua expansão da sua base de clientes e a liderança na inserção do biometano na matriz energética brasileira <a href="#ref13">[13]</a>. A empresa busca inovações que garantam agilidade, segurança e diferenciação competitiva, sem comprometer a conformidade normativa. O uso de tecnologias de análise de dados e inteligência artificial possibilita personalizar ofertas e fortalecer os processos internos de compliance e mitigação de riscos <a href="#ref2">[2]</a>.

&emsp; Com o objetivo de aprofundar-se no contexto da empresa, o grupo desenvolveu uma análise SWOT, para poder identificar as principais Forças, Fraquezas, Oportunidades e Ameaças que são identificadas quando analisamos a Comgás.

<div align="center">
<sub>Figura 2.1 - Análise SWOT da Comgás</sub> <br>
<img src="img/analises/swot-comgas.png" alt="Analise Swot">
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

**Forças (Strenghts):**

- Liderança de mercado consolidada: Conforme comentado anteriormente, a Comgás é reconhecida como a maior distribuidora de gás natural encanado do Brasil e da América Latina, detendo mais de 30% do mercado nacional de gás natural. Esta posição dominante confere vantagens competitivas significativas e poder de barganha junto a fornecedores e órgãos reguladores.

- Cobertura geográfica estratégica: A área de atuação da empresa abrange regiões economicamente vitais, como a Região Metropolitana de São Paulo, Vale do Paraíba, Baixada Santista e Região Administrativa de Campinas. Estas áreas concentram alto poder aquisitivo, densidade populacional e atividade industrial intensa.

- Infraestrutura consolidada: Por ser uma empresa com muito tempo de mercado, possui muito investimento em infraestrutura, o que resulta numa rede de distribuição bem desenvolvida e capilarizada, criando barreiras naturais à entrada de novos concorrentes e garantindo eficiência operacional.

- Suporte da Holding: Pertencente à Compass (controlada pela Cosan), a Comgás conta com o respaldo financeiro e estratégico de um dos maiores conglomerados brasileiros, facilitando acesso a capital para investimentos e expansão.

- Empresa atrativa para investidores: A empresa está listada na bolsa e apresenta dividend yield atrativo (7,70% para CGAS3 e 8,50% para CGAS5), demonstrando capacidade consistente de geração de caixa e retorno aos acionistas, fazendo assim com que a empresa seja atrativa para investidores.

- Inovação Constante: A empresa possui uma área focada em inovação e sempre estão buscando novos produtos ou formas de inovar dentro dos seus processos operacionais.

**Fraquezas (Weaknesses):**

- Regulamentação Intensa: Como concessionária de serviço público, a Comgás opera sob regulamentação rigorosa da ARSESP, limitando autonomia de precificação e estratégias de crescimento. As revisões tarifárias quinquenais podem impactar significativamente a rentabilidade.

- Dependência de Fornecimento Externo: Aproximadamente 60% do gás distribuído provém da Bolívia via gasoduto Bolívia-Brasil, criando vulnerabilidades geopolíticas e cambiais que podem afetar custos e continuidade do fornecimento.

- Limitações na Diversificação: O modelo de negócio é relativamente concentrado na distribuição de gás canalizado, com limitadas oportunidades de diversificação para outras fontes energéticas ou serviços complementares.

- Necessidade Constante de Resultados: O setor demanda investimentos constantes e significativos em infraestrutura, manutenção e expansão de rede, impactando o fluxo de caixa livre e a capacidade de autofinanciamento, mas além disso, a empresa necessita apresentar resultados constantes devido aos resultados esperados pelos stakeholders (acionistas).

**Oportunidades (Opportunities):**

- Transição Energética: O gás natural está posicionado como combustível de transição para uma matriz energética mais limpa, beneficiando-se das políticas ambientais e compromissos climáticos do Brasil. A descarbonização industrial favorece a adoção do gás natural.

- Crescimento do Pré-sal: O aumento da produção de gás natural nas bacias brasileiras, especialmente no pré-sal, pode reduzir custos de suprimento e diminuir dependência de importações bolivianas.

- Digitalização e Inovação: O crescimento da digitalização e da inovação no Brasil em transformação digital, IoT, e soluções tecnológicas podem otimizar operações, melhorar experiência do cliente e criar novos serviços de valor agregado.

- Expansão do Gás Natural Veicular (GNV): O crescimento da mobilidade sustentável e políticas de incentivo ao GNV podem ampliar o mercado automotivo, tradicionalmente forte para a Comgás.

**Ameaças (Threats):**

- Intensificação da Concorrência: A liberalização do mercado de gás pode atrair novos players, incluindo comercializadoras livres e distribuidoras de outros estados, pressionando margens e participação de mercado.

- Pressões ou Mudanças Regulatórias: Mudanças no ambiente regulatório, incluindo possíveis alterações tarifárias desfavoráveis ou imposição de novos encargos, podem impactar diretamente a rentabilidade.

- Volatilidade Cambial e Geopolitica: A dependência de gás boliviano expõe a empresa a riscos cambiais (preço em dólar) e instabilidade política na Bolívia, que pode afetar contratos de longo prazo. Além disso, destaca-se o fato de que recessões ou desacelerações econômicas impactam diretamente o consumo industrial e comercial, que representam os segmentos de maior valor para a empresa.

- Crescimento de Fontes Alternativas: O avanço de energias renováveis (solar, eólica) e outras tecnologias energéticas pode reduzir a demanda por gás natural em determinados segmentos, especialmente geração elétrica.

&emsp; A análise SWOT da Comgás evidencia uma empresa estrategicamente bem posicionada no mercado brasileiro de gás natural, combinando liderança consolidada com infraestrutura robusta e suporte financeiro sólido. Embora enfrente desafios significativos como a intensa regulamentação e dependência de fornecimento externo, a empresa possui as competências necessárias para aproveitar as oportunidades emergentes da transição energética e do crescimento da produção nacional de gás. O contexto atual do setor, marcado pela busca por maior competitividade e digitalização, alinha-se com as iniciativas já em desenvolvimento pela Comgás e sua frequente inovação, exemplo disso é o presente projeto de monitoramento automatizado de qualidade de atendimento. Dessa forma, a empresa se encontra em posição favorável para não apenas manter sua liderança no mercado, mas também para liderar as transformações tecnológicas e energéticas no Brasil.

## 2.2 Problema

&emsp;O modelo atual de avaliação da qualidade do atendimento telefônico utiliza uma amostragem extremamente limitada, com aproximadamente 1% das ligações analisadas manualmente por analistas. Essa abordagem torna o processo caro, lento e pouco escalável, comprometendo a capacidade de identificar falhas, padrões de comportamento e oportunidades de melhoria em tempo hábil.

&emsp;A baixa representatividade dessa amostra impede que a gestão tenha uma visão real e consistente da experiência do cliente, dificultando a detecção de problemas recorrentes como longos tempos de espera, informações inconsistentes e falhas na resolução de demandas. Além disso, a avaliação manual é subjetiva e varia conforme o analista, o que afeta a padronização dos resultados.

&emsp;Sem uma análise mais ampla e contínua, a empresa perde a chance de obter insights valiosos para melhorar processos, reduzir retrabalhos e alinhar o atendimento às expectativas do cliente, que cada vez mais exigem rapidez, clareza e eficiência. O desafio é criar um processo de monitoramento mais abrangente, automatizado e escalável, capaz de ampliar significativamente a amostragem analisada, reduzir custos e gerar dados concretos para a tomada de decisão.

### 2.2.1 Análise do Impacto do Problema

O atual processo de monitoramento da qualidade de atendimento da Comgás apresenta limitações significativas que impactam diretamente a operação e a experiência do cliente:

- **Escopo atual limitado**: Apenas 1% das chamadas são avaliadas manualmente, o que compromete a representatividade da amostra e pode gerar decisões de qualidade baseadas em dados insuficientes;

- **Risco à experiência do cliente**: Falhas recorrentes de atendimento podem passar despercebidas, reduzindo satisfação e aumentando reclamações e churn;

- **Custo de oportunidade**: Ausência de insights detalhados reduz a eficácia de treinamentos e impossibilita identificar padrões de comportamento em larga escala;

- **Perda de competitividade**: Empresas concorrentes que automatizam seus processos de monitoria tendem a corrigir problemas mais rápido e manter padrões de qualidade mais altos.

#### Impactos na Perspectiva dos Objetivos de Desenvolvimento Sustentável (ODS)

O problema de monitoramento limitado da qualidade de atendimento na Comgás também pode ser analisado sob a perspectiva dos Objetivos de Desenvolvimento Sustentável da ONU, demonstrando como as limitações operacionais afetam objetivos mais amplos de desenvolvimento sustentável:

**ODS 7 - Energia Limpa e Acessível**

- A baixa cobertura de monitoramento pode resultar em falhas não detectadas no atendimento relacionado à distribuição de gás natural, uma fonte de energia mais limpa que o Brasil
- Problemas de atendimento não identificados podem gerar desconfiança e resistência à adoção do gás natural, prejudicando a transição energética sustentável
- A falta de insights sobre dificuldades dos clientes pode impactar negativamente a expansão da rede de distribuição para comunidades menos atendidas

**ODS 8 - Trabalho Decente e Crescimento Econômico**

- O processo manual limitado não oferece feedback adequado para o desenvolvimento profissional dos atendentes, impactando a qualidade do trabalho
- A ausência de dados abrangentes sobre performance dificulta investimentos direcionados em capacitação e melhoria das condições de trabalho
- O crescimento econômico regional pode ser afetado pela baixa qualidade no atendimento a empresas que dependem do gás natural para suas operações

**ODS 9 - Indústria, Inovação e Infraestrutura**

- A limitação tecnológica no monitoramento representa uma barreira à inovação nos processos industriais da própria Comgás
- A falta de dados suficientes impede o desenvolvimento de soluções mais eficientes para a infraestrutura de atendimento
- Empresas industriais clientes podem ter sua produtividade afetada por problemas de atendimento não detectados

**ODS 10 - Redução das Desigualdades**

- Falhas não detectadas no atendimento podem afetar desproporcionalmente grupos vulneráveis que dependem mais do canal telefônico
- A ausência de análise abrangente pode mascarar disparidades no atendimento entre diferentes regiões ou perfis socioeconômicos
- Clientes com menor acesso a canais digitais podem ter suas demandas sub-representadas nas análises limitadas

**ODS 11 - Cidades e Comunidades Sustentáveis**

- Problemas não identificados no atendimento podem impactar o acesso equitativo a serviços essenciais de energia nas comunidades
- A baixa qualidade de monitoramento pode afetar o planejamento urbano sustentável que depende da infraestrutura de gás natural
- Falhas na comunicação com comunidades podem prejudicar projetos de expansão sustentável da rede

**ODS 12 - Consumo e Produção Responsáveis**

- A falta de insights sobre padrões de consumo através do atendimento limita a capacidade de orientar os clientes para uso mais eficiente
- Problemas não detectados podem gerar desperdício de recursos tanto na operação quanto no consumo final
- A ausência de feedback adequado dificulta a promoção de práticas de consumo mais sustentáveis

#### Conexão com o Contexto Nacional

Conforme identificado nas informações sobre os ODS no Brasil, o país enfrenta desafios específicos em "acabar com a pobreza, proteger o meio ambiente e o clima e garantir que as pessoas, em todos os lugares, possam desfrutar de paz e de prosperidade". O setor de distribuição de gás natural, representado pela Comgás, desempenha um papel fundamental nessa agenda, especialmente considerando:

- O gás natural como energia de transição mais limpa comparada a outras fontes fósseis
- A importância do acesso equitativo a serviços energéticos para redução da pobreza
- A necessidade de inovação tecnológica para sustentabilidade ambiental e social

Esses impactos demonstram que a necessidade de uma solução que amplie significativamente a cobertura de monitoramento transcende questões operacionais, conectando-se diretamente com objetivos de desenvolvimento sustentável mais amplos. A automação proposta não apenas resolve limitações técnicas, mas contribui para um modelo de negócio mais alinhado com as metas globais de sustentabilidade.

## 2.3 Visão do Projeto e do Produto

Esta seção define os objetivos estratégicos, escopo e metas do projeto, estabelecendo a direção para o desenvolvimento da solução.

### 2.3.1 Definição Geral do Produto

O produto é uma plataforma de monitoramento automatizado da qualidade de ligações telefônicas, que utiliza inteligência artificial e processamento de linguagem natural para avaliar interações entre atendentes e clientes. A solução realiza a transcrição automática de todas as gravações recebidas, identifica padrões de cordialidade, aderência ao script e indicadores de satisfação, e gera uma pontuação de 0 a 5 para cada chamada. Os resultados são consolidados em um painel simples e intuitivo, permitindo acompanhar tendências, detectar desvios e apoiar a melhoria contínua do atendimento. O objetivo é atingir uma cobertura automatizada de pelo menos 20% das ligações avaliadas após a implantação completa, sem aumento de custo operacional.

A solução visa transformar o processo de avaliação de qualidade de atendimento da Comgás, substituindo parcialmente a análise manual por uma abordagem automatizada que oferece maior cobertura, padronização e eficiência operacional.

Principais limitações do produto:

- Não realiza análise em tempo real das ligações (processamento é assíncrono);
- Não integra diretamente com sistemas internos da Comgás (como CRM ou centrais telefônicas);
- Não oferece coaching ou correção em tempo real para atendentes;
- Não processa grandes volumes simultâneos como sistemas big data.
  Exemplos práticos dessas limitações: o sistema não alerta o atendente durante a chamada, não faz categorização manual de dados, e não disponibiliza relatórios diretamente em sistemas legados.

Quadro visual conectando funcionalidades, problemas resolvidos e limitações:

| Funcionalidade                    | Problema Resolvido                           | Limitação/Exclusão                       |
| --------------------------------- | -------------------------------------------- | ---------------------------------------- |
| Transcrição automática de áudio   | Dificuldade de processar grandes volumes     | Não faz análise em tempo real            |
| Análise automatizada de qualidade | Baixa cobertura e subjetividade na avaliação | Não integra com sistemas internos        |
| Dashboard de resultados           | Falta de visão consolidada e rápida          | Não faz coaching em tempo real           |
| Análise de sentimento             | Falta de detecção precoce de insatisfação    | Não processa grandes volumes simultâneos |

### 2.3.2 Objetivos do Produto

O produto visa transformar a gestão da qualidade de atendimento da Comgás, proporcionando impactos significativos na operação e experiência do cliente através da automação inteligente.

**Impactos e Vantagens Estratégicas:**

**Escalabilidade Operacional:**

- Amplia a cobertura de monitoramento de 1% para 20% das ligações mensais sem aumento de custos operacionais
- Processa até 150 mil ligações mensais de forma automatizada, acompanhando o crescimento acelerado da base de clientes (450 novos clientes/dia)
- Elimina gargalos humanos na avaliação de qualidade, permitindo análise contínua e em tempo hábil

**Padronização e Objetividade:**

- Substitui avaliações subjetivas por critérios técnicos consistentes e replicáveis
- Garante uniformidade na aplicação de padrões de qualidade independentemente do avaliador
- Reduz significativamente a variabilidade nos resultados de avaliação entre diferentes analistas

**Insights Estratégicos para Tomada de Decisão:**

- Identifica padrões de comportamento e tendências em tempo real através de análise de dados agregados
- Detecta automaticamente falhas recorrentes e oportunidades de melhoria no atendimento
- Fornece métricas objetivas para direcionamento de treinamentos e ações corretivas específicas

**Segurança e Conformidade:**

- Implementa protocolos rigorosos de anonimização automática de dados sensíveis desde o início do pipeline
- Garante conformidade com a LGPD através de técnicas de mascaramento de informações pessoais e criptografia
- Estabelece controles de acesso granulares e auditoria completa do processamento de dados
- Assegura deleção automática de gravações após processamento, minimizando riscos de vazamento

**Eficiência Operacional:**

- Reduz drasticamente o tempo médio de avaliação por ligação comparado ao processo manual atual
- Libera recursos humanos especializados para atividades estratégicas de maior valor agregado
- Acelera a identificação e correção de problemas de atendimento, reduzindo retrabalhos

**Experiência do Cliente Aprimorada:**

- Permite detecção precoce de insatisfação através de análise de sentimento em tempo real
- Facilita ações proativas de recuperação de clientes com base em indicadores de qualidade
- Contribui para melhoria contínua da experiência através de feedback estruturado e acionável

**Contribuições para os Objetivos de Desenvolvimento Sustentável (ODS):**

A solução proposta alinha-se diretamente com múltiplos ODS da ONU, demonstrando como a inovação tecnológica pode gerar impactos positivos que transcendem os benefícios operacionais:

- **ODS 7 (Energia Limpa e Acessível)**: Melhora a qualidade do atendimento relacionado à distribuição de gás natural, promovendo maior confiança e adoção desta fonte energética mais limpa, contribuindo para a transição energética sustentável no Brasil

- **ODS 8 (Trabalho Decente e Crescimento Econômico)**: Oferece feedback estruturado e objetivo para desenvolvimento profissional dos atendentes, promovendo melhores condições de trabalho através de capacitação baseada em dados concretos

- **ODS 9 (Indústria, Inovação e Infraestrutura)**: Representa um avanço tecnológico significativo na infraestrutura de atendimento, utilizando IA e PLN para modernizar processos industriais e promover inovação no setor energético

- **ODS 10 (Redução das Desigualdades)**: Garante monitoramento equitativo da qualidade de atendimento, identificando e corrigindo disparidades que possam afetar diferentes grupos socioeconômicos ou regiões geográficas

- **ODS 11 (Cidades e Comunidades Sustentáveis)**: Aprimora o acesso a serviços essenciais de energia através de atendimento de qualidade, contribuindo para o desenvolvimento urbano sustentável e equitativo

- **ODS 12 (Consumo e Produção Responsáveis)**: Facilita a identificação de padrões de consumo e necessidades dos clientes, permitindo orientações mais eficazes para uso responsável e eficiente da energia

**Etapas do Processo Automatizado:**

- Processa arquivos de transcrição de ligações telefônicas previamente anonimizadas
- Avalia cumprimento de padrões de qualidade: cordialidade, aderência ao script, presença de interrupções e uso de palavras-chave esperadas
- Realiza análise de sentimento identificando elementos como linguagem inadequada, tom agressivo, sobreposição de voz e postura do atendente
- Aplica critérios de segurança para validação de conformidade com protocolos internos
- Gera pontuação padronizada por ligação (score de 0 a 5) baseada em critérios técnicos objetivos
- Apresenta resultados através de dashboard intuitivo com médias, desvios, alertas e recomendações acionáveis

### 2.3.3 Fora do Escopo

O produto possui limitações específicas que definem claramente o que não está incluído em seu escopo de funcionalidades:

- Transcrição automática do áudio (speech-to-text), embora possa receber arquivos já transcritos de serviços externos;
- Correção ou coaching em tempo real para os atendentes;
- Análise em tempo real de ligações (o sistema opera de forma assíncrona);
- Categorização ou etiquetagem manual de novos dados;
- Disponibilização em ambiente de produção, nem integração com sistemas internos da Comgás (como CRM ou centrais telefônicas);
- Processamento de grandes volumes de dados simultâneos (não é um sistema big data ou distribuído).

### 2.3.4 Metas do Produto

O produto deve atingir os seguintes objetivos estratégicos e operacionais:

- Cobertura mínima de 20% das chamadas mensais, substituindo (ou complementando) a escuta humana sem aumento de custo operacional;
- Precisão compatível com a avaliação humana, validada por amostragem cruzada;
- Identificação automática de falhas de atendimento com base em critérios objetivos;
- Entrega de relatórios visuais claros e acionáveis, permitindo à equipe de CX identificar padrões de comportamento e priorizar treinamentos;
- Redução do tempo médio de avaliação de qualidade por ligação, comparado ao processo manual atual.

## 2.4 Personas e Jornada do Usuário

### Estudo sobre o Usuário do Sistema de Automação da Análise de Chamadas em Call Centers

**Foco: Analistas de Qualidade de Atendimento da Comgás**

&emsp; As pesquisas indicam que a automação, especialmente por meio do Speech Analytics, oferece aos analistas ferramentas capazes de aumentar a produtividade e a precisão na avaliação das chamadas, minimizando o esforço manual. O artigo da V2 Consulting destaca a importância de dashboards claros e personalizáveis que facilitam a visualização rápida e organizada das métricas de qualidade — exatamente o que os analistas da Comgás apontaram como fundamental para seu trabalho diário.

&emsp; As pesquisas indicam que a automação, especialmente por meio do Speech Analytics, oferece aos analistas ferramentas capazes de aumentar a produtividade e a precisão na avaliação das chamadas, minimizando o esforço manual. O artigo da V2 Consulting destaca a importância de dashboards claros e personalizáveis que facilitam a visualização rápida e organizada das métricas de qualidade — exatamente o que os analistas da Comgás apontaram como fundamental para seu trabalho diário.

&emsp; Complementando, o estudo da PhoneTrack traz exemplos práticos de aplicação, onde sistemas automatizados permitem análises em tempo real, identificação rápida de gargalos e ajuda na definição de treinamentos específicos para agentes. Essa experiência prática reflete diretamente nas respostas dos analistas da Comgás, que desejam sistemas confiáveis, rápidos e capazes de entregar insights acionáveis que melhorem a qualidade do atendimento na operação.

&emsp; As respostas do formulário aplicado aos analistas da Comgás mostram que eles têm ampla experiência (3 a mais de 5 anos) e níveis variados de domínio tecnológico, do intermediário ao avançado. Eles dão grande importância para a resolução efetiva do problema do cliente, empatia e tom da voz, conformidade com scripts e atenção a ligações sensíveis ou recorrentes. Essa priorização reforça a necessidade de um sistema que permita análises precisas e contextualizadas, algo que os estudos ressaltam como possível por meio de análise de voz automatizada e indicadores personalizados.

&emsp; O sistema ideal, segundo os analistas da Comgás, deve apresentar dashboards intuitivos e personalizáveis, garantir a confiabilidade dos dados e ser rápido na entrega das análises. Eles valorizam a capacidade de visualizar a qualidade dos atendimentos em tempo real, com agrupamentos por tema, operador e região, além de relatórios que mostrem tendências, rankings e métricas de resolução, permitindo decisões rápidas e direcionadas. A clareza e ação imediata dessas informações foram destacadas nos estudos como facilitadoras do aprimoramento contínuo do atendimento.

&emsp; Outro ponto importante levantado no estudo de campo e também presente na literatura é a preocupação com a adoção da tecnologia. Resistência inicial, insegurança e sobrecarga cognitiva são barreiras a serem mitigadas por meio de interfaces simples, suporte apropriado e materiais de treinamento em formatos variados, como vídeos explicativos e tutoriais interativos — formatos preferidos pelos próprios analistas da Comgás.

&emsp; Em síntese, os dados coletados com os usuários finais da Comgás reforçam e aprofundam os aprendizados dos estudos da V2 Consulting e PhoneTrack, mostrando que para um sistema automatizado ter impacto real é preciso atender às necessidades específicas do analista, equilibrando produtividade, usabilidade e qualidade da informação.

### 2.4.1 Personas

&emsp; As personas foram definidas para melhor entendimento do público-alvo que irá utilizar o sistema desenvolvido para a Comgás.

&emsp; A primeira persona é a Marina Gomes, atendente de voz terceirizada, 26 anos, divide-se entre trabalho e faculdade. Busca agilidade e eficiência, mas sente falta de ferramentas inteligentes para lidar com alto volume de chamadas. Quer feedbacks claros e apoio digital para facilitar validações e direcionamentos.

<div align="center">
<sub>Figura 2.4.1.1 - Persona: Marina Gomes, Atendente de Voz</sub> <br>
<img src="img/personas/Persona_1.png" alt="Persona:Atendente de Voz">
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

&emsp; A segunda persona é um monitor de qualidade, Gabriel, 32 anos, analítico e focado em melhorar processos. Enfrenta baixa cobertura de auditorias e processos pouco escaláveis. Procura ferramentas para gerar insights, acompanhar métricas e ampliar a avaliação qualitativa.

<div align="center">
<sub>Figura 2.4.1.2 - Persona: Gabriel Jesus, Monitor de Qualidade</sub> <br>
<img src="img/personas/Persona_2.png" alt="Persona: Monitor de Qualidade">
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

&emsp; A última persona é Dona Cida, auxiliar do lar, 54 anos, prefere resolver questões por telefone de forma rápida e clara. Tem dificuldades com canais digitais e etapas de validação. Deseja retorno direto sobre suas solicitações e atendimento empático, mesmo sem vínculo direto à conta.

<div align="center">
<sub>Figura 2.4.1.3 - Persona: Dona Cida, Cliente Final </sub> <br>
<img src="img/personas/Persona_3.png" alt="Persona: Cliente Final">
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

### 2.4.2 Jornada do usuário

&emsp; A jornada do usuário foi realizada para melhor compreensão do fluxo das personas antes de utilizar o nosso sistema e depois da implantação dele. Primeiro, há os passos da jornada e sentimentos da persona antes da solução:

&emsp; Marina precisa de retorno rápido sobre a qualidade dos atendimentos para corrigir erros e melhorar seu desempenho. Atualmente recebe feedbacks demorados e incompletos, o que dificulta ajustes imediatos. Continua atendendo sem saber se está no caminho certo, perdendo oportunidades de melhoria.

<div align="center">
<sub>Figura 2.4.2.1 - Jornada do Usuário Antes: Marina Gomes, Atendente de Voz </sub> <br>
<img src="img/jornadas/Jornada1_ANTES.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

&emsp; Gabriel busca avaliar todas as ligações com precisão para garantir a qualidade do atendimento. Hoje só consegue auditar uma amostra pequena devido ao tempo e processos manuais, perdendo insights importantes. A análise parcial compromete relatórios e decisões estratégicas.

<div align="center">
<sub>Figura 2.4.2.2 - Jornada do Usuário Antes: Gabriel Jesus, Monitor de Qualidade </sub> <br>
<img src="img/jornadas/Jornada2_ANTES.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

&emsp; Dona Cida quer ter certeza de que sua opinião foi ouvida e usada para melhorar o serviço. No momento, não recebe solicitação de avaliação clara e não sabe o que é feito com seu feedback. Isso gera frustração e sensação de que sua experiência não impacta melhorias.

<div align="center">
<sub>Figura 2.4.2.3 - Jornada do Usuário Antes: Dona Cida, Cliente Final </sub> <br>
<img src="img/jornadas/Jornada3_ANTES.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

&emsp; As jornadas depois da solução ser implementada e os sentimentos após atendimento das necessidades foram mapeadas na jornada do usuário abaixo:

&emsp; Agora, ao Marina encerrar a ligação, o sistema processa o áudio, analisa a transcrição e gera um score de qualidade. Recebe feedback imediato com pontos positivos, negativos e ações recomendadas, podendo aplicar ajustes já na próxima chamada.

- Responsabilidades: Consultar painel após cada ligação, aplicar ajustes recomendados, manter boas práticas, reportar inconsistências.
- Expectativas: Reduzir erros e aumentar a satisfação do cliente.

<div align="center">
<sub>Figura 2.4.2.4 - Jornada do Usuário Depois: Marina Gomes, Atendente de Voz </sub> <br>
<img src="img/jornadas/Jornada1_DEPOIS.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

&emsp; Gabriel após a implantação encontra no dashboard relatórios consolidados com scores, palavras-chave e indicadores. A automação cobre 20% das chamadas e filtra as de menor nota, permitindo gerar relatórios completos rapidamente, com insights claros para ações de melhoria.

- Responsabilidades: Monitorar métricas, analisar ligações de baixa nota, criar relatórios, definir ações corretivas.

- Expectativas: Identificar rapidamente problemas e tendências, otimizar tempo de auditoria, melhorar qualidade geral.

<div align="center">
<sub>Figura 2.4.2.5 - Jornada do Usuário Depois: Gabriel Jesus, Monitor de Qualidade </sub> <br>
<img src="img/jornadas/Jornada2_DEPOIS.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

&emsp; Agora Dona Cida recebe uma solicitação simples e rápida de avaliação logo após a ligação. Sua resposta é registrada e associada ao atendimento, gerando indicadores de satisfação. Percebe melhorias concretas no serviço e até recebe agradecimentos personalizados.

- Responsabilidades: Responder avaliação, fornecer feedback sincero, relatar pontos positivos e negativos, acompanhar melhorias.
- Expectativas: Ser ouvida, ver ações baseadas no feedback, ter atendimento mais rápido, aumentar confiança na empresa.

<div align="center">
<sub>Figura 2.4.2.6 - Jornada do Usuário Depois: Dona Cida, Cliente Final </sub> <br>
<img src="img/jornadas/Jornada3_DEPOIS.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

### 2.4.3 Fluxo do usuário no sistema

&emsp; Esta seção documenta o fluxo completo de navegação do usuário, detalhando cada funcionalidade disponível no sistema.

<div align="center">
<sub>Figura 2.4.3 - Fluxo do Usuário </sub> <br>
<img src="img/fluxos/fluxo.png" alt="Fluxo do Usuário">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>

#### Acesso ao Sistema

O usuário inicia acessando a plataforma de monitoramento de qualidade das chamadas da Comgás. Caso não possua conta, deve realizar o cadastro. Se já tiver conta, faz login com email e senha. Em caso de erro no login, pode redefinir a senha.

#### Dashboard Principal

Após o login bem-sucedido, o usuário acessa o dashboard principal, onde visualiza métricas gerais de qualidade das chamadas e tem acesso a cinco funcionalidades:

- **Filtrar dados**: Aplica filtros por período, atendente, tipo de chamada, score de qualidade ou sentimento
- **Pesquisar dados**: Utiliza a barra de busca para encontrar chamadas específicas ou informações de atendentes
- **Notícias**: Navega para atualizações do sistema e comunicados internos
- **Atendimentos**: Acessa a lista detalhada de chamadas com informações de qualidade e sentimento
- **Upload**: Vai para a tela de upload das gravações de chamadas para análise

#### Informações Visualizadas

A plataforma apresenta dados sobre:

- **Análise de Qualidade**: Score de performance do atendente baseado no cumprimento do script definido
- **Análise de Sentimento**: Classificação emocional da chamada (positivo, neutro, negativo)
- **Métricas por Atendente**: Performance individual e evolução temporal
- **Relatórios de Conformidade**: Aderência aos procedimentos estabelecidos pela Comgás
- **Dashboards Analíticos**: Gráficos e indicadores de performance geral do call center

#### Tela de Atendimentos

Na tela específica de atendimentos, o usuário visualiza a lista completa de chamadas analisadas, podendo filtrar por score de qualidade, sentimento, atendente ou período, além de buscar chamadas específicas.

#### Upload de Gravações

Na tela de upload, supervisores e gestores podem fazer upload das gravações de chamadas para que o sistema realize automaticamente a análise de qualidade (verificação do script) e análise de sentimento.

#### Finalização

Após visualizar os resultados, o usuário pode continuar navegando entre as diferentes funcionalidades, aplicar novos filtros ou encerrar sua sessão através do logout.

## 2.5 Modelagem do Fluxo de Negócio

&emsp;A modelagem do fluxo de negócio é fundamental para compreender como a solução de monitoramento de qualidade de atendimento se integra aos processos organizacionais da Comgás. Esta seção apresenta uma análise detalhada da cadeia de valor que sustenta o projeto, mapeando desde a captação das interações de atendimento até a geração de insights estratégicos para a tomada de decisão.

&emsp;O fluxo proposto visa transformar dados não estruturados de conversas telefônicas em informações estruturadas e acionáveis, permitindo que a empresa monitore e melhore continuamente a qualidade do atendimento ao cliente. A modelagem abrange tanto o estado atual dos processos (AS-IS) quanto a proposta de transformação digital (TO-BE), evidenciando os benefícios e impactos da implementação da solução automatizada.

## 2.5.1 Cadeia de Valor

&nbsp;&nbsp;&nbsp;&nbsp;O projeto adota uma cadeia de valor estruturada para transformar interações de atendimento em dados analisáveis, capazes de apoiar decisões estratégicas e melhorar a experiência do cliente (CX). Esse fluxo integra a captação das interações, seu processamento, análise automática, visualização em dashboards e validação.

&nbsp;&nbsp;&nbsp;&nbsp;O processo inicia na Central de Atendimento, onde as conversas são captadas e anonimizadas, garantindo a privacidade dos dados. Em seguida, no Processo de Dados, os áudios são transcritos para texto, normalizados e segmentados por turnos.

&nbsp;&nbsp;&nbsp;&nbsp;A Análise Automática aplica técnicas de Processamento de Linguagem Natural (NLP) para extrair métricas como cordialidade, aderência a scripts, tempo de fala, interrupções e palavras-chave, além de realizar análise de sentimento e identificar eventos críticos. Cada interação recebe um score que permite comparações objetivas.

&nbsp;&nbsp;&nbsp;&nbsp;Na etapa de Dashboard, os resultados são consolidados e exibidos em relatórios e painéis interativos, permitindo acompanhamento em tempo real. Em Validação, compara-se a análise automática com a manual para medir a acurácia do modelo.

&nbsp;&nbsp;&nbsp;&nbsp;Por fim, na fase de CX/Decisão, os dados validados geram insights e recomendações de melhoria, criando um ciclo contínuo de aprimoramento da qualidade no atendimento.

<div align="center">
<sub>Figura 2.5.1 - Cadeia de valor </sub> <br>
<img src="img/analises/cadeia_de_valor.png" alt="Jornada do Usuário: Cliente Final">

<sup>Fonte: Material produzido pelos autores (2025).</sup>

</div>
&nbsp;&nbsp;&nbsp;&nbsp;A cadeia de valor apresentada demonstra como a integração entre tecnologia, análise inteligente e tomada de decisão pode transformar dados brutos de interações em informações estratégicas de alto valor. Ao adotar esse processo, a organização ganha capacidade de identificar padrões, antecipar problemas e promover ações corretivas de forma ágil, elevando a eficiência operacional e a satisfação do cliente.

## 2.5.2 Fluxo de Negócio Proposto (AS-IS e TO-BE)

&emsp; A seguir, a descrição do fluxo de negócio atual (AS-IS) para o monitoramento da qualidade das chamadas na central de atendimento da Comgás.

<div align="center">
<sub>Figura 2.5.2.1 - Diagrama do Fluxo de Negócio AS-IS</sub><br>
<img src="img/fluxos/bpmn-AS-IS.jpg" width="50%"><br>
<sup>Fonte: Material produzido pelos autores (2025) </sup>
</div>

&emsp; Este diagrama representa o processo predominantemente manual de monitoria e avaliação da qualidade do atendimento telefônico, realizado por uma equipe especializada.

### Fluxo do Processo AS-IS:

#### Raia "Sistema de Telefonia"

- **Início**

  - O processo se inicia com a chamada iniciada.
  - O atendente realiza o atendimento com o cliente.

- **Grava e armazena a chamada**
  - O sistema de telefonia grava a interação entre o atendente e o cliente e a armazena no repositório.

#### Raia "Analista"

- **Seleciona manualmente pequena fração das chamadas gravadas**

  - Um analista de qualidade seleciona manualmente uma pequena fração das chamadas gravadas para análise (aproximadamente 1% do volume total).

- **Escuta e analisa a gravação**

  - O analista ouve atentamente a gravação completa da chamada selecionada.

- **Verifica conformidade (checklist)**

  - O analista utiliza um checklist de qualidade para verificar se todos os procedimentos e padrões de excelência foram cumpridos pelo atendente.

- **Gateway de Decisão: Aderente aos Padrões?**
  - Com base na análise, o analista decide se o atendimento está em conformidade com os critérios de qualidade.
  - **Caminho "Sim":** Se o atendimento foi satisfatório, a análise é registrada e arquivada.
    - **Análise registrada e arquivada**
    - **Processo Concluído**
  - **Caminho "Não":** Se são identificadas falhas ou pontos de melhoria, o analista documenta os desvios.
    - **Documenta falhas e/ou pontos de melhoria**
    - **Processo Concluído**

A seguir, a descrição do fluxo de negócio **TO-BE** utilizando diagramação BPMN, com o objetivo de reduzir o processo manual e maximizar resultados sem aumento de custo:

<div align="center">
<sub>Figura 2.5.2.2 - Diagrama do Fluxo de Negócio TO-BE</sub><br>
<img src="img/fluxos/bpmn-TO-BE.jpg" width="50%"><br>
<sup>Fonte: Material produzido pelos autores (2025) </sup>
</div>

&emsp; Este diagrama representa um processo automatizado de análise de qualidade de atendimento, utilizando tecnologias de processamento de áudio e análise de sentimentos para avaliar chamadas de atendimento ao cliente.

### Fluxo do Processo TO-BE:

#### Raia "Sistema de Telefonia"

- **Início do Processo**

  - O processo inicia com a chamada
  - Evento de início: círculo verde simples

#### Raia "Solução Automatizada"

- **Recebe áudio da ligação**

  - O sistema recebe o arquivo de áudio da chamada gravada
  - Início do processamento automatizado

- **Transcreve o áudio para texto (Speech-to-Text)**

  - Conversão automática do áudio em texto utilizando tecnologia de reconhecimento de voz
  - Preparação para análises textuais

- **Análise de qualidade**

  - Avaliação automatizada da qualidade do atendimento baseada na transcrição

- **Análise de sentimentos**

  - Processamento do texto para identificar o tom e sentimento da conversa
  - Utilização de algoritmos de análise emocional

- **Categorização**

  - Classifica a chamada em categorias específicas
  - Classificação da chamada em categoria apropriada baseada nas análises

- **Gravação de Score**

  - Atribuição de pontuação/nota para a qualidade do atendimento
  - Registro quantitativo da performance

- **Envia os dados para o dashboard**
  - Transmissão dos resultados para interface de visualização

#### Raia "Analista"

- **Gateway de Decisão: A análise indica um problema?**

  - Ponto de verificação onde o analista avalia se há necessidade de intervenção
  - Representado por losango amarelo com caminhos "Sim" e "Não"

- **Caminho "Sim":**

  - **Analisa a chamada em detalhes para a ação**
  - Investigação aprofundada da chamada problemática

- **Processo Concluído**

  - Fim do processo com círculo vermelho (término após ação)

- **Caminho "Não":**

  - **Arquiva a análise**
  - Armazenamento da análise sem necessidade de ação imediata

- **Processo Concluído**

  - Fim do processo com círculo vermelho (término padrão)

- **Acessa o dashboard com os resultados**
  - Visualização consolidada de todas as análises e métricas
  - Interface para monitoramento contínuo da qualidade

### Principais Melhorias do Processo

- **Automatização Completa:** Eliminação da análise manual de chamadas
- **Processamento em Tempo Real:** Análise imediata após o término da chamada
- **Análise Objetiva:** Uso de algoritmos para reduzir subjetividade na avaliação
- **Escalabilidade:** Capacidade de processar grande volume de chamadas simultaneamente
- **Dashboard Centralizado:** Visualização consolidada para tomada de decisões
- **Intervenção Seletiva:** Foco apenas em casos que realmente necessitam atenção do analista

### Tecnologias Envolvidas

- **Speech-to-Text:** Conversão de áudio para texto
- **Análise de Sentimentos:** Processamento de linguagem natural para identificar emoções
- **Categorização Automática:** Algoritmos de classificação
- **Sistema de Scoring:** Atribuição automatizada de notas
- **Dashboard Interativo:** Interface de visualização de dados

## 2.6 Matriz de Risco do Projeto

<div align="center">
<sub>Figura 2.6.1 - Matriz de Risco e Oportunidades</sub><br>
<img src="../documentos/img/analises/Risk.png" width="80%"><br>
<sup>Fonte: Material produzido pelos autores (2025)</sup>
</div>

---

### Descrição Geral dos Riscos

**Dependência de serviços cloud externos**

- **Probabilidade:** 70 
- **Impacto:** Muito Alto
- Risco de indisponibilidade do Azure Speech-to-Text ou aumento súbito de custos por token processado, impactando diretamente a funcionalidade core do sistema de transcrição de reuniões corporativas.
- **Mitigação:** definir provedores alternativos (Google Cloud Speech API, AWS Transcribe), planejar contingência para serviços essenciais.

**Vazamento de dados sensíveis de clientes**

- **Probabilidade:** 10 
- **Impacto:** Muito Alto
- Dados confidenciais de podem vazar durante upload para APIs externas ou armazenamento temporário, violando LGPD e expondo informações estratégicas empresariais.
- **Mitigação:** implementar criptografia end-to-end, controle de acesso baseado em roles e auditoria de segurança com logs detalhados.

**Dados de áudio insuficientes para treinamento**

- **Probabilidade:** 50 
- **Impacto:** Moderado
- Falta de diversidade em sotaques brasileiros, ruídos de ambiente corporativo e terminologia técnica específica do cliente compromete a acurácia do modelo em cenários reais de reuniões empresariais.
- **Mitigação:** buscar datasets públicos brasileiros, gerar dados sintéticos com ruídos típicos de escritórios e coletar amostras reais dos ambientes do cliente.

**Falha na transcrição de áudio**

- **Probabilidade:** 30 
- **Impacto:** Alto
- O modelo pode apresentar erros significativos ao transcrever jargões empresariais, nomes próprios de pessoas/empresas e termos técnicos específicos do domínio do cliente, comprometendo a qualidade das atas geradas.
- **Mitigação:** revisão manual por amostragem em terminologias críticas, combinar diferentes modelos de STT e implementar dicionário personalizado.

**Performance lenta no processamento de áudio**

- **Probabilidade:** 10 
- **Impacto:** Alto
- Processamento de reuniões longas (2+ horas) pode exceder timeouts de APIs externas e gerar experiência frustrante para usuários que esperam resultados em tempo hábil para tomada de decisões.
- **Mitigação:** implementar chunking inteligente de áudio, usar processamento assíncrono com notificações e considerar instâncias GPU.

**Desorganização na priorização das tasks**

- **Probabilidade:** 30 
- **Impacto:** Moderado
- Backlog mal estruturado pode levar ao foco em features secundárias (dashboards elaborados) ao invés do core MVP (transcrição + sumarização básica), atrasando entregas críticas.
- **Mitigação:** estabelecer critérios MoSCoW claros, realizar reuniões semanais de alinhamento com stakeholders e definir definition of done por sprint.

**Baixa acurácia do modelo de NLP**

- **Probabilidade:** 30 
- **Impacto:** Baixo
- Resultados pouco confiáveis na análise de sentimento e extração de insights de reuniões corporativas podem gerar interpretações equivocadas sobre o clima organizacional e decisões estratégicas.
- **Mitigação:** refinar hiperparâmetros com dados corporativos, realizar validação cruzada em contexto empresarial, usar embeddings treinados em textos corporativos.

**Dificuldade em validação com dados reais**

- **Probabilidade:** 10 
- **Impacto:** Muito Baixo
- Falta de acesso a reuniões corporativas reais para validação pode gerar discrepâncias entre performance em ambiente controlado e uso prático em diferentes contextos empresariais.
- **Mitigação:** estabelecer parcerias com clientes para dados piloto, criar simulações realistas de reuniões e envolver usuários finais para feedback iterativo.

---

### Plano de Mitigação

<div align="center">
<sup>Quadro 2.6.1 - Plano de Mitigação</sup>

| Risco                                    | Ação de Mitigação                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------- |
| Dependência de serviços cloud externos   | Definir provedores alternativos; planejar contingência para serviços essenciais |
| Vazamento de dados sensíveis             | Implementar criptografia, controle de acesso e auditoria de segurança           |
| Dados insuficientes para treinamento     | Buscar datasets públicos, gerar dados sintéticos e coletar novos exemplos       |
| Falha na transcrição de áudio            | Revisão manual por amostragem, combinar diferentes modelos de STT               |
| Performance lenta no processamento       | Otimizar código, usar processamento paralelo, considerar GPU                    |
| Desorganização na priorização de tasks   | Backlog priorizado, reuniões semanais de alinhamento                            |
| Baixa acurácia do modelo de NLP          | Refinar hiperparâmetros, validação cruzada, uso de embeddings mais robustos     |
| Dificuldade em validação com dados reais | Planejar coletas de dados reais, envolver usuários para feedback                |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

### Descrição Geral das Oportunidades

**Redução de dependência de serviços cloud externos**

- **Probabilidade:** 70 
- **Impacto:** Alto
- O risco de dependência de terceiros abre a oportunidade de explorar soluções híbridas ou on-premise, reduzindo custos e aumentando autonomia.
- **Ação:** pesquisar alternativas open-source e desenvolver protótipos locais.

**Fortalecimento das práticas de segurança**

- **Probabilidade:** 70 
- **Impacto:** Muito Alto
- O risco de vazamento de dados gera a oportunidade de implementar padrões de segurança mais robustos, que podem se tornar diferencial competitivo.
- **Ação:** adotar anonimização dos dados e obter controle de acesso.

**Expansão do dataset e melhoria do modelo**

- **Probabilidade:** 50 
- **Impacto:** Moderado
- O risco de dados insuficientes pode ser revertido em oportunidade de ampliar e diversificar o dataset, tornando o modelo mais inclusivo e preciso.
- **Ação:** buscar parcerias para coleta de dados reais e aplicar data augmentation.

**Aprimoramento da acurácia da transcrição**

- **Probabilidade:** 30 
- **Impacto:** Alto
- O risco de falhas na transcrição cria a oportunidade de testar e comparar diferentes abordagens de STT, aumentando a qualidade final.
- **Ação:** aplicar ensemble de modelos e validação cruzada em diferentes cenários.

**Otimização de performance**

- **Probabilidade:** 10 
- **Impacto:** Alto
- O risco de lentidão no processamento pode se tornar oportunidade de otimizar código e infraestrutura, resultando em ganhos de eficiência.
- **Ação:** explorar paralelismo, GPUs e profiling de desempenho.

**Melhoria da organização do time**

- **Probabilidade:** 90 
- **Impacto:** Muito alto
- O risco de desorganização nas tasks abre a oportunidade de fortalecer a cultura ágil e melhorar a comunicação da equipe.
- **Ação:** implementar cerimônias regulares de Scrum/Kanban e ferramentas de acompanhamento.

**Avanço em técnicas de NLP**

- **Probabilidade:** 70 
- **Impacto:** Moderado
- O risco de baixa acurácia em NLP pode virar oportunidade de adotar técnicas mais modernas e robustas, elevando o nível técnico do time.
- **Ação:** utilizar embeddings mais avançados (ex. BERT) e ajustar hiperparâmetros.

**Validação real com usuários**

- **Probabilidade:** 30 
- **Impacto:** Moderado
- O risco de dificuldade em validação cria a oportunidade de engajar usuários desde cedo, gerando feedbacks e aumentando a aderência do produto.
- **Ação:** conduzir testes piloto e coletas colaborativas de dados.

## 2.6.1 Matriz de Risco do Projeto

Uma matriz de risco é uma ferramenta que tem objetivo identificar e avaliar riscos dentro de uma organização, além de definir oportunidades para o projeto. Fornecendo uma visualização dos potenciais problemas que podem impactar um projeto ou processo, classificando-os com base na probabilidade de ocorrência e na gravidade de suas consequências.

<div align="center">
<sup>Quadro 2.6.1.1 - Matriz de Risco</sup>

| Tipo         | Tópico                                            | Explicação                                                                                                                                                                                                                                                                                                                     | Mitigação                                                                                                                                                                                                                                                                                                                                      |
| ------------ | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ameaça       | Problemas de privacidade e segurança de dados     | O manuseio de áudios e transcrições de chamadas reais pode resultar em vazamentos ou violações de anonimização, potencialmente infringindo regulamentações como a LGPD, especialmente em um contexto de CX com dados sensíveis de clientes.                                                                                    | Implementar protocolos de anonimização automática desde o início do pipeline de processamento, utilizando técnicas como mascaramento de dados sensíveis e criptografia para armazenamento temporário. Garantir a deleção automática de gravações ao final.                                                                                     |
| Ameaça       | Dependência e Qualidade dos Dados                 | O projeto depende de dados anotados e padronizados fornecidos pela Comgás, sem inclusão de coleta ou pré-processamento extenso, o que pode levar a conjuntos de dados insuficientes ou de baixa qualidade, prejudicando o treinamento de modelos de ML e a acurácia geral da solução automatizada.                             | Realizar uma verificação inicial da qualidade dos dados fornecidos pela Comgás num primeiro momento, incluindo testes de padronização. Se deficiências forem identificadas, solicitar ajustes via ponto focal (Camilla Barros) e usar dados simulados.                                                                                         |
| Ameaça       | Complexidade Técnica                              | Integrar tecnologias como NLP, reconhecimento de áudio e pipelines de nuvem em um protótipo, com limitações acadêmicas de recursos, pode aumentar a complexidade, resultando em erros de implementação que atrasam o desenvolvimento e reduzem a escalabilidade do MVP.                                                        | Dividir o escopo em user stories menores e gerenciáveis no backlog, focando em componentes modulares. Aproveitar bibliotecas pré-existentes na nuvem parceira e realizar pair programming entre membros da equipe para compartilhar conhecimento.                                                                                              |
| Ameaça       | Falha na Acurácia do Modelo                       | Modelos de AI podem falhar em atingir precisão comparável à avaliação humana devido a dados limitados ou código mal otimizado, afetando a validação do MVP e a meta de monitorar 20% das ligações.                                                                                                                             | Incorporar validações cruzadas no MVP, comparando resultados automáticos com avaliações humanas em amostras pequenas. Usar métricas de performance para iterar o modelo, ajustando hiperparâmetros e incorporando feedback do professor orientador para refinar o treinamento com dados limitados.                                             |
| Ameaça       | Membro ausente                                    | Em uma equipe de 8 membros, a ausência de um deles pode sobrecarregar os demais, impactando a qualidade e o prazo de entrega.                                                                                                                                                                                                  | Adotar práticas onde cada membro aprende tarefas básicas dos outros durante o dev e definir papéis rotativos para evitar gargalos. Manter um plano de contingência com redistribuição de tarefas via Trello.                                                                                                                                   |
| Ameaça       | Viés e Justiça do Modelo de IA                    | Modelos treinados em dados não diversificados podem introduzir viés em análises de sentimento ou qualidade (ex.: detecção desigual de cordialidade em diferentes sotaques), levando a avaliações injustas e problemas éticos, especialmente em um serviço público como distribuição de gás com base diversificada de clientes. | Incluir testes de viés no pipeline de ML, como análise de distribuição de dados por sotaques ou demografias, e aplicar técnicas de mitigação como reamostragem ou fair-ML libraries.                                                                                                                                                           |
| Oportunidade | Aumento da monitoria de qualidade sem custo extra | Ao automatizar a análise de ligações com AI, o projeto pode elevar a monitoria de 1% para pelo menos 20% sem impactos financeiros adicionais, alinhando-se ao crescimento acelerado da Comgás (450 novos clientes/dia) e otimizando os custos operacionais.                                                                    | Priorizar a demonstração de escalabilidade no MVP, simulando análises em volumes maiores de dados para destacar o ganho de 1% para 20% de cobertura. Além de uma possível integração das métricas de custo-benefício no dashboard final.                                                                                                       |
| Oportunidade | Potencial de Escalabilidade                       | A solução automatizada, oferece escalabilidade para lidar com 120-150 mil ligações mensais, permitindo expansão futura sem limitações humanas e integrando-se à estratégia de digitalização da empresa.                                                                                                                        | Projetar o pipeline com modularidade para facilitar expansões futuras, testando em cenários simulados de alto volume (ex.: 150 mil ligações). Colaborar com o time de dados da Comgás para alinhar e incluir recomendações de integração com nuvem no relatório final, explorando o crescimento da base de clientes como alavanca para adoção. |
| Oportunidade | Integração entre canais humanos e digitais        | Com 94% dos atendimentos já digitais, o protótipo pode gerar insights que aprimoram a integração entre canais (ex.: WhatsApp e telefone), melhorando a experiência do cliente de forma inteligente e alinhada aos pilares estratégicos da Comgás.                                                                              | Expandir o escopo do dashboard para incluir insights comparativos entre canais, usando análises de sentimento para identificar padrões.                                                                                                                                                                                                        |
| Oportunidade | Redução de limitações na avaliação manual         | Substituindo escutas manuais por automação, o modelo reduz limitações de escala e subjetividade, permitindo análises objetivas e replicáveis em critérios como scripts e interrupções, elevando o padrão de qualidade.                                                                                                         | Enfatizar a objetividade da automação em critérios como scripts e interrupções durante a validação do MVP, comparando com o processo atual. Gerar relatórios agregados no dashboard para demonstrar replicabilidade.                                                                                                                           |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

---

<br></br>

<div align="center">
<sub>Figura 2.6.1.1 - Matriz de Risco & Oportunidades</sub>

<img src="../documentos/img/analises/Matriz_Risco_Flamas.png" alt='Matriz de Risco' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

## 2.7 Ideação

&emsp; Esta seção apresenta um bainstorming de features possíveis para a solução de análise inteligente de atendimento da Comgás. Aqui exploramos diferentes features que poderiam fazer parte da solução final, desde as mais essenciais até features complementares, para depois definirmos o que realmente entrará no MVP.

**Funcionalidades do Sistema**

- **Transcrição de Áudios**: O sistema deve ser capaz de converter automaticamente gravações de chamadas e atendimentos em texto estruturado para análise posterior.

- **Análise de Qualidade de Atendimento**: Após a transcrição, a plataforma analisa o texto para identificar e avaliar a qualidade da chamada baseada em critérios predefinidos.

- **Dashboard Analítico**: Painel principal com gráficos e indicadores visuais apresentando as principais métricas e informações relacionadas aos atendimentos realizados.

- **Verificação de Conformidade**: Validação automática se o atendimento foi realizado seguindo os protocolos de qualidade e procedimentos corretos estabelecidos pela Comgás.

- **Categorização de Atendimentos**: Classificação dos atendimentos por tipo de solicitação e identificação do principal problema reportado pelo cliente.

**Funcionalidades Complementares**

- **Classificação por Urgência**: O sistema deve classificar automaticamente cada atendimento transcrito de acordo com o nível de urgência e necessidade, priorizando casos críticos.

- **Integração com WhatsApp**: Expansão da análise para atendimentos realizados via mensagens do WhatsApp, ampliando o escopo de canais monitorados.

- **Síntese por Áudio**: Funcionalidade de conversão texto-para-áudio que permite retornar os resultados das análises em formato de áudio para facilitar o consumo das informações.

## 2.8 Canvas do Projeto

O Canvas de Proposta de Valor para a Ferramenta de Automação para Monitoria de Atendimentos oferece uma visão do MVP com reconhecimento de áudio e PLN para a Comgás. Este complemento contextualiza as seções com base no escopo do projeto, funcionalidades, métricas e objetivos estratégicos.

Primeiro, define-se os perfis de usuários representativos, como atendentes, monitores de qualidade e clientes finais. Elas capturam necessidades variadas, guiando um design que visa o usuário, para melhorar feedbacks e satisfação em um contexto de alto volume de atendimentos. Logo, temos a jornada, que descreve o fluxo do usuário: do input de transcrições ao processamento com o modelo, para a geração de scores e sua visualização no dashboard, com validação de resultados.

Com isso, a proposta do MVP, é uma ferramenta automatizada para analisar gravações de chamadas, gerando scores de qualidade via PLN. Além de incluir uma aplicação web com dashboards para visualização, alinhando-se ao parceiro. A partir disso, espera-se aumentar a monitoria de 1% para pelo menos 20% das ligações, automatizando análises de qualidade e sentimento para insights.

Partindo para as funcionalidades, elas abrangem análises de qualidade e sentimento, processamento e geração de pontuações das avaliações. Desenvolvidas modularmente em nuvem, elas priorizam a integração. Onde serão 5 sprints de 2 semanas (10 semanas totais), com custos hipotéticos de R$174.000 para equipe e tecnologia. Por fim, as métricas, que incluem aumento de cobertura de monitoria, equalidade de custos por análise, acurácia comparativa com avaliações humanas.

<div align="center">
<sub>Figura 2.8 - Canvas MVP</sub>

<img src="../documentos/img/analises/CanvasMVP.png" alt='Canvas MVP' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

### 2.8.1 Aprendizados da Sprint 1 e Atualizações do Canvas

&emsp;Com base na Sprint 1, foram coletados aprendizados relevantes a partir da gestão do projeto e das primeiras validações de alinhamento com stakeholders. Os principais pontos que impactam o Canvas de Proposta de Valor são:

- **Segmentos de Clientes (refinados):** foco ampliado em monitores de qualidade e supervisores de operações, que demandam indicadores acionáveis e validação ágil de conformidade. Atendentes permanecem como usuários indiretos via feedbacks estruturados.
- **Proposta de Valor (ajustada):** priorização de cobertura ampliada de monitoria (meta ≥20%) e padronização objetiva das avaliações; reforço na redução do tempo de feedback para <24h e integração fluída com processos existentes.
- **Canais:** manutenção do dashboard web como canal principal de entrega de valor para analistas/supervisores; priorização futura de integração com canais adicionais (ex.: BI) tratada como evolução pós-MVP.
- **Relações com Clientes:** ênfase em transparência de regras de scoring e evidências textuais por critério para aumentar confiança dos usuários e reduzir resistência à adoção.
- **Recursos-Chave:** dados transcritos e taxonomias de atendimento, modelos de PLN para scoring/compliance e infraestrutura em nuvem com observabilidade (logs e métricas) para confiabilidade operacional.
- **Atividades-Chave:** pipeline de ingestão/transcrição, classificação por categoria, avaliação de checklist e análise de sentimento; validação cruzada com rótulos humanos para aferir acurácia.
- **Parcerias-Chave:** provedores de STT/TTS e serviços cloud; coordenação com áreas de CX/Qualidade do parceiro para critérios e validações.
- **Estrutura de Custos:** horas de equipe e serviços cloud, mantendo o objetivo de custo por análise inferior à avaliação manual.
- **Fontes de Receita/Benefícios:** ganhos operacionais (escala e padronização), redução de retrabalho e insights para treinamento dirigido.

Evidências utilizadas neste ajuste derivam da documentação de gestão de projeto, especialmente `documentos/GestaoProjeto.md` (Sprint 1: pontos fortes/fracos e ações de melhoria), e das seções de requisitos e métricas deste documento (`RNFs` de desempenho/usabilidade e metas de cobertura/tempo de feedback). Esses aprendizados direcionam a priorização do MVP para garantir adesão dos usuários de qualidade, clareza das regras e entregas mensuráveis.

## 2.9 Business Drivers

&emsp; A Comgás, como maior distribuidora de gás natural canalizado da América Latina, enfrenta o desafio de escalar seus processos de monitoramento de qualidade em um cenário de crescimento acelerado (450 novos clientes por dia). O modelo atual de avaliação manual, que analisa apenas 1% das ligações, se tornou um gargalo operacional que limita a capacidade da empresa de garantir padrões consistentes de excelência no atendimento.

### Critérios para Medir a Qualidade do Atendimento

A qualidade do atendimento será avaliada por critérios objetivos extraídos do diálogo, incluindo:

- Cumprimento do script e protocolos (aderência ao roteiro de atendimento)
- Cordialidade, postura e linguagem utilizada pelo atendente
- Tempo de resposta e resolução do problema
- Detecção de interrupções, sobreposição de voz ou linguagem inadequada
- Identificação correta do cliente e da demanda/problema
- Análise de sentimento (positivo, neutro, negativo)
- Pontuação final (score 0-5) baseada em checklist e pesos definidos

Esses critérios são aplicados automaticamente pela plataforma, permitindo avaliações padronizadas e comparáveis entre diferentes atendentes e períodos.

### Uso dos Indicadores e Taxonomia para Melhoria dos Serviços

A plataforma gera indicadores e taxonomias (ex: tipo de demanda, perfil do cliente, motivo do contato) que permitem:

- Identificar clientes e demandas recorrentes, facilitando o direcionamento de casos críticos
- Mapear problemas por categoria (emergência, religação, contas, reclamação, elogio)
- Direcionar treinamentos específicos para atendentes com base em falhas detectadas
- Otimizar roteamento de chamadas e priorização de atendimentos urgentes
- Propor melhorias nos scripts e processos a partir dos insights extraídos
- Gerar alertas automáticos para supervisores em casos de baixa qualidade ou insatisfação

Exemplo prático: ao identificar que clientes com determinado perfil apresentam demandas recorrentes de religação, a equipe pode revisar o processo ou script para reduzir o tempo de resolução e aumentar a satisfação. Da mesma forma, a análise de sentimento e categorização automática permite ações proativas para recuperar clientes insatisfeitos.

A implementação de PLN revolucionará três pilares fundamentais do negócio:

**1. Escalabilidade Operacional**

- **Situação Atual:** Análise manual limitada a ~1% das 120-150 mil ligações mensais
- **Transformação:** Cobertura automatizada de ≥20% das ligações sem aumento proporcional de custos
- **Impacto:** Multiplicação por 20x da capacidade de monitoramento mantendo os mesmos recursos humanos

**2. Objetividade e Padronização**

- **Situação Atual:** Avaliações subjetivas que variam conforme o analista
- **Transformação:** Critérios padronizados aplicados consistentemente via algoritmos de PLN
- **Impacto:** Eliminação de viés humano e garantia de aplicação uniforme dos critérios de qualidade

**3. Agilidade na Tomada de Decisão**

- **Situação Atual:** Feedback tardio e insights limitados sobre padrões de atendimento
- **Transformação:** Análise em tempo quase real com identificação automática de problemas críticos
- **Impacto:** Correções proativas e treinamentos direcionados baseados em dados concretos

### 2.9.1 Fluxos de Negócios Automatizados

**Fluxo 1: Classificação Inteligente e Roteamento de Demandas**

**Processo Atual (AS-IS):**

- Ligações categorizadas manualmente ou por menu telefônico básico
- Direcionamento baseado na escolha do cliente, sem validação de conteúdo
- Identificação de urgências apenas por palavras-chave simples

**Processo Automatizado (TO-BE):**

- **Análise de Intenção:** PLN identifica automaticamente a categoria principal (emergência, religação, contas, comercial) com base no conteúdo completo da conversa
- **Classificação por Tags:** Sistema atribui tags secundárias (urgente, reclamação, elogio, dúvida técnica) para refinamento do direcionamento
- **Validação de Roteamento:** Confirma se o atendimento foi direcionado corretamente comparando intenção detectada vs. departamento que atendeu

**Indicadores Computacionais:**

- **Precisão de Classificação:** ≥85% de acurácia na categorização automática
- **Tempo de Classificação:** <2 segundos por transcrição processada
- **Taxa de Redirecionamento:** Redução de ≥30% em transferências desnecessárias
- **Confiança do Modelo:** Score de confiança ≥0.8 para classificações automáticas

**Fluxo 2: Monitoramento Proativo de Qualidade e Compliance**

**Processo Atual (AS-IS):**

- Avaliação manual de checklist em amostra de ~1% das ligações
- Feedback para atendentes após 5-10 dias úteis
- Identificação de padrões problemáticos apenas em revisões mensais/trimestrais

**Processo Automatizado (TO-BE):**

- **Análise de Compliance:** Verificação automática de aderência ao script padrão e procedimentos obrigatórios
- **Análise de Sentimento:** Detecção de insatisfação do cliente, escalação de tom e eventos críticos
- **Scoring Automatizado:** Geração de nota de qualidade (0-5) baseada em critérios objetivos e pesos configuráveis
- **Alertas Proativos:** Notificação imediata para supervisores quando scores ≤2.0 ou termos críticos são detectados

**Indicadores Computacionais:**

- **Acurácia do Scoring:** ≥80% de correlação com avaliações humanas (validação cruzada)
- **Cobertura de Monitoramento:** Análise de ≥20% das ligações vs. 1% atual
- **Tempo de Feedback:** <24 horas vs. 5-10 dias do processo manual
- **Detecção de Padrões:** Identificação automática de tendências negativas em períodos ≤7 dias
- **Redução de Retrabalho:** Diminuição de ≥25% em ligações de reclamação por problemas já identificados

### 2.9.2 Impacto Estratégico Esperado

**Quantitativos:**

- Aumento de 20x na cobertura de monitoramento (1% → 20%)
- Redução de 80% no tempo médio de feedback para atendentes
- Melhoria de ≥15% no NPS do atendimento telefônico
- ROI positivo em <12 meses através da otimização de recursos

**Qualitativos:**

- Alinhamento com a estratégia de digitalização da Comgás (94% dos atendimentos já digitais)
- Fortalecimento da liderança em customer experience no setor de distribuição de gás
- Capacidade de sustentar o crescimento acelerado (450 novos clientes/dia) mantendo excelência operacional
- Base sólida para expansão futura para outros canais (WhatsApp, chatbot, etc.)

# 3. Requisitos do Projeto

&emsp; Nessa seção, são apresentados os requisitos funcionais e não funcionais do projeto, juntamente com a correlação entre eles e os business drivers que orientam sua concepção. Além disso, é detalhada a relação entre cada requisito, suas respectivas User Stories e os critérios de teste necessários para validar sua implementação.

## 3.1 Requisitos Funcionais (RFs)

Os Requisitos Funcionais (RFs) descrevem, de forma objetiva, os comportamentos que o sistema deve oferecer ao usuário e ao negócio. Cada RF define o que o produto deve fazer (e não como implementar), sendo validado por critérios de aceite claros e mensuráveis.

O sistema deve implementar as seguintes funcionalidades principais:

<div align="center">
<sup>Quadro 3.1 - Requisitos Funcionais</sup>

| **ID**   | **Requisito Funcional**                                                                                                                                                                                                 | **User Story**                                                                                                                                                               | **Descrição dos Testes**                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RF01** | Receber como entrada transcrições de chamadas (via Speech-to-Text) para processamento automático, segmentando o monolito do diálogo em partes (atendente, cliente, atendimento) para extração de taxonomia e intenções. | Como Gabriel, eu quero que as transcrições sejam carregadas automaticamente no sistema para que eu possa iniciar as análises de forma rápida e sem tarefas manuais.          | **Pré-Condição:** Arquivo de transcrição gerado pelo pipeline de áudio.<br>**Procedimento:** Submeter a transcrição ao módulo de processamento.<br>**Resultado Esperado:** O upload é validado com sucesso, o monolito de diálogo é segmentado em partes e extraída a taxonomia/intenção.<br>**Pós-condição:** Texto disponível para as próximas etapas de análise.                                                                      |
| **RF02** | Classificar cada ligação em categoria principal, utilizando as partes extraídas do diálogo.                                                                                                                             | Como Dona Cida, eu quero que minha ligação seja corretamente identificada como “emergência”, “religação” ou “contas” para que meu atendimento seja direcionado corretamente. | **Pré-Condição:** Transcrição da ligação disponível.<br>**Procedimento:** Executar módulo de classificação por PLN.<br>**Resultado Esperado:** Retorna categoria com nível de confiança, extraída a partir das partes do diálogo.<br>**Pós-condição:** Categoria registrada para uso no score e no dashboard.                                                                                                                            |
| **RF03** | Avaliar a qualidade do atendimento com base em checklist pré-definido, segmentando o diálogo conforme ciclo de vida e partes relevantes.                                                                                | Como Marina, eu quero receber uma avaliação estruturada do meu atendimento com base no roteiro para que eu saiba exatamente onde posso melhorar.                             | **Pré-Condição:** Checklist configurado e ativo.<br>**Procedimento:** Rodar avaliação automática na transcrição, segmentando o monolito em partes (atendente, cliente, atendimento) conforme ciclo de vida.<br>**Resultado Esperado:** Cada item do checklist recebe status (Atendeu/Não/NA) e evidência textual extraída da parte correspondente do diálogo.<br>**Pós-condição:** Avaliação salva com referência à versão do checklist. |
| **RF04** | Aplicar análise de sentimento para identificar a percepção geral do cliente e ocorrências relevantes.                                                                                                                   | Como Dona Cida, eu quero que o sistema entenda se fiquei satisfeita ou frustrada na ligação para que a Comgás possa melhorar o atendimento.                                  | **Pré-Condição:** Transcrição e metadados de áudio disponíveis.<br>**Procedimento:** Executar análise de sentimento e linguagem.<br>**Resultado Esperado:** Resultado classificado (positivo, neutro, negativo) com justificativa textual e marcação de termos impróprios.<br>**Pós-condição:** Dados salvos para visualização no dashboard.                                                                                             |
| **RF05** | Calcular score de qualidade (0–5) por ligação.                                                                                                                                                                          | Como Gabriel, eu quero um score objetivo por ligação para comparar o desempenho dos atendentes e acompanhar a evolução da qualidade.                                         | **Pré-Condição:** Avaliação do checklist e análise de sentimento concluídas.<br>**Procedimento:** Calcular score segundo pesos definidos.<br>**Resultado Esperado:** Score calculado e registrado com referência à versão das regras.<br>**Pós-condição:** Score disponível para métricas consolidadas.                                                                                                                                  |
| **RF06** | Armazenar todos os resultados de análise para consultas futuras e comparações com avaliações humanas.                                                                                                                   | Como Gabriel, eu quero acessar o histórico de avaliações automáticas e humanas para validar a acurácia e identificar padrões.                                                | **Pré-Condição:** Análises concluídas.<br>**Procedimento:** Registrar dados no banco com chave única da chamada.<br>**Resultado Esperado:** Dados persistidos sem perdas ou duplicidades.<br>**Pós-condição:** Resultados disponíveis para relatórios e dashboards.                                                                                                                                                                      |
| **RF07** | Disponibilizar dashboard com indicadores por categoria e filtros.                                                                                                                                                       | Como Gabriel, eu quero visualizar no dashboard os principais indicadores por categoria para identificar problemas e orientar treinamentos.                                   | **Pré-Condição:** Dados disponíveis no banco.<br>**Procedimento:** Acessar dashboard e aplicar filtros.<br>**Resultado Esperado:** Indicadores e gráficos atualizados de acordo com o filtro aplicado.<br>**Pós-condição:** Visualizações exportáveis para relatórios.                                                                                                                                                                   |
| **RF08** | Permitir validação da acurácia comparando resultados automáticos com avaliações humanas.                                                                                                                                | Como Gabriel, eu quero medir a acurácia da análise automática comparando com rótulos humanos para garantir confiabilidade.                                                   | **Pré-Condição:** Base de avaliações humanas disponível.<br>**Procedimento:** Executar comparação no sistema.<br>**Resultado Esperado:** Exibir acurácia global e por critério, listando divergências.<br>**Pós-condição:** Relatório de validação armazenado para acompanhamento da performance.                                                                                                                                        |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

## 3.2 Requisitos Não Funcionais (RNFs)

Os Requisitos Não Funcionais (RNFs) descrevem as propriedades e restrições que determinam como o sistema deve operar, em vez de o que ele deve fazer.  
Eles garantem que o produto final atenda a padrões de qualidade, desempenho, segurança, manutenibilidade, confiabilidade e portabilidade, complementando os requisitos funcionais.

Além disso, a precisão da análise de qualidade é garantida por meio da classificação detalhada dos dados transcritos. Cada transcrição é segmentada e classificada em termos de cliente, demanda, categoria, encerramento/encaminhamento e ciclo de vida do atendimento, permitindo avaliações objetivas e rastreáveis em todo o processo.

Neste projeto, a definição dos RNFs foi baseada na norma ISO/IEC 9126, que estabelece seis características principais para a qualidade de software:

1. Funcionalidade – capacidade do sistema de fornecer funções que atendam às necessidades especificadas.

2. Confiabilidade – capacidade de manter o desempenho esperado sob condições estabelecidas.

3. Usabilidade – facilidade com que o usuário entende, aprende e utiliza o sistema.

4. Eficiência – relação entre desempenho e quantidade de recursos utilizados.

5. Manutenibilidade – facilidade de modificação para corrigir falhas, melhorar ou adaptar o sistema.

6. Portabilidade – capacidade de ser transferido de um ambiente para outro.

Cada RNF a seguir está associado a uma ou mais dessas características, garantindo que todos os aspectos de qualidade sejam cobertos de forma ampla, mensurável e testável.

<div align="center">
<sup>Quadro 3.2 - Requisitos Não Funcionais</sup>

| RNF   | Requisito Não Funcional                                                                                                                                                                                                                                | Pré-condição                            | Procedimento de Teste                                                                                 | Resultado Esperado                                                          | Pós-condição           | Aspecto de Qualidade (ISO/IEC 9126) |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------- | ----------------------------------- |
| RNF01 | Processar e analisar ≥20% das ligações mensais sem aumento superior a 5% nos custos de processamento, infraestrutura ou recursos humanos em relação à média do trimestre anterior.                                                                     | Ambiente de teste com base de ligações. | Processar o volume mensal e medir o percentual analisado, comparando custos com o trimestre anterior. | ≥20% das ligações analisadas com variação de custo ≤5%.                     | Relatório documentado. | Eficiência                          |
| RNF02 | Acurácia da análise automatizada ≥80% em relação à avaliação humana.                                                                                                                                                                                   | Amostra rotulada por analistas.         | Comparar análise automática x humana e calcular acurácia/F1.                                          | Acurácia (F1) ≥80%.                                                         | Relatório documentado. | Confiabilidade                      |
| RNF03 | Tempo de processamento por ligação ≤5s em condições ideais, definidas como: conexão de rede estável (latência ≤50 ms), servidor em ambiente de teste com carga ≤50% da capacidade de CPU/RAM e base de dados previamente pré-processada e anonimizada. | Ligação de teste disponível.            | Medir o tempo de processamento de uma ligação nessas condições.                                       | ≤5 segundos.                                                                | Registro documentado.  | Eficiência                          |
| RNF04 | Dashboard carrega em ≤2s para consultas padrão (até 100 registros retornados).                                                                                                                                                                         | Base de teste carregada.                | Medir tempo de carregamento do dashboard em consultas padrão.                                         | ≤2 segundos.                                                                | Métricas documentadas. | Eficiência, Usabilidade             |
| RNF05 | Suportar ≥500 análises simultâneas com variação máxima de latência ≤10% em relação à média para 1 análise em condições ideais e taxa de erros críticos ≤1% durante o teste.                                                                            | Ferramenta de carga configurada.        | Simular 500 análises concorrentes e monitorar recursos, latência e erros.                             | Latência ≤10% acima da média; erros críticos ≤1%.                           | Relatório documentado. | Eficiência, Confiabilidade          |
| RNF06 | Todos os áudios/transcrições anonimizados antes do processamento, removendo dados pessoais (PII) e sensíveis.                                                                                                                                          | Base com dados sensíveis de teste.      | Processar e validar que PII não está presente nas saídas.                                             | Nenhum dado sensível presente.                                              | Segurança validada.    | Funcionalidade, Confiabilidade      |
| RNF07 | Disponibilidade mínima de 99,5% em operação 24/7, considerando todos os dias e horários, incluindo fora do horário comercial.                                                                                                                          | Monitoramento ativo.                    | Medir uptime no período e auditar janelas de indisponibilidade.                                       | Uptime ≥99,5%.                                                              | Relatório documentado. | Confiabilidade                      |
| RNF08 | O sistema deve ser compatível com ambientes de containerização Docker, garantindo portabilidade e funcionamento consistente em diferentes sistemas operacionais compatíveis, sem necessidade de ajustes no código-fonte.                               | Docker instalado.                       | Implantar o container em ao menos dois sistemas operacionais distintos e executar smoke tests.        | Sistema funcionando normalmente e de forma idêntica nos ambientes testados. | Imagem validada.       | Portabilidade                       |
| RNF09 | O sistema deve permitir que um novo membro da equipe técnica compreenda e modifique funcionalidades em até 2 dias úteis, utilizando documentação existente e repositório organizado.                                                                   | Documentação técnica atualizada.        | Adicionar um novo desenvolvedor ao projeto e medir tempo para efetuar alterações simples.             | Alteração concluída ≤2 dias úteis.                                          | Registro documentado.  | Manutenibilidade                    |
| RNF10 | O sistema deve possuir interface clara e responsiva, permitindo que o usuário acesse as principais funções em até 3 cliques a partir da tela inicial.                                                                                                  | Protótipo funcional disponível.         | Realizar teste de usabilidade com usuários simulando tarefas comuns.                                  | Tarefas concluídas ≤3 cliques e ≤10s.                                       | Feedback coletado.     | Usabilidade                         |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

## 3.3 Correlação RFs e RNFs com Business Drivers

&emsp; As RFs e RNFs devem estar correlacionadas com os Business Drivers do projeto, e é possível identificarmos essas correlação:

**Conectividade das RFs com o Business Drivers:**

- RF01-RF02: Sustentam o Fluxo 1 de classificação inteligente

- RF03-RF05: Operacionalizam o Fluxo 2 de monitoramento proativo

- RF06-RF08: Garantem persistência, visualização e validação contínua dos processos

**Conectividade das RNFs com o Bussiness Drivers:**

- RNF01: Viabiliza a meta de 20% de cobertura sem aumento de custos

- RNF02-RNF03: Asseguram a confiabilidade e performance necessárias para operação em escala

- RNF04-RNF05: Garantem experiência de usuário adequada para adoção pelos analistas

- RNF06-RNF10: Estabelecem requisitos de segurança, disponibilidade e manutenibilidade para operação empresarial

## 3.4 Correlação RFs e RNFs

&emsp; A tabela a seguir apresenta a correlação entre os Requisitos Funcionais (RFs) e os Requisitos Não Funcionais (RNFs) definidos para o projeto. Essa relação permite identificar quais aspectos de desempenho, segurança, usabilidade, confiabilidade, eficiência, manutenibilidade e portabilidade influenciam diretamente cada funcionalidade do sistema.

<div align="center">
<sup>Quadro 3.4 - Correlação entre RF e RNF</sup>

| **ID RNF** | **Requisito Não Funcional**                                                                           | **RFs Associados**                             | **Relação**                                                                                                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RNF01**  | Processar e analisar ≥20% das ligações mensais sem aumento superior a 5% nos custos de processamento. | RF01, RF02, RF03, RF04, RF05, RF06             | A execução dos módulos de processamento, classificação, avaliação, sentimento, cálculo de score e armazenamento deve respeitar limites de custo para viabilidade operacional. |
| **RNF02**  | Acurácia da análise automatizada ≥80% em relação à avaliação humana.                                  | RF02, RF03, RF04, RF05, RF08                   | A classificação, avaliação de checklist, análise de sentimento, cálculo de score e validação dependem de alta precisão para garantir confiabilidade.                          |
| **RNF03**  | Tempo de processamento por ligação ≤5s em condições ideais.                                           | RF01, RF02, RF03, RF04, RF05                   | As análises de transcrição, classificação, checklist, sentimento e score devem ser concluídas rapidamente para manter eficiência.                                             |
| **RNF04**  | Dashboard carrega em ≤2s para consultas padrão.                                                       | RF07                                           | A exibição de indicadores e filtros no dashboard deve ser responsiva para boa experiência do usuário.                                                                         |
| **RNF05**  | Suportar ≥500 análises simultâneas com variação máxima de latência ≤10% e taxa de erros ≤1%.          | RF01, RF02, RF03, RF04, RF05, RF06             | O processamento paralelo de múltiplas ligações deve manter estabilidade, latência controlada e baixo índice de falhas.                                                        |
| **RNF06**  | Anonimizar todos os áudios/transcrições antes do processamento.                                       | RF01, RF02, RF03, RF04                         | A entrada de dados para transcrição, classificação, checklist e sentimento deve garantir que nenhum PII esteja presente.                                                      |
| **RNF07**  | Disponibilidade mínima de 99,5% em operação 24/7.                                                     | RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08 | Todas as funções do sistema devem estar disponíveis continuamente para não comprometer operações e análises.                                                                  |
| **RNF08**  | Compatibilidade com Docker e funcionamento consistente em diferentes sistemas operacionais.           | RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08 | Todos os módulos e funcionalidades devem ser executáveis em ambiente containerizado para portabilidade e padronização.                                                        |
| **RNF09**  | Novo membro da equipe deve compreender e modificar funcionalidades em até 2 dias úteis.               | RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08 | Documentação e organização de código devem permitir fácil entendimento e manutenção de qualquer funcionalidade.                                                               |
| **RNF10**  | Interface clara e responsiva, permitindo acesso às principais funções em até 3 cliques.               | RF07, RF08                                     | O dashboard e a tela de validação devem ser intuitivos e acessíveis rapidamente para otimizar a usabilidade.                                                                  |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

# 4. Modelagem de Dados

&emsp;A modelagem de dados representa um dos pilares fundamentais do sistema de monitoramento automatizado de qualidade de atendimento da Comgás, constituindo a base estrutural que sustenta todas as operações de análise de PLN, armazenamento de resultados e geração de insights estratégicos. Esta seção apresenta a evolução completa da arquitetura de dados, desde a concepção conceitual até a implementação física no ambiente AWS RDS.

&emsp;O modelo de dados foi desenvolvido especificamente para suportar o processamento automatizado de 120-150 mil ligações mensais, escalando a cobertura de monitoramento de 1% para 20% sem comprometer a performance ou a integridade das informações. A estrutura projetada integra-se diretamente com o modelo de análise de qualidade baseado no Formulário de Qualidade N1 da Comgás, garantindo que todos os 22 critérios oficiais sejam adequadamente representados e processados.

&emsp;A arquitetura de dados foi concebida seguindo uma abordagem híbrida que combina armazenamento relacional estruturado (AWS RDS) para metadados, scores e relacionamentos, com armazenamento de objetos (Amazon S3) para arquivos de áudio e transcrições. Esta estratégia permite otimizar custos, performance e escalabilidade, atendendo aos requisitos não funcionais definidos no projeto, especialmente RNF01 (eficiência de custos) e RNF03 (tempo de processamento ≤5s por ligação).

&emsp;O desenvolvimento da modelagem seguiu rigorosamente as etapas conceitual, lógica e física, garantindo que cada nível de abstração atenda às necessidades específicas dos stakeholders: desde a visão de negócio das personas Gabriel (Monitor de Qualidade) e Marina (Supervisora de Operações), até os requisitos técnicos de integração com APIs de Speech-to-Text, análise de sentimento e geração de dashboards em tempo real.

&emsp;Particular atenção foi dedicada à rastreabilidade e auditoria dos dados, implementando mecanismos de versionamento de critérios, logs de processamento e evidências textuais que justificam cada avaliação automatizada. Esta abordagem garante transparência e confiabilidade essenciais para a validação da acurácia das análises (RNF02 - ≥80% de correlação com avaliações humanas) e para a adoção efetiva da solução pelos usuários finais.

&emsp;A seguir, são apresentados os modelos conceitual, lógico e físico, juntamente com o dicionário de dados e a especificação detalhada da integração com o modelo de análise de qualidade automatizada desenvolvido pela equipe.

## 4.1 Especificação da Base de Dados para Modelo de Análise de Qualidade

&emsp;A base de dados do sistema foi estruturada especificamente para suportar o modelo de análise de qualidade automatizada desenvolvido pela equipe, que implementa os critérios oficiais da Comgás baseados no **Formulário de Qualidade N1**. Esta seção detalha como os dados são organizados, armazenados e processados para viabilizar as análises de PLN e a geração de scores de qualidade.

### 4.1.1 Arquitetura de Dados para Análise de Qualidade

&emsp;O modelo de análise de qualidade implementado no sistema (`CallQualityAnalyzer`) processa **22 critérios oficiais da Comgás**, categorizados em três tipos de avaliação:

- **NC (Não Conformidade):** 18 critérios que reduzem a pontuação do atendimento
- **NCG (Não Conformidade Grave):** 4 critérios que zeram automaticamente a pontuação
- **Diagnóstico:** Critérios complementares para análise de resolução

&emsp;Dos 22 critérios definidos, **14 foram implementados com funcionalidade completa** (63,6% de cobertura), priorizando aqueles que podem ser detectados automaticamente através de análise textual e padrões regex otimizados para o português brasileiro.

### 4.1.2 Estrutura de Dados de Qualidade

&emsp;O campo `score_qualidade` na tabela `atendimento` armazena o resultado completo da análise em formato JSON estruturado, contendo:

**Critérios de Abertura e Encerramento:**
- Abertura de contato (peso 5): Identificação Comgás, fraseologia callback, prontidão
- Procedimento de espera (peso 5): Comunicação durante consultas, retorno adequado
- Encerramento de contato (peso 2): Despedida cordial, disponibilidade

**Critérios de Condução do Atendimento:**
- Cordialidade (peso 8): Expressões de cortesia vs linguagem inadequada
- Diálogo (peso 8): Ausência de vícios, gerundismo, sondagem efetiva
- Identificação positiva (peso 8): Solicitação/validação de dados, pessoa de contato

**Critérios de Processos e Procedimentos:**
- Análise de histórico (peso 12): Consulta, análise e uso adequado do histórico
- Abertura de STs (peso 13): Protocolos informados, registro completo
- Conhecimento de produtos (peso 11): Informações técnicas, procedimentos
- Oportunidades de negócio (peso 10): Débito automático, fatura digital
- Direcionamento para pesquisa (peso 5): Encaminhamento para pesquisa de satisfação

**Critérios Graves (NCG) - Peso 100 cada:**
- Ética: Detecção de palavrões, ofensas, comentários negativos sobre empresa
- Indução ao encerramento: Pressão psicológica para finalizar ligação prematuramente
- Confirmação de dados ausente: Dados sensíveis mencionados sem confirmação adequada

### 4.1.3 Metodologia de Detecção e Scoring

&emsp;O sistema utiliza **padrões regex avançados** para detectar conformidades e não conformidades:

```python
# Exemplo de padrões implementados
padroes_cortesia = [
    r"por\s+favor", r"obrigad[oa]", r"com\s+licen[çc]a",
    r"desculpe", r"gostaria", r"muito\s+obrigad[oa]"
]

padroes_eticos = [
    r"droga", r"merda", r"idiota", r"burro", r"porra"
]

padroes_comgas_identificacao = [
    r"comg[aá]s(?:\s+aqui)?", r"empresa\s+comg[aá]s",
    r"atendimento\s+comg[aá]s"
]
```

&emsp;O **cálculo do score final** segue rigorosamente a metodologia oficial da Comgás:

- **Com NCG detectado:** Score = 0.0 (automaticamente zerado)
- **Sem NCG:** Score = ((pontos_possíveis - pontos_perdidos) / pontos_possíveis) × 10
- **Faixa do score:** 0.0 a 10.0, armazenado com precisão de 2 casas decimais

### 4.1.4 Integração com Pipeline de Dados

&emsp;O modelo de qualidade se integra diretamente com a estrutura do banco de dados através de:

**Entrada de Dados:**
- `protocolo`: Chave única para localizar transcrições no S3
- `id_categoria`: Determina quais scripts específicos de avaliação aplicar
- Transcrições processadas via Speech-to-Text (Assembly AI ou Whisper)

**Processamento:**
- Análise automática de 14 critérios funcionais via PLN
- Detecção de padrões em português brasileiro otimizado
- Validação de conformidade com checklist pré-definido

**Saída de Dados:**
- `score_qualidade`: Score final (0-10) calculado conforme metodologia Comgás
- `conf_qualidade`: Nível de confiança da análise (0-100%)
- `detalhes_qualidade`: JSON detalhado com evidências textuais por critério
- `status`: Estado do processamento ('Em Processamento', 'Analisado', 'Concluído', 'Erro')

### 4.1.5 Versionamento e Rastreabilidade

&emsp;A base de dados garante **rastreabilidade completa** das análises:

- **Versionamento de critérios:** Cada análise referencia a versão do checklist utilizada
- **Auditoria de mudanças:** Trigger automático registra todas as alterações de status
- **Logs de processamento:** Tabela `log_status_atendimento` mantém histórico completo
- **Evidências textuais:** Trechos específicos da transcrição que justificam cada avaliação

### 4.1.6 Capacidades e Limitações Técnicas

**Implementado com sucesso (63,6% dos critérios):**
- Detecção automática de 14/22 critérios do Formulário N1
- NCGs críticos: Ética, indução a encerramento, dados sem confirmação
- Performance otimizada: ~0.9s por análise de transcrição
- Metodologia de scoring oficial da Comgás
- 23 testes unitários com 100% de cobertura das funcionalidades críticas

**Limitações identificadas (8 critérios não implementados):**
- Critérios que requerem integração com sistemas internos Comgás
- Validação de procedimentos específicos da empresa
- Verificação de informações em bases de dados externas
- Análise de aspectos que dependem de contexto empresarial específico

&emsp;Esta estrutura de dados foi projetada para escalar de 1% para 20% das ligações mensais (120-150 mil), mantendo consistência, performance e conformidade com os padrões de qualidade da Comgás.

## 4.2 Modelo Conceitual de Dados

&emsp;O modelo conceitual foi construído com base na análise do domínio do problema, considerando as entidades, seus atributos essenciais e os relacionamentos entre elas. O objetivo é representar, de forma abstrata e sem se preocupar com implementações específicas, como os dados interagem dentro do sistema.

### **Entidades e Atributos**

### Clientes

&emsp;Representa o usuário que realizou a ligação para o time de atendimento da Comgás, seja ele um cliente ou não.

**Atributos:**

- `id_cliente`: Identificador único do cliente no sistema

### Atendente

&emsp;Representa o profissional responsável por conduzir e executar os atendimentos aos clientes.

**Atributos:**

- `id_atendente`: Identificador único do atendente
- `nome`: Nome completo do atendente

### Categoria

&emsp;Representa as diferentes classificações ou tipos de atendimento disponíveis, cada uma com características e critérios específicos de avaliação.

**Atributos:**

- `id_categoria`: Identificador único da categoria
- `descricao_categoria`: Descrição detalhada da categoria de atendimento
- `qtde_criterios`: Quantidade de critérios para definir se o atendimento da categoria foi bem realizado.

### Atendimento

&emsp;Entidade central que representa uma sessão completa de atendimento, incluindo todas as métricas de qualidade e análises associadas.

**Atributos:**

- `id_atendimento`: Identificador único do atendimento
- `id_cliente`: Referência ao cliente atendido
- `id_atendente`: Referência ao atendente responsável
- `id_categoria`: Referência à categoria do atendimento
- `protocolo`: Número de protocolo do atendimento, identificador dos áudios e transcrições.
- `score_Qualidade`: Análise de qualidade do atendimento
- `conf_Qualidade`: Nível de confiança da análise de qualidade
- `score_Sentimento`: Análise de sentimento do atendimento
- `conf_Sentimento`: Nível de confiança da análise de sentimento
- `time_inicio`: Horário de início do atendimento
- `duracao`: Duração total do atendimento
- `status`: Status atual do atendimento no fluxo da solução
- `detalhes_Qualidade`: Checklist que apresenta os critérios que foram atendidos ou não naquele atendimento.

### **Relacionamentos**

### Cliente → Atendimento

**Relacionamento:** `solicita`  
**Cardinalidade:** (1,1) para (0,n)  
**Descrição:** Um cliente pode solicitar vários atendimentos ao longo do tempo, mas cada atendimento específico é solicitado por apenas um cliente.

### Atendente → Atendimento

**Relacionamento:** `realiza`  
**Cardinalidade:** (1,1) para (0,n)  
**Descrição:** Um atendente pode realizar vários atendimentos, mas cada atendimento individual é conduzido por apenas um atendente.

### Categoria → Atendimento

**Relacionamento:** `classifica`  
**Cardinalidade:** (1,1) para (0,n)  
**Descrição:** Uma categoria pode classificar vários atendimentos, mas cada atendimento pertence a apenas uma categoria específica.

&emsp;Além disso, vale ressaltar que nós não temos os áuditos e nem os textos salvos no banco de dados, pois eles serão salvos em um bucket S3, e nós vamos realizar um chamado utilizando atributos como "protocolo" para resgatar os áudios e os textos transcritos. Assim como, também iremos resgatar os scripts das categorias utilizando o "id_categoria". Esse ponto será abordado na sessão [4.3 Modelo Lógico de Dados](#43-modelo-lógico-de-dados).

### **Diagrama Conceitual**

&emsp;Abaixo está o diagrama do modelo conceitual desenvolvido no BRModelo.

<div align = center>
<sub>Figura 4.2 - Modelo Conceitual de Dados</sub><br><br>
<img src="img/modelos/modelo_conceitual_Comgas.png" alt="Modelo Conceitual de Dados"><br>
<sub>Fonte: Material produzido pelos autores (2025).</sub><br>
</div>

## 4.3 Modelo Lógico de Dados

&emsp;O modelo lógico é derivado diretamente do modelo conceitual, com entidades transformadas em tabelas, atributos definidos com tipos de dados adequados e relacionamentos convertidos em chaves estrangeiras. Abaixo estão os principais aspectos do modelo lógico:

- Chaves Primárias (PK) são utilizadas em todas as entidades principais.
- Chaves Estrangeiras (FK) são usadas para manter a integridade referencial.
- Tabelas associativas são usadas para modelar relacionamentos n:n.
- O modelo está normalizado para evitar redundância e garantir integridade dos dados.

### Diagrama Lógico

&emsp;Abaixo está o diagrama lógico gerado com o dbdiagram.io:

<div align = center>
<sub>Figura 4.3 - Modelo Lógico de Dados</sub><br><br>
<img src="img/modelos/modelo_logico_Comgas.png" alt="Modelo Lógico de Dados"><br>
<sub>Fonte: Material produzido pelos autores (2025).</sub><br>
</div>

### Integração com Amazon S3

&emsp;O sistema utiliza dois atributos-chave para localizar recursos armazenados em buckets S3:

**Busca por Protocolo de Atendimento:**

- **Atributo:** `protocolo` (da tabela Atendimento)
- **Recursos acessados:** Áudios originais e transcrições
- **Buckets:** S3 com áudios e S3 com transcrições
- **Padrão:** Cada protocolo único mapeia para arquivos específicos nos buckets

<div align = center>
<sub>Figura 4.3.1 - Comunicação com o Bucket S3 via Protocolo</sub><br><br>
<img src="img/diagramas/comunicacao_protocolo.png" alt="Demonstração da Comunicação do Protocolo com Bucket S3"><br>
<sub>Fonte: Material produzido pelos autores (2025).</sub><br>
</div>

**Busca por Categoria:**

- **Atributo:** `id_categoria` (da tabela Categoria)
- **Recursos acessados:** Scripts de processamento e análise
- **Bucket:** S3 com scripts
- **Padrão:** Scripts específicos são carregados baseados na categoria do atendimento

<div align = center>
<sub>Figura 4.3.2 - Comunicação com o Bucket S3 via Categoria</sub><br><br>
<img src="img/diagramas/comunicacao_categoria.png" alt="Demonstração da Comunicação da Categoria com Bucket S3"><br>
<sub>Fonte: Material produzido pelos autores (2025).</sub><br>
</div>

### Fluxo de Integração

1. **Atendimento registrado** → Protocolo único gerado
2. **Áudio armazenado** → S3 usando protocolo como chave
3. **Processamento** → Scripts específicos carregados via id_categoria
4. **Transcrição gerada** → S3 usando mesmo protocolo
5. **Resultados salvos** → Scores e outras informações salvos na tabela de Atendimento

## 4.4 Modelo Físico de Dados

&emsp;O modelo físico representa a implementação final do banco de dados `flama_db`, hospedada no serviço AWS RDS. Este modelo traduz o esquema lógico em estruturas de dados concretas, definindo tipos de dados específicos, índices para otimização de performance e todas as restrições de integridade que governam o sistema.

<div align = center>
<sub>Figura 4.4.1 - Modelo Físico de Dados</sub><br><br>
<img src="./img/modelos/modelo_fisico_Comgas.png" alt="Modelo Físico de Dados"><br>
<sub>Fonte: Material produzido pelos autores (2025).</sub><br>
</div>
<br>

Para analisar mais informações sobre o **Banco de Dados**, acesse o arquivo `README.md`, localizado em [database README](../database/README.md)

## 4.5 Dicionário de dados

&emsp; Segue abaixo o detalhamento das entidades, atributos dados escolhidos para utilização no nosso sistema:

### Dicionário de Dados – Sistema de Atendimento

<div align="center">
<sup>Quadro 4.5 - Dicionário de Dados - Sistema de Atendimento</sup>

| **Entidade**    | **Atributo**          | **Tipo de Dado** | **Restrição**                 | **Descrição**                                               |
| --------------- | --------------------- | ---------------- | ----------------------------- | ----------------------------------------------------------- |
| **Cliente**     | `id_cliente`          | INTEGER          | PRIMARY KEY, UNIQUE, NOT NULL | Identificador único do cliente no sistema.                  |
| **Atendente**   | `id_atendente`        | INTEGER          | PRIMARY KEY, UNIQUE, NOT NULL | Identificador único do atendente.                           |
|                 | `nome`                | VARCHAR(100)     | NOT NULL                      | Nome completo do atendente.                                 |
| **Categoria**   | `id_categoria`        | INTEGER          | PRIMARY KEY, UNIQUE, NOT NULL | Identificador único da categoria de atendimento.            |
|                 | `descricao_categoria` | VARCHAR(200)     | NOT NULL                      | Descrição detalhada da categoria de atendimento.            |
|                 | `qtde_criterios`      | INTEGER          | NOT NULL                      | Quantidade de critérios para avaliação da categoria.        |
| **Atendimento** | `id_atendimento`      | INTEGER          | PRIMARY KEY, UNIQUE, NOT NULL | Identificador único do atendimento.                         |
|                 | `id_cliente`          | INTEGER          | FOREIGN KEY (Cliente)         | Referência ao cliente atendido.                             |
|                 | `id_atendente`        | INTEGER          | FOREIGN KEY (Atendente)       | Referência ao atendente responsável.                        |
|                 | `id_categoria`        | INTEGER          | FOREIGN KEY (Categoria)       | Referência à categoria do atendimento.                      |
|                 | `protocolo`           | VARCHAR(50)      | UNIQUE, NOT NULL              | Número de protocolo do atendimento.                         |
|                 | `score_Qualidade`     | DECIMAL(5,2)     | NULLABLE                      | Análise de qualidade do atendimento.                        |
|                 | `conf_Qualidade`      | DECIMAL(5,2)     | NULLABLE                      | Nível de confiança da análise de qualidade.                 |
|                 | `score_Sentimento`    | DECIMAL(5,2)     | NULLABLE                      | Análise de sentimento do atendimento.                       |
|                 | `conf_Sentimento`     | DECIMAL(5,2)     | NULLABLE                      | Nível de confiança da análise de sentimento.                |
|                 | `time_inicio`         | TIMESTAMP        | NOT NULL                      | Horário de início do atendimento.                           |
|                 | `duracao`             | INTERVAL         | NOT NULL                      | Duração total do atendimento.                               |
|                 | `status`              | VARCHAR(50)      | NOT NULL                      | Status atual do atendimento (ex.: concluído, em andamento). |
|                 | `detalhes_Qualidade`  | TEXT             | NULLABLE                      | Checklist com critérios atendidos ou não no atendimento.    |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

# 5. Solução Técnica (Design)

&emsp; Nesta seção, solução técnica desenvolvida pela equipe, incluindo: diagrama de classes, componentes e sequência.

## 5.1 Diagrama de Classes

&emsp; A seguir, nosso modelo de diagrama de classes para a solução de automação de monitoria de qualidade de atendimento da Comgás:

<div align = center>
<sub>Figura 5.1 - Diagrama de Classes da Solução</sub><br>
<img src="img/diagramas/diagrama_de_classes.png" alt="Diagrama de Classes da Solução">
</div>

&emsp; Este modelo visa representar as entidades principais, relacionamentos, propriedades, relações e hierarquias da solução proposta:

### Atendimento

**Atributos:**

- `protocolo`: Identificador único do atendimento.
- `scoreQualidade`: Resultado da análise de qualidade do atendimento (ex: pontuação de 0 a 10).
- `scoreSentimento`: Resultado da análise de sentimento (ex: positivo, negativo, neutro).
- `confiancaQualidade`: Métrica de confiança atrelada à pontuação da análise de qualidade do atendimento (ex: valor flutuante de 0 a 100).
- `confiancaSentimento`: Métrica de confiança atrelada à pontuação da análise de sentimento (ex: valor flutuante de 0 a 100).
- `tempoInicio`: Valor que indica a data e a hora de início da ligação.
- `duracao`: Valor que indica o tempo de duração da ligação.
- `status`: Valor que indica se o atendimento já passou por todas as análises ou não.
- `detalhesQualidade`: É um texto formatado como JSON que descreve com granularidade de critérios a pontuação dada pela análise de qualidade de um atendimento.

**Relacionamentos:**

- Está vinculado a um único **Cliente**.
- Está vinculado a um único **Atendente**.
- Pertence a uma única **Categoria**.

**Responsabilidades:**

- `verificarStatus()`: Retorna o status do atendimento.
- `atualizarStatus()`: Permite tornar o status de um atendimento como "Concluído".
- `converterParaJSON()`: Retorna o objeto formatado como String JSON.
- `getDetalhes()`: Retorna os detalhes do atendimento.
- `getProtocolo()`: Retorna o protocolo do atendimento.

---

### Categoria

**Atributos:**

- `id`: Identificador único da categoria.
- `descricao`: Descrição ou nome da categoria (ex: Reclamação, Dúvida, Suporte Técnico).
- `quantidadeCriterios`: Número de critérios avaliados pela análise de qualidade dentro de uma categoria específica.

**Relacionamentos:**

- Classifica múltiplos **Atendimentos** (1:N).

**Responsabilidades:**

- `validar()`: Verifica se os atributos fornecidos são suficientes para criar uma categoria.
- `getDescricao()`: Retorna a descrição em um texto (String).
- `getQuantidadeCriterios()`: Retorna a quantidade de critérios.

---

### Atendente

**Atributos:**

- `id`: Identificador único do atendente.
- `nome`: Nome do atendente.

**Relacionamentos:**

- Realiza múltiplos **Atendimentos** (1:N).

**Responsabilidades:**

- `buscarNome()`: Retorna o nome de um atendente.
- `setNome(novo_nome)`: Altera o nome de um atendente.

---

### Cliente

**Atributos:**

- `id_cliente`: Identificador único do cliente.

**Relacionamentos:**

- Solicita múltiplos **Atendimentos** (1:N).

**Responsabilidades:**

- Essa classe não implementa nenhum método.

## 5.2 Diagrama de Componentes da UML

&emsp;O diagrama de componentes é um representação visual em padrão UML que descreve a organização física e as dependências entre os blocos de software que compõem um sistema. Ele representa elementos como bibliotecas, módulos, serviços, APIs e suas interações, ajudando a visualizar como as partes do software se conectam para entregar as funcionalidades previstas, geralmente, reduzindo as complexidades de desenvolvimento e de implantação descritos.<br/>
&emsp;Na metodologia RM-ODP (Reference Model of Open Distributed Processing), que está sendo utilizada nesse projeto, o diagrama de componentes está associado à etapa de mecanismos de engenharia, que trata da definição dos mecanismos técnicos e arquiteturais necessários para viabilizar os requisitos levantados.<br/>
&emsp;Nesse sentido, o diagrama a seguir foi construído, com base nos direcionadores de negócio e nos requisitos funcionais e não funcionais elicitados anteriormente, a fim de facilitar a descrição e a validação da arquitetura do sistema.

<div align="center">
  <sup>Figura 5.2 - Diagrama de componentes da solução.</sup>
  <img src="../documentos/img/diagramas/diagrama-de-componentes.png" alt="Diagrama de componentes da solução">
  <sub>Fonte: Material produzido pelos autores (2025).</sub>
</div>

### Descrição do Diagrama de Componentes

<div align="center">
<sup>Quadro 5.2 - Quadro de descrição dos componentes.</sup>

| Componente                                    | Tipo                        | Função no Sistema                                                                                                                                      |
| --------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ingestão**                                  | Armazenamento de Objetos    | Responsável por receber e armazenar os arquivos de áudio das chamadas telefônicas. Implementa interface para outros componentes acessarem os dados.    |
| **Transcrição de Áudio**                      | Processamento Computacional | Responsável por receber e transcrever os arquivos de áudio das chamadas telefônicas, transformando áudio em texto padronizado.                         |
| **Transcrições**                              | Armazenamento de Objetos    | Responsável por receber os arquivos de texto de transcrição das chamadas telefônicas. Implementa interface para outros componentes acessarem os dados. |
| **Módulo de categorização**                   | Processamento Computacional | Responsável por receber as transcrições e realizar a classificação da categoria da chamada (ou motivo principal da ligação).                           |
| **Unidade de Linguagem Natural (Qualidade)**  | Processamento Computacional | Executa análise de qualidade dos atendimentos sobre os dados de chamadas.                                                                              |
| **Unidade de Linguagem Natural (Sentimento)** | Processamento Computacional | Executa análise de sentimento dos clientes sobre os dados de chamadas.                                                                                 |
| **Base de Dados para métricas**               | Banco de Dados Relacional   | Armazena resultados das análises em forma de métricas.                                                                                                 |
| **Interface Gráfica de Usuário**              | Processamento Computacional | Exibe os resultados e métricas chave de negócio em um **Dashboard** interativo.                                                                        |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

### Interações e Conexões

1. O componente de Ingestão requer a interface de um provedor externo para obter os arquivos de áudios das chamadas. O componente é responsável por receber esses dados, armazená-los e implementar uma interface para o componente de transcrição obter as transcrições para análise de ML/NLP.

1. O componente de transcrição requer a interface do componente de ingestão, para obter os arquivos de áudio, realizando a etapa de speech-to-text, implementa uma interface para disponibilização das chamadas telefônicas transcritas para uma etapa persistente.

1. O componente de armazenamento de Transcrições requer as transcrições realizadas pelo componente de transcrição, armazena persistentemente essas informações e disponibiliza a partir de uma interface.

1. O componente de categorização requer os dados de transcrições de áudio do módulo de Transcrições e opera sobre eles, realizando a classificação de cada chamada em causas principais da ligação, também chamadas "categorias". Além disso, após essa etapa, os dados ficam disponíveis e são repassados para os componentes de NLU.

1. As transcrições serão processadas por um módulo NLU com o foco de atribuir uma pontuação referente à qualidade do suporte prestado pelo atendente durante a chamada. Essa análise resultará em métricas padronizadas.

1. De forma semelhante, as transcrições serão processadas (possivelmente, de forma paralela) por outro módulo NLU com o foco de analisar exclusivamente o sentimento do cliente durante a chamada. Essa análise também resultará em métricas padronizadas.

1. Os resultados das análises serão recebidos e armazenados por um banco de dados, por fins de durabilidade e disponibilidade desses dados.

1. Com o fim de apresentar em uma interface gráfica de usuário, como um dashboard, para entregar valor às áreas de Negócio da Comgás, os dados serão requeridos pelo componente de Interface de Usuário a fim de exibir as métricas aos usuários.

&emsp;O diagrama de componentes garante que a arquitetura física do sistema esteja clara e validada, servindo como referência para o desenvolvimento, integração e implantação das soluções posteriormente.

## 5.3 Diagramas de Sequência da UML

&emsp; Nesta seção, foi realizado os Diagramas de Sequência da UML, que ilustram as interações entre os objetos do sistema ao longo do tempo para cada caso de uso principal. Esses diagramas fornecem uma visão detalhada do comportamento dinâmico do sistema, mostrando a ordem cronológica das mensagens trocadas entre os componentes e como os processos fluem através da aplicação.

&emsp;A seguir temos a representação visual dos diagramas de sequência desenvolvidos:

&emsp; Este diagrama de sequência ilustra o fluxo de recepção e processamento automático de transcrições de chamadas. O usuário, Gabriel, submete o arquivo de transcrição gerado pelo pipeline de áudio ao sistema. O módulo de processamento recebe a transcrição, vincula-a à ligação correspondente e salva no banco de dados. Após o processamento, o sistema confirma o carregamento para o usuário, garantindo que o texto esteja disponível para as etapas de análise subsequentes.

**Relação com Requisitos:** RF01 – Receber como entrada transcrições de chamadas (via Speech-to-Text) para processamento automático.

<div align="center">
<sub>Figura 5.3.1 - Diagrama de Sequência: Receber transcrições de chamadas</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds1.png" alt='Diagrama de Sequência: Receber transcrições de chamadas' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp;O diagrama de sequência abaixo mostra como uma ligação é classificada automaticamente em categoria principal e subcategoria. A usuária, Dona Cida, solicita a classificação da ligação. O módulo de PLN acessa a transcrição disponível, realiza a classificação e determina a categoria com nível de confiança. Os dados são salvos no banco de dados e retornados ao usuário, permitindo que o atendimento seja corretamente direcionado e que a informação seja utilizada no score e dashboard.

**Relação com Requisitos:** RF02 – Classificar cada ligação em categoria principal e subcategoria.

<div align="center">
<sub>Figura 5.3.2 - Diagrama de Sequência: Classificar ligação</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds2.png" alt='Diagrama de Sequência: Classificar ligação' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp;O próximo diagrama de sequência ilustra o processo de avaliação automática da qualidade do atendimento com base em um checklist pré-definido pela Comgás. A usuária, Marina, solicita a avaliação do atendimento. O módulo de avaliação recupera o checklist ativo e a transcrição da ligação, executa a avaliação atribuindo status a cada item (Atendeu/Não/NA) e gera evidências textuais. O resultado é salvo no banco de dados com referência à versão do checklist, garantindo rastreabilidade e permitindo análises futuras.

**Relação com Requisitos:** RF03 – Avaliar a qualidade do atendimento com base em checklist pré-definido.

<div align="center">
<sub>Figura 5.3.3 - Diagrama de Sequência: Avaliar qualidade do atendimento</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds3.png" alt='Diagrama de Sequência: Avaliar qualidade do atendimento' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp;O diagrama de sequência a seguir descreve o fluxo de análise de sentimento em transcrições de ligações. A usuária, Dona Cida, solicita que o sistema identifique a percepção geral da ligação. O módulo de análise de sentimento utiliza a transcrição e os metadados de áudio para determinar se a experiência do cliente foi positiva, neutra ou negativa, registrando justificativas textuais e marcações de termos impróprios. Os resultados são salvos no banco de dados, garantindo que possam ser visualizados posteriormente no dashboard de monitoramento.

**Relação com Requisitos:** RF04 – Aplicar análise de sentimento para identificar a percepção geral do cliente e ocorrências relevantes.

<div align="center">
<sub>Figura 5.3.4 - Diagrama de Sequência: Análise de sentimento</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds4.png" alt='Diagrama de Sequência: Análise de sentimento' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp;O diagrama ilustra o processo em que Gabriel solicita ao sistema o cálculo de um score de qualidade para uma ligação já analisada. O Módulo de Score consulta o Módulo de Avaliação para obter os resultados do checklist e o Módulo de Análise de Sentimento para coletar a percepção emocional extraída da conversa. Com base nesses dados, o sistema calcula a pontuação segundo as regras e pesos definidos, registrando-a no banco de dados com a versão das regras utilizada. Ao final, o score é retornado ao usuário.

**Relação com Requisitos:** RF05 – Calcular score de qualidade (0–5) por ligação.

<div align="center">
<sub>Figura 5.3.5 - Diagrama de Sequência: Score de Qualidade</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds5.png" alt='Diagrama de Sequência: Score de Qualidade' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp; Neste fluxo, Gabriel aciona o Sistema de Armazenamento para registrar os resultados de uma análise concluída. O sistema envia para o banco de dados todos os componentes avaliados, incluindo checklist, sentimento, score e classificações, utilizando uma chave única que identifica cada ligação. Isso garante que não haja perdas ou duplicidades nos registros. Após a confirmação do armazenamento, o sistema informa ao usuário que os resultados estão disponíveis para consultas futuras, relatórios e dashboards.

**Relação com Requisitos:** RF06 – Armazenar todos os resultados de análise.

<div align="center">
<sub>Figura 5.3.6 - Diagrama de Sequência: Armazenamento resultados de análise</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds6.png" alt='Diagrama de Sequência: Armazenamento resultados de análise' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp;O diagrama representa a interação de Gabriel com o dashboard para visualizar indicadores por categoria. Inicialmente, ele solicita a visualização, e o sistema oferece a possibilidade de aplicar filtros para refinar os dados exibidos. O dashboard então consulta o banco de dados, recupera as informações de acordo com os filtros selecionados e apresenta gráficos e indicadores atualizados. Essa visualização pode ser exportada para relatórios, permitindo que Gabriel identifique padrões, problemas e oportunidades de melhoria no atendimento.

**Relação com Requisitos:** RF07 – Disponibilizar dashboard com indicadores e filtros.

<div align="center">
<sub>Figura 5.3.7 - Diagrama de Sequência: Dashboard com filtros</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds7.png" alt='Diagrama de Sequência: Dashboard com filtros' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

&emsp;Este fluxo descreve como Gabriel solicita ao Módulo de Validação a medição da acurácia da análise automática, comparando-a com as avaliações humanas disponíveis. O módulo recupera dados de dois repositórios distintos, um contendo resultados automáticos e outro com as avaliações humanas e realiza a comparação, calculando a acurácia global e por critério, além de identificar divergências. O relatório resultante é armazenado para acompanhamento da performance ao longo do tempo, e o usuário recebe um resumo com os principais resultados da validação.

**Relação com Requisitos:** RF08 – Permitir validação da acurácia.

<div align="center">
<sub>Figura 5.3.8 - Diagrama de Sequência: Validação da acurácia</sub>

<img src="../documentos/img/diagramas/diagramas-sequencia/ds8.png" alt='Diagrama de Sequência: Validação da acurácia' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

## 5.4 Visão Inicial sobre Tecnologias e Ferramentas

### Conexão com Decisões Arquiteturais e Soluções de Engenharia

As tecnologias selecionadas foram definidas com base nas decisões arquiteturais derivadas dos **Business Drivers** (seção 2.9), **Requisitos Funcionais** (seção 3.1), **Requisitos Não Funcionais** (seção 3.2) e **Diagrama de Componentes** (seção 5.2):

**Alinhamento com Business Drivers:**

- **Escalabilidade Operacional (1% → 20% de cobertura):** Amazon SageMaker e AWS Lambda permitem processamento automatizado em larga escala sem aumento proporcional de custos
- **Objetividade e Padronização:** Amazon RDS estrutura dados de forma consistente, garantindo aplicação uniforme dos critérios de PLN
- **Agilidade na Tomada de Decisão:** Amazon S3 + RDS + Lightsail viabilizam dashboards em tempo quase real para feedback rápido

**Suporte aos Requisitos Funcionais:**

- **RF01-RF02 (Segmentação e Classificação):** Amazon SageMaker executa modelos de PLN para extrair taxonomias e classificar chamadas
- **RF03-RF05 (Avaliação e Scoring):** Amazon RDS armazena checklists, scores e evidências textuais com rastreabilidade
- **RF06-RF08 (Armazenamento e Dashboard):** Amazon S3 + RDS + Lightsail integram dados para visualização e validação

**Atendimento aos Requisitos Não Funcionais:**

- **RNF01-RNF03 (Eficiência):** AWS Lambda + SageMaker garantem processamento ≤5s por ligação e cobertura ≥20% sem aumento de custos >5%
- **RNF06-RNF07 (Segurança e Disponibilidade):** Amazon RDS com criptografia nativa e uptime ≥99,5%
- **RNF08-RNF10 (Portabilidade e Usabilidade):** Lightsail com Docker e interface responsiva ≤3 cliques

**Implementação do Diagrama de Componentes:**

- **Ingestão → Amazon S3:** Armazenamento de áudios e transcrições
- **Processamento Computacional → SageMaker + Lambda:** Categorização, análise de qualidade e sentimento
- **Base de Dados → Amazon RDS:** Persistência de métricas, classificações e intenções
- **Interface Gráfica → Lightsail:** Dashboard para visualização de indicadores

### Tecnologias candidatas

<div align="center">
<sup>Quadro 5.4 - Quadro de tecnologias candidatas.</sup>

| **Tecnologia**       | **Descrição**                                                                                                                                                                                                                                                                                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Amazon S3 Bucket** | Armazenamento de objetos que suporta o ciclo de dados, integrando ingestão e disponibilização de dados. Uso para armazenamento das transcrições das chamadas.                                                                                                                                                                                                        |
| **AWS Lambda**       | Computação serverless para processamento sob demanda, reagindo a eventos. Uso para implementar o início dos jobs de ML/NLP de processamento de dados, com suporte a abordagem baseada em eventos (streaming) ou de forma periódica (batch).                                                                                                                          |
| **Amazon SageMaker** | Infraestrutura gerenciada para treinamento, inferência e processamento de modelos de machine learning e processamento de linguagem natural.                                                                                                                                                                                                                          |
| **Amazon RDS**       | Banco de dados relacional hospedado, para armazenamento e consulta de métricas, classificações de chamadas, intenções extraídas via PLN, scores de qualidade, análises de sentimento, detalhes de conformidade ao checklist e demais dados estruturados de qualidade de atendimento. Suporta consultas complexas e agregações para geração de relatórios analíticos. |
| **Amazon Lightsail** | Instâncias simples que podem oferecer interface, hospedagem ou encapsulamento de frontend (por exemplo, Dashboard).                                                                                                                                                                                                                                                  |

<sub>Fonte: Material produzido pelos autores (2025).</sub>

</div>

### Solução Técnica: Estrutura da Base de Dados

A base de dados relacional (Amazon RDS) foi projetada para armazenar de forma estruturada e eficiente todos os dados resultantes das análises de qualidade de atendimento:

**Dados de Classificação e Intenções:**

- Categorias principais identificadas via PLN (emergência, religação, contas, comercial)
- Tags secundárias e subcategorias (urgente, reclamação, elogio, dúvida técnica)
- Intenções extraídas do diálogo e grau de confiança da classificação
- Mapeamento temporal das mudanças de categoria durante a evolução do atendimento

**Métricas de Qualidade de Atendimento:**

- Scores de qualidade (0-5) calculados por algoritmos de PLN
- Detalhes granulares do checklist de conformidade (item por item)
- Evidências textuais extraídas das transcrições para cada critério avaliado
- Análise de aderência ao script e identificação de desvios de procedimento

**Dados de Sentimento e Experiência:**

- Classificação emocional (positivo, neutro, negativo) com justificativas
- Identificação de termos críticos, palavras-chave e linguagem inadequada
- Evolução do sentimento ao longo da chamada (segmentação temporal)
- Correlação entre sentimento do cliente e qualidade do atendimento

**Metadados Operacionais:**

- Timestamps de processamento, durações e status de cada análise
- Versionamento de modelos e checklists utilizados nas avaliações
- Referências aos protocolos para integração com buckets S3 (áudios e transcrições)
- Métricas de confiança e rastreabilidade de cada processo de análise

### Tabela com estimativas inicias de custo

<div align="center">
<sup>Quadro 5.4.1 - Precificação de serviços e Estimativas de projeto.</sup>

| **Serviço**              | **Modelo de precificação**                                                                                                                        | **Estimativa do projeto**                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Amazon S3 (Standard)** | Armazenamento a partir de **\$0,0265 por GB·mês** (primeiros 50 TB).                                                                              | Uso previsto para transcrições, custo variável conforme volume de dados. |
| **AWS Lambda**           | **\$0,20 por milhão de invocações**. Considera free tier de 1 M requisições/mês.                                                                  | Sem custo durante desenvolvimento (free tier).                           |
| **Amazon SageMaker**     | Free tier: até 50 h de instância m5.xlarge/m4.xlarge por mês (2 meses). Custo sob demanda varia conforme instância (por hora de uso).             | Considerando 10 semanas de projeto, sem custo (free tier).               |
| **Amazon RDS**           | Custo baseado em horas de instância (ex.: db.t3.micro), armazenamento por GB·mês, IOPS, backup e transferência. Free tier de 12 meses disponível. | Sem custo durante desenvolvimento (free tier).                           |
| **Amazon Lightsail**     | Planos mensais a partir de **\$3,50/mês** (512 MB RAM, 1 vCPU, 20 GB SSD, 1 TB transferência).                                                    | Início com configuração básica; ajuste posterior conforme demanda.       |

<sub>Fonte: Material produzido pelos autores(2025).</sub>

</div>

### Justificativa das Decisões Arquiteturais

As escolhas tecnológicas foram fundamentadas na **arquitetura de componentes** definida na seção 5.2 e nos **fluxos de negócios automatizados** (seção 2.9.1):

**Pipeline de Processamento de Linguagem Natural:**

- **Amazon SageMaker** foi selecionado para implementar os **Módulos de Categorização** e **Unidades de PLN** do diagrama de componentes, suportando os fluxos de **Classificação Inteligente** e **Monitoramento Proativo de Qualidade**
- **AWS Lambda** orquestra as **interações entre componentes**, reagindo a eventos de upload no S3 e disparando processamentos automatizados

**Arquitetura de Dados Integrada:**

- **Amazon S3** implementa os componentes de **Ingestão** e **Transcrições**, atendendo aos requisitos de armazenamento escalável para 120-150 mil ligações mensais
- **Amazon RDS** materializa a **Base de Dados para Métricas**, estruturando classificações, intenções, scores de qualidade e análises de sentimento conforme o modelo lógico (seção 4.3)

**Interface e Experiência do Usuário:**

- **Amazon Lightsail** hospeda a **Interface Gráfica de Usuário** do diagrama de componentes, implementando os dashboards analíticos que atendem às jornadas das personas Gabriel e Marina (seção 2.4.2)

Essa arquitetura garante **modularidade**, **escalabilidade** e **manutenibilidade**, alinhando-se aos objetivos de aumento de cobertura de 1% para 20% das ligações sem aumento proporcional de custos operacionais.

## 5.5 Pilha de Tecnologias

Esta seção detalha as tecnologias selecionadas para a solução, divididas em duas pilhas principais: o **Pipeline de Dados**, focado no processamento assíncrono e em lote, e a **Aplicação (Dashboard)**, focada na visualização de métricas. As escolhas tecnológicas foram guiadas pelo objetivo de construir uma solução **manutenível**, **escalável** e **custo-efetiva** em um prazo de 10 semanas.

Nossa abordagem prioriza tecnologias **amplamente difundidas** no mercado e **soluções gerenciadas**, o que minimiza a necessidade de conhecimento especializado e reduz a carga de manutenção futura.

### 1. Pipeline de Dados

O pipeline foi projetado para processar grandes volumes de dados de forma assíncrona, permitindo analisar **20% das 120 mil chamadas telefônicas mensais** com um custo similar ao atual processo manual de 1%. A natureza **em lote** do processamento é um requisito de negócio, o que nos permite otimizar a arquitetura e os custos operacionais.

- **Ingestão**: A entrada de dados ocorre via **endpoint de API**, garantindo uma interface padrão e segura. Basicamente, será disponibilizado o endpoint do bucket S3 que armazenará os áudios.
- **Transformação (Pré-processamento)**: O pré-processamento dos dados é feito com **AWS Lambda**, um serviço serverless ideal para tarefas de curta duração. Poderá ser usado para realizar a categorização dos áudios com algoritmos de pré-processamentos para NLP extremamente enxutos.
- **Armazenamento**: O **Amazon S3** é utilizado para armazenar arquivos brutos (áudios) e processados (transcrições), oferecendo alta durabilidade e escalabilidade, a um custo baixo.
- **Machine Learning**: Os modelos de NLP, tanto de análise de qualidade/conformidade ao script, quanto de análise de qualidade, serão executados em **jobs de ML** gerenciados, no **AWS SageMaker**. Aqui, o custo operacional (de gerenciamento de infraestrutura) supera o custo financeiro de uma solução gerenciada na AWS.
- **Analytics**: Os dados analíticos, isto é, as métricas resultantes das análises, serão armazenados em uma instância do **Amazon RDS**, uma solução completamente gerenciada, com RMDBS **PostgreSQL**, em que o time possui expertise, o que acelera o desenvolvimento, e que possui um ecossistema rico.
- **Orquestração**: A coordenação do fluxo de trabalho é orquestrada por **AWS Step Functions** e **AWS SQS**, que garantem o processamento assíncrono e a resiliência do sistema. Além disso, funções serverless **AWS Lambda** também podem ser utilizadas para orquestração do fluxo e respostas a eventos.

### 2. Aplicação (Dashboard)

A aplicação foi desenvolvida para oferecer uma visualização segura e intuitiva das métricas geradas pelo pipeline, priorizando o uso de tecnologias populares para garantir a manutenibilidade.

- **Front-end**: Construído com **React.js** e **D3.js** para interfaces dinâmicas e visualizações de dados interativas. O uso de **JavaScript** e um ecossistema rico agiliza o desenvolvimento.
- **Back-end**: Utiliza **FastAPI** em **Python**, uma combinação leve e de alta performance que se alinha à expertise do time e ao prazo de desenvolvimento.
- **Banco de Dados**: O **Amazon RDS (PostgreSQL)** gerencia os dados, permitindo que o time foque na lógica de negócio, não na manutenção do banco de dados.
- **Servidor Web**: A aplicação pode ser rodada em **contêiner serverless gerenciado**, no **AWS ECS Fargate**, oferecendo flexibilidade e escalabilidade.
- **Sistema Operacional**: A **Amazon Machine Image (AMI)** com **Linux** serve como base para a execução.

A adoção de **serviços gerenciados** e **tecnologias amplamente difundidas** equilibra o **custo-benefício** ao reduzir a complexidade operacional e de manutenção, permitindo que a solução atenda aos requisitos de negócio no prazo estabelecido.

# 6. Mapeamento Técnico de Infraestrutura e Implantação

### 1. Criação da Conta AWS

&emsp;Acesse o site oficial [https://aws.amazon.com/](https://aws.amazon.com/) e clique em **Create an AWS Account** para iniciar o processo. Insira nome, email, senha forte (de preferência contendo letras maiúsculas, minúsculas, números e caracteres especiais) e detalhes de pagamento válidos, pois mesmo no plano gratuito algumas verificações exigem cartão. Opte pelo **Free Tier** para ter acesso a mais de 200 serviços AWS com créditos especiais, facilitando testes e prototipagem sem custos iniciais. Finalize a verificação de segurança via SMS/telefone, garantindo que a conta esteja pronta para uso e associada à região mais adequada para o projeto (por exemplo, us-east-1, que normalmente oferece preços mais competitivos e acesso antecipado a novos serviços).

<div align="center">
<sub>Figura 6.1 - Cadastro AWS</sub>
<img src="../documentos/img/aws/IAM_aws.jpg" alt='IAM configuração' width="100%">
<sup>Fonte: techtarget (2025)</sup>
</div>

### 2. Configuração Inicial do Ambiente

&emsp;Com a conta criada, acesse o **AWS Management Console** e defina a região padrão onde seus recursos serão provisionados (us-east-1 geralmente é escolhida por baixa latência e disponibilidade de serviços). Para uma arquitetura segura e escalável, crie um **usuário IAM** dedicado ao time de desenvolvimento, evitando uso excessivo da conta root. No serviço IAM, vá até **Users > Add Users**, atribua permissões específicas (como `AdministratorAccess` para autonomia ou permissões customizadas para controle granular), e gere credenciais de acesso (Access Key e Secret Key) para integração com CLI, SDKs ou automações. Salve essas credenciais em local seguro. Avalie também:

- Uso de autenticação multifator (MFA) obrigatória para todos os usuários IAM, adicionando uma camada extra de segurança.
- Aplicação do princípio do menor privilégio, garantindo que cada usuário tenha apenas as permissões estritamente necessárias para suas tarefas.
- Preferência pelo uso de federated access via provedores de identidade externos (IdP), utilizando roles IAM com credenciais temporárias para aumentar a segurança.
- Organização de permissões via grupos IAM para facilitar o gerenciamento e atualizações centralizadas das políticas de acesso.
- Regular revisão e desativação de usuários, papéis, políticas e credenciais não utilizadas para manter o ambiente seguro e enxuto.
- Evitar o uso do usuário root para tarefas do dia a dia, limitando seu uso somente para operações críticas.

As credenciais não deverão ser versionadas em sistemas de código fonte.

<div align="center">
<sub>Figura 6.2.1 - Adicionar usuários na IAM</sub>
<img src="../documentos/img/aws/IAM_aws.jpg" alt='IAM configuração' width="100%">
<sup>Fonte: techtarget (2025)</sup>
</div>
<div align="center">
<sub>Figura 6.2.2 - IAM adicionar novo usuário</sub>
<img src="../documentos/img/aws/IAM_newuser.jpg" alt='IAM adicionar novo usuário' width="100%">
<sup>Fonte: techtarget (2025)</sup>
</div>

### 3. Preparação dos Serviços Necessários

&emsp;Para deploy de NLP e aplicação dashboard, é essencial identificar e provisionar os seguintes serviços AWS:

- **Amazon S3**: armazenamento escalável e seguro para datasets, arquivos de modelo treinado, logs e artefatos de entrada/saída.
- **Amazon SageMaker**: para todo o ciclo de vida do modelo, desde o treinamento, ajuste fino (fine-tuning) e registro no SageMaker Model Registry, até o deploy em endpoints gerenciados para inferência em tempo real ou batch.
- **Amazon ECR (Elastic Container Registry)**: armazenamento e versionamento das imagens Docker da aplicação dashboard, facilitando o deploy em containers.
- **Amazon ECS**: orquestração do deploy da aplicação do dashboard, usando contêineres que executam a aplicação web, por exemplo, com FastAPI.
- **Amazon API Gateway**: para gerenciar e expor APIs da aplicação de forma segura, controlando tráfego, autenticação e monitoramento.
- **AWS Lambda**: opcional para funções serverless auxiliares, integração ou processamento event-driven.
- **Amazon SQS**: serviço de fila para orquestração da pipeline, desacoplando componentes e garantindo robustez e escalabilidade da aplicação.
- **Amazon RDS**: banco de dados relacional para armazenamento das métricas de análise de NLP e dados da aplicação, garantindo integridade, consultas eficientes e escalabilidade.
- **Amazon CloudWatch**: para coleta e monitoramento centralizado de logs, métricas e alertas sobre o desempenho do modelo e da aplicação.

<div align="center">
<sub>Figura 6.3.1 - Acessar todos os serviços AWS</sub>
<img src="../documentos/img/aws/servicos_aws.png" alt='Serviços AWS' width="100%">
<sup>Fonte: Material produzido pelos autores (2025)</sup>
</div>
<div align="center">
<sub>Figura 6.3.2 - Todos os serviços AWS</sub>
<img src="../documentos/img/aws/todosservicos_aws.png" alt='Todos os serviços AWS' width="100%">
<sup>Fonte: Material produzido pelos autores (2025)</sup>
</div>

### 4. Implantação do Modelo

**SageMaker + ECS + FastAPI**

&emsp;O modelo NLP será implantado diretamente no Amazon SageMaker, utilizando recursos para treinamento, fine-tuning (através de modelos pré-treinados, por exemplo via SageMaker JumpStart ou Hugging Face) e deploy no SageMaker Endpoint para inferência em tempo real. O modelo é registrado no **SageMaker Model Registry** para controle de versões e governança. As métricas geradas nas inferências são armazenadas no banco de dados Amazon RDS para análises posteriores.

&emsp;A aplicação de dashboard será empacotada em uma imagem Docker e armazenada no Amazon ECR. O deploy da aplicação será realizado via Amazon ECS com orquestração de containers para garantir escalabilidade e alta disponibilidade. Para a API da aplicação, será usada a FastApi, escolhida por ser rápida, moderna e fácil de desenvolver APIs escaláveis e produtivas..

&emsp;Será configurado o **Amazon SQS** para organizar a fila de execução, desacoplando os componentes do pipeline, garantindo escalabilidade, robustez e ordem na comunicação entre microserviços.

<div align="center">
<sub>Figura 6.4 - Dashboard ECS AWS</sub>
<img src="../documentos/img/aws/EC2.png" alt='ECS AWS Exemplo' width="100%">
<sup>Fonte: Material produzido pelos autores (2025)</sup>
</div>

### 5. Integração com Outros Serviços

&emsp;Otimize o fluxo de deploy integrando os seguintes componentes:

- **API Gateway + Lambda/ECS**: expõe endpoints da aplicação com autenticação, rate limiting e integração direta.
- **CloudWatch**: monitora requisições, uso de CPU/memória, falhas e alertas personalizados.
- **S3**: armazena logs e datasets usados nos processos.
- **IAM Roles**: define papéis específicos, limitando permissões do ambiente de execução para segurança.
- **Amazon SQS**: gerencia a fila para comunicação assíncrona entre componentes da pipeline.
- **Amazon RDS**: armazena métricas e dados relacionais gerados pelas análises NLP e dashboard.

### 6. Checklist de Pré-Requisitos para Deploy

- [ ] Conta AWS criada e verificada.
- [ ] Usuário IAM dedicado configurado, credenciais salvas de maneira segura.
- [ ] Região AWS definida conforme necessidades de latência e custo.
- [ ] Serviços principais identificados e aprovisionados: SageMaker, S3, ECR, ECS, API Gateway, SQS, RDS, CloudWatch.
- [ ] Modelo treinado, validado e registrado no SageMaker Model Registry.
- [ ] Dependências da aplicação dashboard documentadas em arquivo `requirements.txt` ou `Dockerfile`.
- [ ] Estratégia de monitoramento definida e implementada (CloudWatch).
- [ ] Pipeline orquestrada via Amazon SQS para comunicação desacoplada.
- [ ] Cenário de testes de endpoint planejado, cobrindo casos de sucesso e erro.

### 7. DoR (Definition of Ready)

- Cloud comercial escolhida: **AWS**, considerando escalabilidade, segurança e variedade de serviços.
- Conta AWS: criada ou com instruções claras de criação documentadas e revisadas.
- Responsável técnico: definido para etapas de preparação inicial (configuração, permissões, monitoramento).

### 8. DoD (Definition of Done)

- Conta AWS encontra-se ativa e operacional.
- Todos os serviços necessários identificados, documentados e aprovisionados.
- Checklist de pré-requisitos elaborado, validado e seguido.
- Documentação técnica completa, com exemplos práticos, capturas de tela dos passos realizados e instruções passo a passo para replicação.


# 7. Projeto Visual da Solução

&emsp;O projeto visual da solução Ganímedes representa a materialização da experiência do usuário na plataforma de monitoramento automatizado de qualidade de atendimento da Comgás. Esta seção apresenta o desenvolvimento completo da interface, desde a concepção estrutural até a implementação visual final, abrangendo wireframes, mockups de alta fidelidade e guias de estilo que norteiam a experiência dos usuários.

&emsp;A interface foi projetada especificamente para atender às necessidades das personas identificadas durante o processo de descoberta: Gabriel, o Monitor de Qualidade que necessita de uma visão macro das tendências de atendimento, e Marina, a Supervisora de Operações que requer insights acionáveis para tomada de decisões operacionais. O design prioriza simplicidade, clareza informacional e eficiência na navegação, elementos fundamentais para profissionais que dependem de dados precisos para otimizar a qualidade do atendimento.

&emsp;O sistema visual foi desenvolvido seguindo princípios de design centrado no usuário, considerando o contexto operacional da Comgás e a necessidade de processar informações complexas de forma intuitiva. A arquitetura da informação foi estruturada para suportar o fluxo de trabalho dos analistas de qualidade, permitindo navegação fluida entre diferentes níveis de detalhamento - desde dashboards executivos até análises granulares de ligações individuais.

&emsp;As interfaces desenvolvidas materializam os requisitos funcionais identificados no projeto, transformando funcionalidades como análise de qualidade (RF03), análise de sentimento (RF04), cálculo de scores (RF05) e dashboards com filtros (RF07) em elementos visuais tangíveis e utilizáveis. Cada tela foi cuidadosamente planejada para otimizar a experiência do usuário, reduzindo a carga cognitiva e maximizando a eficiência na identificação de padrões e anomalias nos dados de atendimento.

&emsp;A seguir, são apresentados os wireframes que definem a estrutura base das interfaces, seguidos pelos mockups de alta fidelidade que detalham a aplicação visual dos elementos de design, e finalmente o guia de estilos que garante consistência e identidade visual em todo o sistema.

## 7.1 Desenvolvimento de Wireframes

Os wireframes representam o esqueleto estrutural das interfaces do sistema, definindo a organização dos elementos, hierarquia da informação e fluxo de navegação sem se preocupar com aspectos visuais detalhados como cores, tipografia ou imagens. Eles servem como blueprint para o desenvolvimento das telas, permitindo validar a arquitetura da informação e a experiência do usuário antes da implementação visual.

O sistema FLAMAS conta com cinco wireframes principais que cobrem as funcionalidades essenciais da plataforma:

### Tela de Login

A tela de login representa o ponto de entrada do sistema, onde os usuários se autenticam para acessar as funcionalidades da plataforma.

<div align="center">
<sub>Figura 7.1.1 - Wireframe da tela de login do sistema FLAMAS</sub><br>
<img src="img/wireframes/wireframe-login.png" alt="Wireframe da tela de login" width="800"><br>
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

### Dashboard Principal

O dashboard oferece uma visão consolidada das principais métricas e indicadores do sistema, permitindo aos usuários acompanhar o desempenho e status geral das operações.

<div align="center">
<sub>Figura 7.1.2 - Wireframe do dashboard principal do sistema FLAMAS</sub><br>
<img src="img/wireframes/wireframe-dashboard.png" alt="Wireframe do dashboard principal" width="800"><br>
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

### Gestão de Atendimentos

A tela de atendimentos centraliza o gerenciamento das chamadas e interações com clientes, permitindo visualizar, filtrar e analisar os dados de atendimento.

<div align="center">
<sub>Figura 7.1.3 - Wireframe da tela de gestão de atendimentos</sub><br>
<img src="img/wireframes/wireframe-atendimentos.png" alt="Wireframe da tela de atendimentos" width="800"><br>
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

### Sistema de Notícias

A seção de notícias permite o gerenciamento e visualização de informações relevantes e atualizações do sistema para os usuários.

<div align="center">
<sub>Figura 7.1.4 - Wireframe da tela de notícias do sistema</sub><br>
<img src="img/wireframes/wireframe-noticias.png" alt="Wireframe da tela de notícias" width="800"><br>
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

### Painel Administrativo

O painel administrativo fornece acesso às funcionalidades de configuração e gerenciamento do sistema, destinado aos usuários com perfil administrativo.

<div align="center">
<sub>Figura 7.1.5 - Wireframe do painel administrativo do sistema FLAMAS</sub><br>
<img src="img/wireframes/wireframe-admin.png" alt="Wireframe do painel administrativo" width="800"><br>
<sup>Fonte: Material produzido pelos autores (2025).</sup>
</div>

### Considerações de Design

Os wireframes apresentados estabelecem a estrutura base das interfaces do sistema FLAMAS, priorizando simplicidade, consistência visual e navegação intuitiva. Servem como fundamento para o desenvolvimento dos mockups de alta fidelidade e implementação final das telas do sistema.

## 7.2 Desenvolvimento de Mockups

&emsp;Após a definição dos wireframes, que estabelecem a estrutura básica, criamos de mockups de alta fidelidade. Enquanto os wireframes representam o esqueleto da interface, os mockups apresentam uma visualização mais detalhada e próxima do produto final, incluindo elementos visuais como cores, tipografia, imagens e componentes específicos de UI.

&emsp;Acesse o link para visualizar [protótipo funcional](https://www.figma.com/proto/Tnny8iOKjjZt3iaq8VsPwU/Wireframe?page-id=35%3A8&node-id=35-24&viewport=1917%2C239%2C0.39&t=JdQD3C6CfsW5Yu55-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=35%3A24) no Figma.

### 7.2.1 Tela Login

&emsp;A porta de entrada da plataforma é a tela de Login, idealizada para ser feito o acesso seguro dos usuários autorizados. Com um design limpo e profissional, a tela apresenta ao fundo o ambiente da Comgás. No centro, solicita-se as credenciais do usuário através dos campos "E-mail" e "Senha". O acesso é concluído pelo botão "Login", e a interface também oferece links de apoio.

<div align="center">
<sub>Figura 7.2.1 - Mockup Login</sub>

<img src="../documentos/img/interface/Login.jpg" alt='Mockup' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

### 7.2.2 Tela Dashboard

&emsp;Uma vez autenticado, o usuário é direcionado ao Dashboard Principal, que materializa o requisito RF07 ao funcionar como uma central de comando visual. Este painel oferece ao gestor uma visão macro imediata da operação, com métricas consolidadas sobre a tendência da qualidade, análise de sentimento e desempenho por atendente, permitindo a rápida identificação de padrões e desvios estratégicos.

<div align="center">
<sub>Figura 7.2.2 - Mockup Dashboard</sub>

<img src="../documentos/img/interface/Dashboard.jpg" alt='Mockup Dashboard' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

### 7.2.3 Tela Atendimento

&emsp;Quando o dashboard aponta uma tendência que exige análise, o usuário pode aprofundar essa investigação na Tela de Atendimentos. Esta seção permite a exploração de cada interação, sendo o ponto onde os requisitos de análise de qualidade (RF03), sentimento (RF04) e cálculo de score (RF05) se tornam visíveis. Nela, é possível ouvir o áudio da chamada, ler a transcrição e visualizar as pontuações específicas, fornecendo a Gabriel as ferramentas necessárias para auditorias e feedbacks.

<div align="center">
<sub>Figura 7.2.3 - Mockup Atendimento</sub>

<img src="../documentos/img/interface/Atendimentos.jpg" alt='Mockup Atendimento' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

### 7.2.4 Tela Upload

&emsp;Para que a análise ocorra, o sistema precisa ser alimentado com os dados brutos. A Tela de Upload cumpre essa função, servindo como ponto de entrada para os áudios das chamadas e atendendo diretamente ao requisito RF01. A interface foi projetada para ser objetiva e funcional, exibindo um histórico de envios e o status do processamento de cada arquivo, garantindo transparência no fluxo de dados.

<div align="center">
<sub>Figura 7.2.4 - Mockup Upload</sub>

<img src="../documentos/img/interface/Upload.jpg" alt='Mockup Upload' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

### 7.2.5 Tela Notícias

&emsp;Complementando as funcionalidades de análise, a plataforma incorpora um Feed de Notícias, que age como um canal de comunicação interna. Embora não seja um requisito funcional primário, esta seção agrega valor ao manter a equipe informada sobre novidades da empresa e melhores práticas.

<div align="center">
<sub>Figura 7.2.5 - Mockup Notícias</sub>

<img src="../documentos/img/interface/Notícias.jpg" alt='Mockup Notícias' width="100%">

<sup>Fonte: Material produzido pelos autores (2025)</sup>

</div>

## 7.3 Guia Visual

O guia de estilos define os elementos visuais que compõem a identidade do sistema, garantindo consistência em todas as interfaces desenvolvidas. Ele estabelece cores, tipografia, ícones, grid, logotipo e padrões de arredondamento de bordas, servindo como referência para o design e implementação da interface do usuário.

<div align="center">
<sub>Figura 7.3 - Guia de estilos </sub><br>
<img src=../documentos/img/guia-estilos/Guiadeestilos.png alt="Guia de estilos geral" width="900"><br>
<sup>Fonte: Material produzido pelos autores (2025). Disponível em: <a href="https://www.figma.com/design/dRCNak8DNf0AI9q0781Xpm/guia-de-estilos?node-id=0-1&t=WQFwROtWEVCdRRyK-1" target="_blank">Figma</a></sup>
</div>

### Cores, Tipografia, Grid, Iconografia e Logotipo

O sistema adota uma paleta de cores cuidadosamente definida e organizada em três categorias principais:

- **Cores principais**: utilizadas em elementos de maior destaque, como botões de ação primária e áreas que representam a identidade principal da marca.
- **Cores secundárias**: aplicadas para complementar a identidade visual, adicionando contraste e hierarquia nos elementos gráficos.
- **Cores neutras**: empregadas como base para fundos, textos e elementos de suporte, proporcionando equilíbrio e legibilidade à interface.

A **tipografia** escolhida é a **Roboto**, selecionada por sua legibilidade e ampla aplicação em sistemas digitais. A hierarquia textual é organizada em diferentes níveis:

- _Header 1_: títulos principais e seções de maior destaque
- _Header 2_: subtítulos e parágrafos explicativos
- _Header 3_: ênfase em informações relevantes
- _Header 4_: notas e rodapés
- _Button_: rótulos de botões de ação

O **grid** é estruturado em 12 colunas do tipo _stretch_, com _gutter_ de 20px e margens de 40px, assegurando alinhamento consistente entre os elementos da interface. Essa estrutura facilita a organização do conteúdo e promove responsividade em diferentes dispositivos.

A **iconografia** segue um padrão minimalista e facilmente reconhecíveis. Eles são aplicados em botões, menus e interações do usuário, reforçando a usabilidade e reduzindo ambiguidades na navegação.

O **logotipo** constitui o elemento central da identidade visual do sistema, representando sua essência e valores. Ele deve ser aplicado respeitando margens de segurança, tamanhos mínimos e variações de cor, sempre mantendo a legibilidade e o impacto visual.

<div align="center">
<sub>Figura 7.3.1 - Padrões de Border Radius</sub><br>
<img src=../documentos/img/guia-estilos/borderguia.png alt="Border radius do sistema" width="800"><br>
<sup>Fonte: Material produzido pelos autores (2025). Disponível em: <a href="https://www.figma.com/design/dRCNak8DNf0AI9q0781Xpm/guia-de-estilos?node-id=0-1&t=WQFwROtWEVCdRRyK-1" target="_blank">Figma</a></sup>
</div>

### Border Radius

O arredondamento de bordas foi padronizado para garantir consistência e modernidade na interface, aplicando diferentes valores conforme o elemento:

- **8px**: Botões e campos de input
- **12px**: Cartões e blocos de informação
- **16px**: Modais e caixas de login
- **30px**: Chips e botões especiais
- **50%**: Avatares e elementos circulares

### Considerações de Design

O guia de estilos do sistema foi desenvolvido para reforçar a clareza, consistência e identidade visual em todas as telas.  
A aplicação padronizada das cores, tipografia, ícones e grid assegura uma experiência coesa para os usuários.  
O uso de bordas arredondadas em diferentes níveis proporciona modernidade e suavidade, reforçando a estética amigável e acessível do sistema.

# 8. Desenvolvimento do Projeto

&emsp;Esta seção apresenta a implementação técnica da solução de análise automatizada de qualidade de atendimento, abordando a arquitetura de código e a integração dos modelos de processamento de linguagem natural. O projeto utiliza uma stack baseada em Python para backend, React para frontend, e serviços AWS para infraestrutura em nuvem. Os modelos de machine learning implementados incluem análise de sentimento com transformers da Hugging Face, integração com APIs de Speech-to-Text e Text-to-Speech para processamento completo de áudio.

## 8.1 Arquitetura de Codificação e Estrutura de Diretórios

&emsp;A estrutura de diretórios do projeto foi organizada para promover modularidade, reutilização de código e separação entre camadas de aplicação. O backend segue o padrão de arquitetura em camadas (routers, services, schemas), enquanto o frontend adota componentização React com separação entre páginas, componentes reutilizáveis e serviços de API. Esta seção detalha a organização dos principais módulos, a arquitetura dos componentes de análise de qualidade e sentimento, e as decisões técnicas que fundamentam a implementação da solução. Apresentamos também a estrutura dos modelos de NLP, endpoints da API, e exemplos práticos de uso dos componentes desenvolvidos.

### 8.1.1 Modelo de Análise de Qualidade de Atendimento

&emsp; O sistema de análise de qualidade implementado segue rigorosamente os critérios oficiais da Comgás, baseado no **Formulário de Qualidade N1**. A solução utiliza processamento de linguagem natural (NLP) com padrões regex otimizados para detectar conformidades e não conformidades nos atendimentos.

#### 8.1.1.1 Arquitetura do Sistema de Qualidade

&emsp; O `CallQualityAnalyzer` é o componente central que implementa **14 dos 22 critérios oficiais** da Comgás (63,6% de cobertura), categorizados em:

- **Critérios NC (Não Conformidade)**: Reduzem a pontuação do atendimento (11 critérios implementados)
- **Critérios NCG (Não Conformidade Grave)**: Zeram automaticamente a pontuação (3 critérios implementados)

**Componentes principais:**
- `quality_analyzer.py`: Motor principal com definição completa dos 22 critérios
- `quality_evaluators.py`: Métodos específicos funcionais para 14 critérios
- `quality.py`: API REST com 6 endpoints especializados

#### 8.1.1.2 Critérios Implementados e Funcionais (14/22)

#### Critérios de Abertura e Encerramento (NC)
1. **Abertura de Contato** (peso 5): Identificação Comgás, fraseologia callback, prontidão
2. **Procedimento de Espera** (peso 5): Comunicação durante consultas, retorno adequado
3. **Encerramento de Contato** (peso 2): Despedida cordial, disponibilidade, confirmação

#### Critérios de Condução (NC)
4. **Cordialidade** (peso 8): Expressões de cortesia vs linguagem inadequada
5. **Diálogo** (peso 8): Ausência de vícios, gerundismo, sondagem efetiva
6. **Identificação Positiva** (peso 8): Solicitação/validação de dados, pessoa de contato
7. **Análise de Histórico** (peso 12): Consulta, análise e uso adequado do histórico
8. **Abertura de STs** (peso 13): Protocolos informados, registro completo
9. **Conhecimento de Produtos** (peso 11): Informações técnicas, procedimentos
10. **Oportunidades de Negócio** (peso 10): Débito automático, fatura digital
11. **Direcionou para Pesquisa** (peso 5): Direcionamento para pesquisa de satisfação

#### Critérios Graves Implementados (NCG)
12. **Ética** (peso 100): Detecção de palavrões, ofensas, comentários negativos sobre empresa
13. **Induziu Encerramento** (peso 100): Pressão psicológica para finalizar ligação prematuramente
14. **Confirmação de Dados Ausente** (peso 100): Dados sensíveis mencionados sem confirmação adequada

#### 8.1.1.3 Critérios Não Implementados (8/22)

**Limitações técnicas que impedem implementação:**
- **Confirmação Dados Desnecessária** (NC-5): Requer validação com histórico de dados
- **Procedimento Incorreto** (NCG-100): Necessita base de conhecimento Comgás
- **Direcionamento Incorreto** (NCG-100): Requer mapeamento de competências
- **Registro Incompleto** (NCG-100): Precisa validação com sistema interno
- **OS Incorreta** (NCG-100): Integração com sistema de ordens de serviço
- **Desconectou Indevidamente** (NCG-100): Logs detalhados de telefonia
- **Verificação OS Incompleta** (NCG-100): Sistema de validação de OS
- **Reajuste Incorreto** (NCG-100): Base regulatória ARSESP atualizada

#### 8.1.1.4 Detecção por Padrões Regex

&emsp; O sistema utiliza padrões regex otimizados para o português brasileiro:

```python
# Exemplo de padrões para cortesia
padroes_cortesia = [
    r"por\s+favor", r"obrigad[oa]", r"com\s+licen[çc]a",
    r"desculpe", r"gostaria", r"muito\s+obrigad[oa]"
]

# Exemplo de padrões para problemas éticos
padroes_eticos = [
    r"droga", r"merda", r"idiota", r"burro"
]
```

#### 8.1.1.5 Cálculo de Score

&emsp; O score final segue a metodologia oficial da Comgás:

- **Com NCG**: Score = 0.0 (automático)
- **Sem NCG**: Score = ((pontos_possíveis - pontos_perdidos) / pontos_possíveis) × 10

**Exemplo de resposta da API:**

```json
{
  "overall_quality_score": 8.5,
  "score_detalhado": {
    "pontos_possiveis": 100,
    "pontos_perdidos": 15,
    "percentual_conformidade": 85.0
  },
  "falhas_graves": [],
  "tem_falha_grave": false,
  "analise_por_criterio": {
    "cordialidade": {
      "conforme": true,
      "peso": 8,
      "tipo": "NC"
    }
  },
  "diagnostico_resolucao": "Atendimento resolvido sem falhas detectadas",
  "processing_time": 0.95
}
```

#### 8.1.1.6 Endpoints da API de Qualidade

**6 endpoints especializados com documentação Swagger:**

1. **`POST /analyze`**: Análise de qualidade por transcrição de texto
2. **`POST /analyze-audio`**: Pipeline completo áudio → transcrição → análise (Whisper)
3. **`GET /criterios`**: Informações detalhadas dos 22 critérios definidos
4. **`GET /metrics`**: Estatísticas de capacidade e limitações do sistema
5. **`POST /test`**: Execução de testes automatizados com exemplos
6. **`GET /health`**: Verificação de status e funcionamento dos componentes

#### 8.1.1.7 Capacidades e Performance

**Implementado com sucesso (63,6% de cobertura):**
- ✅ **14/22 critérios** do Formulário N1 com lógica funcional
- ✅ **Detecção de NCGs críticos**: Ética, indução a encerramento, dados sem confirmação
- ✅ **Processamento de áudio**: Pipeline completo com Whisper (português otimizado)
- ✅ **Performance otimizada**: ~0.9s por análise de transcrição
- ✅ **23 testes unitários**: 100% de cobertura das funcionalidades críticas
- ✅ **Score conforme Comgás**: Metodologia oficial com penalizações corretas

**Limitações técnicas identificadas:**
- ❌ **8 critérios** requerem integração com sistemas internos Comgás
- ❌ **70% dos NCGs** não detectáveis sem APIs externas
- ❌ **Sem validação** de procedimentos específicos da empresa
- ❌ **Análise textual apenas**: Não detecta problemas de áudio/telefonia

**Cobertura por tipo de critério:**
- **Critérios NC**: 11/12 implementados (91,7%)
- **Critérios NCG**: 3/10 implementados (30%)
- **Detecção ética**: 100% funcional
- **Procedimentos básicos**: 82% de cobertura

## 8.2 Modelo de Análise de Qualidade e Processamento de Linguagem Natural

&emsp; Esta seção apresenta os modelos de processamento de linguagem natural utilizados para análise automática de qualidade e sentimento nos atendimentos da Comgás.

### 8.2.1 Análise de Sentimento com Hugging Face Transformers

#### Visão Geral e Princípios Fundamentais

&emsp; A análise de sentimento é implementada utilizando o modelo **`nlptown/bert-base-multilingual-uncased-sentiment`** da biblioteca Hugging Face Transformers, especificamente otimizado para o português brasileiro. O sistema identifica automaticamente o tom emocional das conversas entre atendentes e clientes, conforme detalhado na seção 8.3.1.3.

#### Finalidade e Benefícios

&emsp; O modelo de análise de sentimento permite:
- Detecção automática de insatisfação do cliente
- Identificação de padrões emocionais nos atendimentos
- Geração de alertas proativos para supervisores
- Melhoria contínua da experiência do cliente

### 8.2.2 Análise de Qualidade (Conformidade) com Sentence-Transformers

#### Visão Geral e Princípios Fundamentais

&emsp; A análise de qualidade utiliza modelos Sentence-Transformers para comparar a similaridade semântica entre o conteúdo das ligações e os padrões de qualidade estabelecidos pela Comgás. O sistema calcula scores de conformidade baseados em critérios objetivos.

#### Finalidade e Benefícios

&emsp; Esta implementação oferece:
- Avaliação objetiva e padronizada da qualidade
- Detecção automática de não conformidades
- Análise escalável para grandes volumes de chamadas
- Relatórios detalhados por critério avaliado

#### Implementação e Exemplos de Código

```python
from sentence_transformers import SentenceTransformer, util
import torch

# Carregar modelo pré-treinado para análise de qualidade
model = SentenceTransformer('sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2')

# Exemplo de checklist de qualidade
checklist_item = "O atendente se identificou corretamente no início da chamada"

# Exemplo de texto falado conforme
texto_falado_conforme = "Bom dia, aqui é João da Comgás, como posso ajudar?"

# Calcular embeddings
embedding_checklist = model.encode(checklist_item, convert_to_tensor=True)
embedding_texto_falado = model.encode(texto_falado_conforme, convert_to_tensor=True)

# Calcular similaridade
similaridade = util.cos_sim(embedding_checklist, embedding_texto_falado)
print(f"Texto Falado (Conforme): '{texto_falado_conforme}'")
print(f"Similaridade de Cosseno: {similaridade.item():.4f}")

# Exemplo com outro texto
texto_falado_nao_conforme = "E aí, tudo bem?"
embedding_texto_falado_nao_conforme = model.encode(texto_falado_nao_conforme, convert_to_tensor=True)
similaridade_nao_conforme = util.cos_sim(embedding_checklist, embedding_texto_falado_nao_conforme)
print(f"\nTexto Falado (Não Conforme): '{texto_falado_nao_conforme}'")
print(f"Similaridade de Cosseno: {similaridade_nao_conforme.item():.4f}")
```

### 8.2.3 Implementação da Análise de Qualidade com Sentence-Transformers

#### Implementação e Exemplos de Código

&emsp; A implementação prática da análise de qualidade utiliza uma abordagem híbrida que combina modelos de similaridade semântica com regras específicas de negócio:

```python
class QualityAnalyzer:
    def __init__(self):
        self.model = SentenceTransformer('sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2')
        self.quality_criteria = self.load_quality_criteria()

    def analyze_call_quality(self, transcript):
        """Analisa a qualidade de uma chamada com base na transcrição"""
        results = {}

        for criterion, expected_pattern in self.quality_criteria.items():
            similarity_score = self.calculate_similarity(transcript, expected_pattern)
            results[criterion] = {
                'score': similarity_score,
                'compliant': similarity_score > 0.7,
                'evidence': self.extract_evidence(transcript, expected_pattern)
            }

        return results

    def calculate_similarity(self, text, pattern):
        """Calcula similaridade entre texto e padrão esperado"""
        embedding_text = self.model.encode(text, convert_to_tensor=True)
        embedding_pattern = self.model.encode(pattern, convert_to_tensor=True)
        return util.cos_sim(embedding_text, embedding_pattern).item()
```

### Assembly AI - API Speech to Text

&emsp;Para atender aos requisitos de análise de qualidade e de sentimento das chamadas da Comgás, o grupo propõe a adoção da API da **AssemblyAI** como a solução primária para transcrição de áudios. Esta escolha se alinha com o objetivo de entregar uma solução de alta precisão, otimizada para o setor de atendimento ao cliente e com um custo operacional significativamente reduzido.

&emsp;A AssemblyAI é uma plataforma de Speech-to-Text que utiliza modelos de aprendizado de máquina de última geração. O serviço é focado em fornecer transcrições de alta precisão para a indústria, sendo uma alternativa competitiva a serviços de larga escala como Amazon Transcribe e Google Speech-to-Text.

#### Precisão e Recursos de Transcrição

&emsp;A AssemblyAI se destaca por sua alta precisão, especialmente para áudios de conversação. O serviço oferece recursos avançados que são cruciais para a análise de chamadas telefônicas:

- **Identificação de Falantes (Speaker Diarization)**: A API é capaz de distinguir e marcar diferentes falantes no áudio, um recurso fundamental para analisar a conversa entre o atendente e o cliente.
- **Pontuação e Formatação Automática**: O serviço adiciona pontuação, quebras de parágrafo e letras maiúsculas ao texto transcrito, facilitando a leitura e a posterior análise de texto.
- **Suporte ao Idioma Português**: O modelo pode detectar automaticamente o idioma falado, como também, possui suporte para o **português brasileiro** que é de alta qualidade, atendendo diretamente à necessidade do projeto.

#### Vantagens Técnicas e de Implementação

&emsp;Apesar de ser uma API externa, a AssemblyAI oferece uma arquitetura que se integra de forma fluida com a infraestrutura AWS existente:

- **API Simples e Direta**: A API é baseada em HTTP e tem endpoints claros para iniciar a transcrição (`/v2/transcript`) e obter o resultado. O processo de autenticação é simplificado, utilizando uma chave de API para autorização, o que facilita a integração com funções Lambda.
- **Uso de URLs Pré-assinadas**: A AssemblyAI não precisa de acesso direto aos buckets S3 e nem que eles estejam públicos na internet. Em vez disso, a API pode processar arquivos usando URLs de acesso temporário(`pre-signed URLs`) geradas por usuários autenticados. Isso garante que o bucket permaneça privado e seguro, com acesso de forma controlada.
- **Modelo Assíncrono para Eficiência**: O serviço opera de forma assíncrona. Após o upload do áudio, a API retorna um ID de transcrição. A recuperação do resultado é feita em uma etapa posterior, evitando o polling constante ou manutenção de canais de conexão abertos (como em WebSockets). Nesse sentido, apesar do desafio imposto pela ausência de um webhook para alerta de conclusão da transcrição por parte da API da Assembly AI, a orientação a eventos proposta pela arquitetura da solução permite lidar com esse empecilho de forma a não afetar a performance da solução.

#### Otimização de Custos

&emsp;Além disso, um dos argumentos mais fortes para a escolha da AssemblyAI é a sua estrutura de preços, que oferece uma vantagem competitiva substancial em relação a outras plataformas.

- **Custo por Minuto**: O custo da AssemblyAI é de **$0.0045 por minuto** de áudio transcrito.

&emsp;Comparando com outras APIs líderes de mercado:

- **Amazon Transcribe**: Varia de $0.024/min a $0.015/min.
- **Google Speech-to-Text**: Cobra cerca de $0.032/min para transcrições telefônicas com dois canais.

&emsp;A adoção da AssemblyAI pode representar uma economia de **mais de 80%** em relação ao Amazon Transcribe e Google Speech-to-Text, dependendo da volumetria de áudio processado, o que torna a solução economicamente viável e sustentável a longo prazo, mesmo com um grande volume de chamadas.

#### Conclusão

&emsp;A escolha da AssemblyAI se justifica pela sua combinação de **alta precisão** para o idioma português e capacidade de diarização para áudios de conversação, com uma **estrutura de custos extremamente vantajosa**. A implementação desta API não apenas atende a todos os requisitos do projeto da Comgás, mas também otimiza significativamente o custo operacional da solução.

&emsp;Mais informações sobre a API selecionada podem ser encontradas na documentação oficial da AssemblyAI, disponível neste [link](https://www.assemblyai.com/docs).

### Amazon Polly - API Text to Speech

&emsp;Para complementar a solução de análise de qualidade das chamadas da Comgás, implementaremos também a funcionalidade de conversão de texto em áudio através da Amazon Polly, serviço de Text-to-Speech (TTS) da AWS. Esta API será responsável por transformar textos em fala natural e realística, permitindo a criação de respostas automatizadas, avisos sonoros personalizados ou mesmo a reprodução de análises e relatórios em formato de áudio para os operadores e gestores, permitindo termos uma solução mais inclusiva.

&emsp;A Amazon Polly utiliza tecnologias avançadas de aprendizado de máquina para converter texto em fala que soa natural, oferecendo diferentes tipos de vozes com qualidades distintas. O serviço disponibiliza vozes padrão (Standard), vozes neurais (Neural) que oferecem maior naturalidade, e as mais recentes vozes generativas que proporcionam conversas ainda mais humanas e emocionalmente engajadas.

&emsp;O suporte a idiomas da Amazon Polly é abrangente, oferecendo 47 vozes masculinas e femininas distribuídas em 24 idiomas diferentes, incluindo suporte robusto ao português brasileiro. A Amazon Polly agora suporta tanto vozes padrão quanto neurais em português brasileiro e português europeu, garantindo flexibilidade na escolha da voz mais adequada para cada situação.

&emsp;Entre os recursos avançados da Amazon Polly está o suporte completo ao SSML (Speech Synthesis Markup Language), que permite controle refinado sobre aspectos da fala como pronúncia, velocidade, volume, pausas e entonação. Através do SSML é possível ajustar a pronúncia de termos técnicos específicos do setor de gás natural, controlar o ritmo da fala para melhor compreensão, e adicionar pausas estratégicas em pontos importantes dos áudios gerados. O serviço também oferece diferentes estilos de fala, incluindo o estilo "newscaster" que proporciona uma locução mais profissional e adequada para comunicados institucionais.

&emsp;A qualidade das vozes neurais representa um diferencial significativo, utilizando técnicas avançadas de machine learning para produzir fala mais natural com melhor ritmo, pausas adequadas e articulação sonora superior. Essas vozes são particularmente úteis quando se deseja criar experiências de áudio mais envolventes e profissionais, como em sistemas de atendimento automatizado ou na geração de relatórios falados.

&emsp;O modelo de preços da Amazon Polly segue o padrão pay-as-you-go, cobrando baseado no número de caracteres convertidos em fala e nas vozes específicas utilizadas. Novos clientes podem sintetizar milhões de caracteres gratuitamente por mês durante os primeiros 12 meses, o que é vantajoso para a fase inicial de implementação.

&emsp;As vantagens da escolha da Amazon Polly incluem a alta qualidade das vozes neurais em português brasileiro, integração nativa com a infraestrutura AWS já utilizada no projeto, escalabilidade automática conforme a demanda, APIs robustas e bem documentadas, e flexibilidade para implementar desde funcionalidades simples até sistemas complexos de síntese de voz.

&emsp;Mais informações sobre a API selecionada podem ser encontradas na documentação oficial da AWS, disponível neste [link](https://docs.aws.amazon.com/polly/latest/dg/what-is.html).

## 8.3 Desenvolvimento de Features

&emsp;Nesta seção, temos a documentação do planejamento das features e entregas que serão realizadas nas Sprints 3, 4 e 5. Nas subseções desta, é possível identificar as features que foram desenvolvidas em cada Sprint.

&emsp;Para visualizar com um maior nível detalhamento o planejamento de entregas do grupo para as Sprints 3, 4 e 5, basta acessar esse [link](https://docs.google.com/document/d/1Nc8bEdq_YccBKY_CA_FfxxGYWPBW2hwBhQMC0Wev5pc/edit?usp=sharing).

---

### Cronograma de Desenvolvimento

#### Sprint 3 (Desenvolvimento Inicial)

**Objetivo Central:** Estabelecer a base técnica do sistema com foco na criação do núcleo funcional: recepção de áudios, processamento inicial de NLP e interface básica para validação do fluxo.

**Principais Entregas**:

- Configuração da infraestrutura de banco de dados
- Implementação inicial das APIs de processamento
- Desenvolvimento dos componentes Docker básicos
- Interface front-end com dados mockados
- Planejamento dos testes e validações

#### Sprint 4 (Integração e Refinamento)

**Objetivo Central:** Conectar todos os componentes desenvolvidos, implementar persistência de dados, iniciar deploy e executar primeira bateria completa de testes sistêmicos.

**Principais Entregas**:

- Integração completa entre front-end e back-end
- Finalização das APIs de processamento
- Implementação do sistema de upload de áudio
- Testes de integração e funcionalidade
- Deploy inicial e configuração de webhooks

#### Sprint 5 (Finalização e Validação)

**Objetivo Central:** Completar todas as funcionalidades, finalizar documentação técnica, validar requisitos pendentes e preparar a apresentação final do projeto.

**Principais Entregas**:

- Sistema completamente funcional
- Finalização dos modelos de PLN
- Todos os testes de qualidade realizados
- Análise financeira finalizada
- Documentação completa
- Deploy de produção

---

## 8.3.1 Sprint 3

### Visão Geral da Pipeline de Transcrição

&emsp;Nesta sprint, o foco foi a criação de uma **pipeline de transcrição de áudio** robusta, tolerante a falhas e custo efetiva, a qual foi construída na AWS. A arquitetura implementada resolveu o desafio de processar tarefas demoradas de forma eficiente, sem bloquear o sistema ou gerar custos desnecessários.

&emsp;O avanço principal foi o desenvolvimento de uma pipeline de transcrição de áudios com **modelo orientado a eventos**. A pipeline é capaz de:

- **Receber arquivos de áudio e vídeo continuamente (altamente disponível)**: O processo de transcrição é iniciado automaticamente após o upload de um arquivo, sem a necessidade de intervenção manual ou de uma API síncrona aguardando uma resposta.
- **Desacoplamento da arquitetura**: O uso de uma fila SQS separa o início da transcrição do seu processamento final. Isso significa que, se a API de transcrição demorar a responder, a primeira função Lambda não precisa esperar. Ela simplesmente envia uma mensagem para a fila e encerra sua execução, economizando tempo de computação e reduzindo custos.
- **Eliminar polling desnecessário**: O atraso de 15 segundos na fila SQS foi uma solução para evitar o `polling` (consultas constantes) à API de transcrição, visto que a API Speech to Text não disponibiliza um webhook para alerta de conclusão da transcrição. Sendo assim, ao invés de pagar pelo tempo de computação da Função Lambda enquanto ela espera a transcrição ficar pronta, a pipeline aproveita o serviço de fila para agendar o processamento, garantindo que o consumidor só seja ativado quando a mensagem estiver visível.

&emsp;O resultado é um sistema altamente **resiliente e eficiente**, preparado para lidar com um volume crescente de solicitações de transcrição sem comprometer o desempenho ou a estabilidade - idealmente, um volume de 20 mil arquivos de áudio por mês. Nesse sentido, a arquitetura atual é uma base sólida para futuras melhorias, como o processamento de áudios maiores, o aumento da volumetria de dados processados ou a integração com outros serviços.

### 8.3.1.1. API para Receber Áudios

A primeira etapa do seu sistema é uma API que recebe os áudios dos usuários e os envia para o bucket S3. Esta API é o ponto de entrada para o fluxo de transcrição.

#### Endpoints

- **`POST /upload`**: Endpoint para upload de arquivos de áudio por parte do usuário.

#### Parâmetros de Entrada (Payload)

- **Tipo**: `multipart/form-data`

- **Corpo da Requisição**:

  - `file` (obrigatório): O arquivo de áudio ou vídeo a ser transcrito.
  - **Formatos aceitos**: Formatos de áudio e vídeo suportados pela AssemblyAI, incluindo, mas não se limitando a, `.mp3`, `.m4a`, `.wav`, e `.mp4`. Para mais detalhes, verifique a documentação <a href="https://www.assemblyai.com/docs"><strong>aqui</strong></a>.

- **Exemplo de Requisição (usando `curl`)**:

  ```bash
  curl -X POST \
    --url 'https://api.assemblyai.com/v2/transcript' \
    -H 'Content-Type: multipart/form-data' \
    -F 'file=@/caminho/do/audio.mp3'
  ```

##### Códigos de Resposta

- **`200 OK`**: A requisição foi processada com sucesso. O arquivo foi aceito e enviado para o S3, iniciando o fluxo de transcrição.
- **`400 Bad Request`**: A requisição não pôde ser processada devido a dados inválidos. Isso pode ocorrer se o tipo de arquivo não for suportado ou se o payload estiver malformado.
- **`500 Internal Server Error`**: Um erro inesperado ocorreu no servidor durante o processamento da requisição.

##### Estrutura da Resposta

- **Resposta de Sucesso (200 OK)**:
  ```json
  {
    "message": "Upload de áudio concluído e processo de transcrição iniciado.",
    "file_name": "nome_do_arquivo.mp3"
  }
  ```
- **Resposta de Erro (400 Bad Request)**:
  ```json
  {
    "error": "Tipo de arquivo não suportado. Por favor, envie um arquivo de áudio ou vídeo."
  }
  ```

---

### 8.3.1.2. Sistema de Troca de Mensagens

#### Descrição do Sistema de Mensagens

O sistema utiliza o **SQS** para orquestrar o fluxo de trabalho de transcrição de forma assíncrona. Diferente de sistemas como RabbitMQ ou Kafka, que se baseiam em tópicos/canais de publicação-assinatura, o SQS utiliza um modelo de fila de mensagens. Isso garante que cada mensagem seja processada por um único consumidor, tornando o processamento mais robusto.

Além disso, a escolha pelo uso do serviço de mensageria permitiu reduzir o tempo de desenvolvimento, considerando implicações de segurança, disponibilidade e integração em uma alternativa de serviço de mensageria auto-gerenciado.

A fila SQS, `transcriptions_queue`, atua como um buffer, armazenando IDs de transcrição da AssemblyAI. Ela é configurada com um atraso de 15 segundos (`DelaySeconds`), garantindo que o áudio tenha sido processado e transcrito pela API externa antes que a mensagem se torne visível para o consumidor.

##### Detalhes sobre Produtores e Consumidores

- **Produtor de Mensagens (Função Lambda)**: A função `call-assemblyai-api-function` atua como o produtor.
  - **Configuração**: Esta Lambda é disparada por um evento do S3. Após iniciar a transcrição na AssemblyAI, ela serializa um objeto JSON para uma string e envia para a fila SQS.
  - **Conteúdo da Mensagem (Body)**: O corpo da mensagem é uma string JSON contendo o ID da transcrição e o nome original do arquivo.
  - **Exemplo de Mensagem Serializada**:
    ```json
    "{"transcript_id": "id_transcricao", "original_s3_key": "audio.m4a"}"
    ```
- **Consumidor de Mensagens (Função Lambda)**: A função `get_transcription_function` atua como o consumidor.
  - **Configuração**: Esta Lambda é disparada diretamente pela fila SQS. Quando uma nova mensagem se torna visível (após o atraso de 15s), a Lambda é invocada para processá-la.
  - **Processamento da Mensagem**: A Lambda lê a mensagem, desserializa a string JSON de volta para um objeto Python, faz uma requisição para a AssemblyAI usando o `transcript_id`, e salva o arquivo de texto da transcrição em um bucket S3 (`transcriptions`).

##### Casos de Uso e Testes

- **Caso de Uso**: Fluxo de Transcrição Completo
  - Um usuário faz o upload de um arquivo via interface gráfica, a qual aciona um servidor web.
  - O servidor web (back-end da aplicação) irá realizar o upload ao bucket S3 (`audio-files`).
  - O upload no S3 dispara a `call-assemblyai-api-function`.
  - Esta Lambda inicia a transcrição na AssemblyAI e posta uma mensagem na fila SQS.
  - O SQS mantém a mensagem invisível por 15 segundos (tempo suficiente para que todos os áudios usados em desenvolvimento fossem corretamente transcritos).
  - A `get_transcription_function` é trigada e processa a mensagem, salvando a transcrição final no S3.
- **Testes iniciais**:
  - **Testes de Integração**: O upload diretamente via console de gerenciamento da AWS do áudio no bucket (`audio-files`) dispara a pipeline de transcrição, a qual chama a API de Speech to Text, recupera a transcrição, deleta a mensagem do id_transcrição na fila SQS, gera logs do CloudWatch em todas as etapas e gera um o arquivo de transcrição no formato `.txt`, salvo no bucket S3 (`transcriptions`).
  - **Testes de Resiliência**: Foram realizados testes de publicação com mensagens inválidas na fila SQS e a função lambda `get_transcription_function` lida com o erro (usando um bloco `try...except`) e grava os logs corretamente no CloudWatch. Embora as mensagens não processadas corretamente voltem normalmente para a fila SQS, não existe uma Fila de Mensagens Mortas (Dead Letter Queue) configuradas para casos de falhas sucessivas no processamento das mensagens.

### 8.3.1.3 API de análise de sentimento

**Visão Geral da Feature**

&emsp;A API de análise de sentimento foi desenvolvida como um componente central do sistema de monitoramento automatizado de qualidade de atendimento da Comgás. Esta feature implementa o **Requisito Funcional RF04**, permitindo que o sistema identifique automaticamente a percepção geral do cliente durante as chamadas telefônicas através de análise avançada de linguagem natural.

**Modelo de NLP Utilizado**

&emsp;A implementação integra o modelo **`nlptown/bert-base-multilingual-uncased-sentiment`** da Hugging Face Transformers, escolhido por suas características específicas:

- **Vantagens**: Suporte multilíngue robusto, alta precisão para análise de sentimento, treinamento específico para reviews e feedback de clientes
- **Limitações**: Pode ter dificuldades com sarcasmo sutil e contextos culturais muito específicos
- **Acurácia**: Demonstra alta precisão na detecção de emoções granulares e análise contextual
- **Tempo de Inferência**: Processamento médio de 0.001-0.045 segundos por análise
- **Suporte Multilíngue**: Otimizado para português brasileiro com fallback para outros idiomas

**Arquitetura Técnica e Integração**

**Tecnologias e Frameworks Utilizados:**

- **FastAPI**: Framework web moderno (versão >=0.115.0)
- **Hugging Face Transformers**: Biblioteca para modelos NLP (versão >=4.40.0)
- **PyTorch**: Backend para execução de modelos ML (versão >=2.2.0)
- **Pydantic**: Validação de dados e serialização (versão >=2.6.0)
- **Uvicorn**: Servidor ASGI de alta performance (versão >=0.18.3)

**Integração com Sistema:**

- **Frontend**: CORS configurado para `localhost:3000` (interface React)
- **Banco de Dados**: Resultados estruturados para persistência automática
- **Monitoramento**: Logs estruturados e health checks integrados

**Endpoints e Funcionalidades**

| Método | Endpoint                      | Função                                                                        |
| ------ | ----------------------------- | ----------------------------------------------------------------------------- |
| `GET`  | `/`                           | Página inicial da API                                                         |
| `GET`  | `/health`                     | Health check do serviço                                                       |
| `GET`  | `/docs`                       | Documentação Swagger interativa                                               |
| `POST` | `/sentiment/analyze`          | **Análise básica de sentimento** (positivo, negativo, neutro)                 |
| `POST` | `/sentiment/analyze-advanced` | **Análise avançada**: granularidade de emoções, contexto, insights, qualidade |

**Exemplos de Requisições e Respostas**

**1. Análise Básica de Sentimento:**

```json
// Requisição
POST /sentiment/analyze
{
  "text": "Muito obrigado pelo excelente atendimento!",
  "language": "pt"
}

// Resposta
{
  "text": "Muito obrigado pelo excelente atendimento!",
  "sentiment_score": 0.85,
  "sentiment_label": "positive",
  "confidence": 0.92,
  "processing_time": 0.002
}
```

**2. Análise Avançada com Speakers:**

```json
// Requisição
POST /sentiment/analyze-advanced
{
  "text": "Speaker A: Boa tarde! Como posso ajudar?\nSpeaker B: Muito obrigado pela explicação, ficou claro!",
  "analyze_speakers": true,
  "detect_emotions": true,
  "context_analysis": true
}

// Resposta (estrutura completa)
{
  "overall_sentiment_score": 0.8,
  "overall_sentiment_label": "positive",
  "conversation_flow": [
    {
      "order": 1,
      "speaker": "Speaker A",
      "phase": "abertura",
      "interaction_type": "saudação"
    }
  ],
  "emotional_timeline": [
    {
      "moment": 1,
      "speaker": "Speaker A",
      "dominant_emotion": "cordialidade",
      "intensity": 0.9
    }
  ],
  "detected_emotions": [
    {
      "emotion": "gratidão",
      "score": 0.85,
      "confidence": 0.9,
      "evidence": ["obrigado", "muito obrigado"]
    }
  ],
  "service_quality_indicators": {
    "cordialidade_score": 0.9,
    "resolução_efetiva": true,
    "satisfação_cliente": "positive"
  },
  "processing_time": 0.045
}
```

**Análise Detalhada de Capacidades**

**Funcionalidades Implementadas:**

- **Análise de sentimento básica**: Classificação positivo/negativo/neutro
- **Detecção de emoções granulares**: 7+ emoções (gratidão, frustração, cordialidade, profissionalismo, etc.)
- **Análise por speakers**: Identificação e análise separada de atendente vs cliente
- **Timeline emocional**: Rastreamento da progressão emocional durante a conversa
- **Insights automáticos**: Geração de insights sobre resolução e qualidade do atendimento
- **Indicadores de qualidade**: Scores de profissionalismo, cordialidade e satisfação
- **Análise contextual**: Identificação de fases da conversa e tipos de interação

**Exemplos de Testes Realizados**

**Casos de Sucesso:**

1. **Detecção de Gratidão**

   - _Input_: "Muito obrigado pela explicação, Mariana"
   - _Output_: `{"emotion": "gratidão", "score": 0.8, "confidence": 0.8}`
   - _Resultado_: Classificação correta

2. **Identificação de Frustração**

   - _Input_: "não faz sentido esse aumento"
   - _Output_: `{"emotion": "frustração", "score": 0.75, "evidence": ["não faz sentido"]}`
   - _Resultado_: Detecção precisa com evidências

3. **Análise Contextual de Progressão**
   - _Input_: Conversa completa cliente-atendente
   - _Output_: Timeline mostrando: Confusão inicial → Explicação técnica → Satisfação final
   - _Resultado_: Mapeamento correto da progressão emocional

**Casos de Limitações Identificadas:**

1. **Sentimento Geral vs Emoções Específicas**

   - _Input_: Conversa com múltiplas emoções positivas
   - _Output_: `{"overall_sentiment": "neutral"}` mas emoções específicas detectadas corretamente
   - _Limitação_: Algoritmo de agregação pode neutralizar sentimentos mistos

2. **Textos Muito Curtos**

   - _Input_: "Ok"
   - _Output_: Baixa confiança e classificação neutra
   - _Limitação_: Contexto insuficiente para análise robusta

3. **Sarcasmo Potencial**
   - _Cenário_: "Que atendimento maravilhoso... 3 horas esperando"
   - _Risco_: Possível classificação como positivo pela palavra "maravilhoso"
   - _Mitigação_: Análise contextual e evidências ajudam a identificar incongruências

**Instalação e Configuração**

**Arquivo requirements.txt:**

```text
fastapi>=0.115.0
uvicorn[standard]>=0.18.3
transformers>=4.40.0
torch>=2.2.0
pydantic>=2.6.0
python-dotenv>=1.0.0
```

**Execução local:**

```bash
# Navegar para o diretório backend
cd backend

# Ativar ambiente virtual (Windows)
.\venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Iniciar servidor de desenvolvimento
uvicorn app.main:app --reload

# Servidor disponível em: http://localhost:8000
# Documentação interativa: http://localhost:8000/docs
```

**Monitoramento e Performance**

**Health Check e Logs:**

```bash
GET /health
Response: {"status": "healthy", "message": "API funcionando corretamente"}
```

**Métricas de Performance:**

- **Tempo de processamento**: 0.001-0.045 segundos por análise
- **Throughput**: Suporta análises concorrentes via FastAPI async
- **Memória**: Modelo carregado uma vez, reutilizado para múltiplas requisições
- **Logs estruturados**: Tempo de processamento, erros e métricas de uso

**Documentação Técnica Automática**

&emsp;A API gera documentação interativa automaticamente através do **Swagger UI** integrado ao FastAPI:

- **URL de Documentação**: `http://localhost:8000/docs`
- **Funcionalidades da Documentação**:
  - Interface interativa para testes em tempo real
  - Schemas automáticos dos modelos de entrada e saída
  - Exemplos de requisições para cada endpoint
  - Validação de parâmetros em tempo real
  - Download da especificação OpenAPI

**Execução dos Testes**

&emsp;A API possui testes automatizados implementados com pytest. Para executar os testes:

```bash
# Navegar para o diretório backend
cd src/backend

# Executar todos os testes da API de sentimento (recomendado)
DISABLE_ML_MODELS=1 TEST_MODE=1 python3 -m pytest tests/test_sentiment.py -v
```

**Saída esperada:** 24 testes passando em ~3-5 segundos. Os testes cobrem todos os endpoints, validação de entrada, cenários de erro e performance.

**Integração com Banco de Dados**

&emsp;Os resultados da análise são estruturados para persistência automática no banco de dados, incluindo:

- Metadados da análise (timestamp, versão do modelo, tempo de processamento)
- Scores e labels de sentimento
- Emoções detectadas com evidências textuais
- Indicadores de qualidade do atendimento
- Timeline emocional para análise histórica

**Execução de Testes**

&emsp;Para garantir a qualidade e confiabilidade da API de análise de sentimento, foram implementados testes abrangentes que cobrem tanto funcionalidades básicas quanto cenários complexos. A execução dos testes pode ser realizada através dos seguintes comandos:

**Configuração do Ambiente de Teste:**
```bash
# Navegar para o diretório do projeto
cd backend

# Ativar ambiente virtual
.\venv\Scripts\activate  # Windows
# ou
source venv/bin/activate  # Linux/macOS

# Instalar dependências de teste
pip install -r requirements.txt
pip install pytest pytest-asyncio httpx
```

**Execução dos Testes:**
```bash
# Executar todos os testes da API de sentimento
python -m pytest tests/test_sentiment.py -v

# Executar testes com cobertura
python -m pytest tests/test_sentiment.py --cov=app --cov-report=term-missing

# Executar testes em modo verboso com relatório detalhado
DISABLE_ML_MODELS=1 TEST_MODE=1 python3 -m pytest tests/test_sentiment.py -v --tb=short

# Executar teste específico
python -m pytest tests/test_sentiment.py::test_analyze_sentiment_success -v
```

**Variáveis de Ambiente para Testes:**
- `DISABLE_ML_MODELS=1`: Desativa carregamento de modelos ML pesados durante testes
- `TEST_MODE=1`: Ativa modo de teste com dados mockados
- `--tb=short`: Exibe traceback resumido em caso de falhas

**Cobertura dos Testes:**
- Testes unitários para análise de sentimento básica
- Testes de integração com endpoints da API
- Validação de responses e códigos de status HTTP
- Testes de performance e tempo de resposta
- Validação de cenários de erro e tratamento de exceções
- Testes com diferentes tipos de entrada (texto positivo, negativo, neutro)

### 8.3.1.4 API de Classificação

&emsp;A API de Classificação de Chamadas foi desenvolvida como um componente do sistema de monitoramento automatizado de qualidade de atendimento da Comgás. Esta feature utiliza técnicas avançadas de Processamento de Linguagem Natural (PLN) para classificar automaticamente transcrições de chamadas telefônicas em categorias específicas, permitindo análise e direcionamento adequado das demandas dos clientes.

**Modelo de NLP Utilizado**

&emsp;A implementação integra o modelo joeddav/xlm-roberta-large-xnli da Hugging Face Transformers, escolhido por suas características específicas:

- **Vantagens**: Suporte multilíngue robusto, alta precisão para classificação zero-shot, otimizado para português brasileiro
- **Limitações**: Requer recursos computacionais moderados, pode ter dificuldades com textos muito curtos
- **Acurácia**: Demonstra alta precisão na classificação de categorias específicas de atendimento
- **Tempo de Inferência**: Processamento médio de 0.015-0.045 segundos por análise
- **Suporte Multilíngue**: Otimizado para português brasileiro com fallback para sistema baseado em palavras-chave

**Arquitetura Técnica e Integração**

**Tecnologias e Frameworks Utilizados:**

- **FastAPI**: Framework web moderno (versão >=0.115.0)
- **Hugging Face Transformers**: Biblioteca para modelos NLP (versão >=4.40.0)
- **PyTorch**: Backend para execução de modelos ML (versão >=2.2.0)
- **Pydantic**: Validação de dados e serialização (versão >=2.6.0)
- **Uvicorn**: Servidor ASGI de alta performance (versão >=0.18.3)

**Endpoints e Funcionalidades**

| Método | Endpoint                          | Função                                               |
| ------ | --------------------------------- | ---------------------------------------------------- |
| POST   | `/call-classifier/classify`       | Classificação de uma única transcrição               |
| POST   | `/call-classifier/batch-classify` | Classificação de múltiplas transcrições (máximo 100) |
| GET    | `/call-classifier/categories`     | Lista de categorias suportadas                       |
| GET    | `/call-classifier/health`         | Health check do serviço de classificação             |

**Categorias Suportadas**

&emsp;A API suporta as seguintes categorias de classificação:

1. **reclamacao_preco_conta_gas**: Reclamações sobre valores ou aumentos na conta de gás
2. **ligacao_gas_unidade**: Solicitações de ligação ou instalação de gás em estabelecimentos
3. **emergencia**: Situações de emergência que requerem atendimento urgente
4. **vazamento_gas**: Relatos de vazamentos de gás
5. **pagamento_conta**: Dúvidas ou solicitações relacionadas ao pagamento de contas
6. **desconhecido**: Chamadas que não se encaixam nas categorias específicas

**Exemplos de Requisições e Respostas**

**1. Classificação Básica:**

```json
// Requisição
POST /call-classifier/classify
{
  "transcript": "Boa tarde, minha conta de gás disparou este mês, não faz sentido esse aumento",
  "language": "pt"
}

// Resposta
{
  "transcript": "Boa tarde, minha conta de gás disparou este mês, não faz sentido esse aumento",
  "category": "reclamacao_preco_conta_gas",
  "confidence": 0.85,
  "processing_time": 0.032,
  "evidence": ["disparou", "não faz sentido", "aumento", "conta"],
  "detailed_scores": {
    "reclamacao_preco_conta_gas": {
      "score": 8.5,
      "evidence": ["disparou", "não faz sentido", "aumento", "conta"]
    },
    "ligacao_gas_unidade": {
      "score": 0.0,
      "evidence": []
    },
    "emergencia": {
      "score": 0.0,
      "evidence": []
    },
    "vazamento_gas": {
      "score": 0.0,
      "evidence": []
    },
    "pagamento_conta": {
      "score": 1.0,
      "evidence": ["conta"]
    },
    "desconhecido": {
      "score": 0.0,
      "evidence": []
    }
  }
}
```

**2. Classificação em Lote:**

```json
// Requisição
POST /call-classifier/batch-classify
{
  "transcripts": [
    "Quero pagar minha conta de gás",
    "Está vazando gás na minha casa",
    "Preciso ligar o gás na minha empresa"
  ],
  "language": "pt"
}

// Resposta
{
  "results": [
    {
      "category": "pagamento_conta",
      "confidence": 0.90,
      "evidence": ["quero pagar", "conta"],
      "processing_time": 0.025
    },
    {
      "category": "vazamento_gas",
      "confidence": 0.95,
      "evidence": ["vazando", "gás"],
      "processing_time": 0.022
    },
    {
      "category": "ligacao_gas_unidade",
      "confidence": 0.88,
      "evidence": ["ligar", "gás", "empresa"],
      "processing_time": 0.028
    }
  ],
  "total_transcripts": 3,
  "total_processing_time": 0.075,
  "average_processing_time": 0.025
}
```

**3. Consulta de Categorias Suportadas:**

```json
// Requisição
GET /call-classifier/categories

// Resposta
{
  "categories": [
    "reclamacao_preco_conta_gas",
    "ligacao_gas_unidade",
    "emergencia",
    "vazamento_gas",
    "pagamento_conta",
    "desconhecido"
  ],
  "description": "Categorias para classificação de chamadas de atendimento",
  "model_version": "1.0"
}
```

**Funcionalidades Implementadas:**

- **Classificação zero-shot**: Utiliza modelo pré-treinado para classificação sem necessidade de treinamento adicional
- **Sistema de evidências**: Identifica palavras-chave que justificam a classificação
- **Scores detalhados**: Fornece pontuações para todas as categorias analisadas
- **Processamento em lote**: Suporte para múltiplas transcrições simultaneamente
- **Sistema de fallback**: Classificação baseada em palavras-chave quando o modelo não está disponível
- **Normalização de texto**: Pré-processamento automático para melhor análise
- **Ponderação de palavras-chave**: Diferentes pesos para termos mais relevantes

**Instalação e Configuração**

**Arquivo requirements.txt:**

```
fastapi>=0.115.0
uvicorn[standard]>=0.18.3
transformers>=4.40.0
torch>=2.2.0
pydantic>=2.6.0
python-dotenv>=1.0.0
```

**Execução local:**

```bash
# Navegar para o diretório backend
cd backend

# Ativar ambiente virtual (Windows)
.\venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Iniciar servidor de desenvolvimento
uvicorn app.main:app --reload

# Servidor disponível em: http://localhost:8000
# Documentação interativa: http://localhost:8000/docs
```

**Documentação Técnica Automática**

&emsp;A API gera documentação interativa automaticamente através do Swagger UI integrado ao FastAPI:

**URL de Documentação:** http://localhost:8000/docs

**Funcionalidades da Documentação:**

- Interface interativa para testes em tempo real
- Schemas automáticos dos modelos de entrada e saída
- Exemplos de requisições para cada endpoint
- Validação de parâmetros em tempo real
- Teste direto dos endpoints de classificação

## 8.3.2 Sprint 4

### Integração da Tela de Atendimentos com Função Lambda e API AWS

A tela de atendimentos do sistema foi integrada a uma arquitetura serverless baseada em AWS Lambda, responsável por processar dados de chamadas, realizar análises de qualidade e disponibilizar resultados via API REST.

**Fluxo de Integração:**
- O front-end (tela de atendimentos) realiza requisições HTTP para a API exposta via API Gateway, que aciona funções Lambda específicas.
- As funções Lambda recebem os dados da chamada (ID, metadados, ou arquivo de áudio), processam a transcrição, categorização, análise de sentimento e cálculo de score.
- Resultados das análises são persistidos em um banco de dados relacional (Amazon RDS) e disponibilizados para consulta pelo dashboard.
- O processamento é assíncrono e tolerante a falhas, utilizando SQS para orquestração e desacoplamento entre etapas (upload, transcrição, análise).
- Logs e métricas de execução são registrados no Amazon CloudWatch para monitoramento e auditoria.

**Principais Componentes:**
- **API Gateway:** Expõe endpoints REST para o front-end consumir.
- **AWS Lambda:** Funções serverless que processam dados, integram com serviços de NLP, e retornam resultados.
- **Amazon S3:** Armazena arquivos de áudio e transcrições.
- **Amazon SQS:** Gerencia filas de processamento para garantir escalabilidade e resiliência.
- **Amazon RDS:** Persiste resultados das análises para consulta e geração de relatórios.

**Benefícios da Arquitetura:**
- Escalabilidade automática conforme o volume de atendimentos.
- Redução de custos operacionais por uso de computação sob demanda.
- Processamento rápido e seguro, com segregação de responsabilidades.
- Facilidade de manutenção e evolução dos serviços.

**Exemplo de Fluxo:**
1. Usuário acessa a tela de atendimentos.
2. Front-end envia requisição para o endpoint da API.
3. API Gateway aciona a função Lambda correspondente.
4. Lambda processa os dados, consulta modelos de NLP, calcula score e salva resultados.
5. Tela de atendimentos exibe os resultados em tempo real ou após processamento assíncrono.

Essa integração garante que o sistema seja capaz de processar grandes volumes de dados de atendimento de forma eficiente, segura e escalável, atendendo aos requisitos de negócio e técnicos do projeto.

<div align="center">
<sub>Figura 8.3.2.1 - Lambda desenvolvido tela de atendimento </sub> <br>
<img src="img/aws/lambdaatendimento.png"  alt="Lambda tela de atendimento" />
</div>

<div align="center">
<sub>Figura 8.3.2.2 - Tela de atendimento </sub> <br>
<img src="img/funcional/tela-atendimentos.png"  alt="Tela de tendimento" />
</div>

### Desenvolvimento do Webscraping da Tela de Notícias

Para alimentar a tela de notícias do sistema, foi desenvolvido um módulo de webscraping capaz de coletar automaticamente informações relevantes de fontes externas confiáveis. O objetivo é manter os usuários informados sobre novidades, atualizações e notícias do setor de atendimento.

**Principais etapas do desenvolvimento:**
- Definição das fontes de notícias (sites, blogs, portais especializados).
- Implementação do scraper utilizando bibliotecas como Axios e Cheerio para requisições HTTP e extração de dados HTML.
- Criação de rotinas de atualização periódica, garantindo que as notícias exibidas estejam sempre atualizadas.
- Tratamento e filtragem dos dados coletados para evitar duplicidades e garantir relevância.
- Integração do backend com o frontend, permitindo que as notícias sejam exibidas de forma dinâmica na interface do usuário.
- Testes automatizados para validar a correta coleta, formatação e exibição das notícias.

**Resultados:**
- Usuários têm acesso a um feed de notícias atualizado diretamente na plataforma.
- O sistema reduz o esforço manual de atualização de conteúdo, tornando a experiência mais informativa e eficiente.

<div align="center">
<sub>Figura 8.3.2.2 - Tela de notícias funcional</sub> <br>
<img src="img/funcional/tela-noticias.png"  alt="Tela de notícias funcional" />
</div>

## Integração da Tela de Upload com AWS S3 e API Gateway

A tela de **Upload de Áudios** foi desenvolvida para permitir que usuários enviem arquivos de áudio para o sistema, que posteriormente serão analisados por funções Lambda. Essa funcionalidade integra o front-end com serviços **AWS** em uma arquitetura **serverless**, garantindo escalabilidade, segurança e eficiência no processamento.


### Fluxo de Integração

1. O **front-end** (tela de upload) envia os arquivos de áudio via requisição HTTP `POST` para um endpoint exposto pelo **API Gateway**.
2. A API Gateway direciona a requisição para uma **função Lambda**, que realiza a validação e o envio do arquivo para o bucket no **Amazon S3**.
3. Após o upload, metadados do arquivo (nome, data de upload, usuário, etc.) são salvos no banco **Amazon RDS**.
4. O processamento do áudio, como **transcrição**, **análise de sentimento** e **classificação**, ocorre de forma assíncrona.  
   - Para isso, o sistema utiliza **Amazon SQS** para orquestrar as etapas.
5. A tela de upload consome um endpoint `GET` que retorna a **lista de arquivos enviados**, incluindo status de análise e transcrição.
6. Logs de execução e métricas são registrados no **Amazon CloudWatch** para monitoramento e auditoria.


### Principais Componentes

- **API Gateway**  
  Exposição de endpoints REST para upload e listagem de arquivos.

- **AWS Lambda**  
  Funções serverless que realizam o upload para o S3 e iniciam o processamento.

- **Amazon S3**  
  Armazenamento dos arquivos de áudio de forma segura e escalável.

- **Amazon SQS**  
  Gerenciamento das filas para processamento assíncrono e desacoplamento entre etapas.

- **Amazon RDS**  
  Persistência dos metadados dos arquivos e dos resultados das análises.

- **Amazon CloudWatch**  
  Monitoramento de logs, erros e métricas do sistema.

---

### Benefícios da Arquitetura

- **Escalabilidade automática**, ajustando-se conforme o volume de uploads.  
- **Redução de custos operacionais**, pagando apenas pelo uso.  
- **Alta disponibilidade** e **segurança** no armazenamento dos arquivos.  
- Fluxo **assíncrono**, evitando travamentos no front-end durante o processamento.  
- **Monitoramento centralizado**, facilitando manutenção e evolução do sistema.

---

### Exemplo de Fluxo

1. Usuário acessa a tela de upload.  
2. Seleciona um ou mais arquivos de áudio e clica em **Enviar**.  
3. O front-end envia o arquivo para a API via **POST** no endpoint `/upload-audio`.  
4. Lambda armazena o áudio no **S3** e salva os metadados no **RDS**.  
5. Uma mensagem é enviada para o **SQS**, iniciando o processo de análise.  
6. Na tela, o usuário pode visualizar uma **tabela dinâmica** com:
   - Nome do arquivo  
   - Data de upload  
   - Status da transcrição  
   - Status da análise  
   - Data da última modificação  
7. Quando o processamento termina, o status é atualizado automaticamente.

---

### Resultados Obtidos

- Upload funcional e integrado com a infraestrutura AWS.  
- Visualização em tempo real dos arquivos enviados através da tabela dinâmica.  
- Fluxo de processamento assíncrono, permitindo múltiplos uploads simultâneos.  
- Experiência do usuário otimizada com feedback visual e status atualizado.

### Figura 8.3.3.1 – Fluxo do Lambda Tela de Upload
<div align="center">
<sub>Figura 8.3.2.3 - Lambda Upload</sub> <br>
<img src="img/aws/lambda_upload_audio.png"  alt="Lambda upload audio" />
</div>

### Figura 8.3.3.2 – Tela de Upload
<div align="center">
<sub>Figura 8.3.2.3 - Tela Upload</sub> <br>
<img src="img/frontend/upload.jpeg"  alt="Lambda upload audio" />
</div>

### Desenvolvimento do Sistema de Autenticação

O sistema de autenticação foi desenvolvido com integração ao AWS Cognito, garantindo segurança, controle de acesso e experiência fluida para os usuários do dashboard e das APIs do projeto. A solução contempla autenticação baseada em tokens JWT, gerenciamento centralizado de usuários, autenticação federada e proteção de rotas tanto no front-end quanto no back-end.

**Principais Características:**
- Cadastro e login de usuários com validação de e-mail via AWS Cognito.
- Armazenamento seguro de credenciais e dados sensíveis.
- Geração de tokens JWT para sessões autenticadas, com expiração e renovação automática.
- Proteção de rotas e endpoints sensíveis, exigindo autenticação para acesso a dados de atendimentos, uploads e relatórios.
- Integração com AWS Cognito para gerenciamento centralizado de usuários, autenticação federada (Google, Microsoft, etc.) e políticas de senha.
- Recuperação de senha e redefinição via e-mail automatizado.
- Logs de autenticação e tentativas de acesso registrados no Amazon CloudWatch.

**Fluxo de Autenticação:**
1. Usuário acessa a tela de login e insere suas credenciais.
2. Front-end envia requisição para o endpoint de autenticação do back-end, que utiliza AWS Cognito para validação.
3. Back-end valida as credenciais via AWS Cognito e retorna um token JWT em caso de sucesso.
4. O token é armazenado localmente (localStorage ou cookies seguros) e utilizado em todas as requisições subsequentes.
5. Rotas protegidas verificam a validade do token antes de permitir acesso.
6. Em caso de expiração, o sistema solicita novo login ou utiliza refresh token para renovar a sessão.

**Benefícios:**
- Segurança robusta e escalável, alinhada às melhores práticas de autenticação moderna.
- Facilidade de integração com outros serviços AWS e provedores externos.
- Experiência de usuário fluida, com feedbacks claros em casos de erro ou expiração de sessão.
- Redução de riscos de acesso não autorizado e exposição de dados sensíveis.

Essa abordagem garante que apenas usuários autenticados possam acessar funcionalidades críticas do sistema, protegendo informações estratégicas e mantendo conformidade com requisitos de segurança e privacidade.

<div align="center">
<sub>Figura 8.3.2.3 - AWS Cognito</sub> <br>
<img src="img/aws/cognito.png"  alt="AWS Cognito" />
</div>

## 8.3.3 Sprint 5

### Resumo

&emsp;Nesta sprint não foram adicionadas ou removidas funcionalidades. O trabalho concentrou-se em três frentes principais: eliminar atritos na comunicação entre serviços e bancos de dados, integrar backend e frontend, e realizar o deploy completo da solução na AWS.

### Contexto e Implementação

&emsp;O grupo havia concluído o desenvolvimento das APIs de Qualidade e de Análise de Sentimento nas sprints anteriores, tornando necessário priorizar a estabilização desses serviços e seu deployment na infraestrutura AWS para viabilizar o funcionamento integral da pipeline de dados. Para isso, foram criadas imagens Docker dos serviços de Qualidade e Análise de Sentimento, que foram publicadas no Amazon ECR para centralizar o gerenciamento de containers. Em seguida, funções Lambda foram configuradas para orquestrar a comunicação entre os serviços, garantindo escalabilidade da solução. As integrações necessárias entre os componentes da pipeline foram desenvolvidas e configuradas, assegurando o fluxo correto das informações desde a ingestão até o processamento final. Ajustes pontuais foram implementados para eliminar gargalos e garantir eficiência na troca de dados entre os serviços.

&emsp;Paralelamente, a plataforma frontend necessitava de melhorias em usabilidade e acessibilidade. Foram implementados recursos de navegação completa por teclado, permitindo que usuários com mobilidade reduzida ou preferências de navegação alternativas utilizem a plataforma de forma eficaz. Além disso, ajustes semânticos e de estrutura HTML foram aplicados para garantir compatibilidade com leitores de tela, beneficiando usuários com deficiência visual e alinhando a solução às boas práticas de desenvolvimento inclusivo.

### Resultados

&emsp;Ao final desta sprint, a solução encontra-se completamente deployada na AWS com a pipeline de dados funcionando de ponta a ponta, e a plataforma frontend apresenta melhorias significativas em acessibilidade e usabilidade.

## 8.4 Testes Unitários e de Integração

## Testes Unitários de Backend

Os testes de backend foram implementados utilizando **Pytest** como framework principal, focando em garantir a **robustez**, **previsibilidade** e **integridade** dos dados e da lógica de negócio da API.



### Ferramentas e Bibliotecas

- **Pytest**: Framework de testes escolhido por sua simplicidade, poder e ecossistema de plugins. Ideal para a descoberta e execução automatizada de testes.  
- **Pydantic**: Utilizado para testar os próprios schemas, garantindo que o contrato de dados da API seja rigorosamente seguido.  
- **unittest.mock**: Biblioteca padrão do Python para criar *mocks* (simulações), essencial para isolar serviços de dependências externas (como modelos de ML) e garantir testes unitários puros.



### Estratégias Adotadas

A estratégia de testes foi dividida em **três camadas principais** para garantir uma cobertura completa e focada:

#### **1. Testes de Schema (Validação de Contrato)**
- Garantem a **integridade dos dados**.
- Criados para todos os **schemas Pydantic**, cobrindo:
  - Cenários de sucesso com dados válidos.
  - Cenários de falha (*ValidationError*) com dados inválidos, como:
    - Strings vazias.
    - Tipos incorretos.
    - Campos obrigatórios ausentes.

#### **2. Testes de Serviço (Lógica de Negócio)**
- Cada serviço foi testado **isoladamente**.
- Exemplo de serviços: `SentimentAnalysisService`, `QualityEvaluators`, etc.
- Utilização de **mocks** para:
  - Carregamento de modelos de Machine Learning.
  - Outras dependências externas.
- Objetivo: focar exclusivamente na **validação da lógica de negócio**.

#### **3. Testes de Rota (Estrutura da API)**
- Validação estrutural dos **routers do FastAPI**, garantindo que:
  - Todas as rotas esperadas (`/classify`, `/health`, etc.) estão corretamente definidas.
  - Endpoints estão **importados** e **registrados** na aplicação.
- Previne **remoção acidental de endpoints**.



### Exemplos de Módulos e Componentes Testados

- **Schemas de Requisição**:
  - `SentimentAnalysisRequest`
  - `AdvancedSentimentRequest`
  - `CallClassificationRequest`

- **Schemas de Resposta**:
  - `SentimentAnalysisResponse`
    - Incluindo sub-modelos como `SpeakerAnalysis` e `EmotionScore`
  - `CallClassificationResponse`

- **Serviços**:
  - `SentimentAnalysisService`
  - `QualityEvaluators`
  - `CallClassificationService`

- **Routers**:
  - `call_classifier_router`
  - `sentiment_router`
  - `quality_router`


### Execução dos Testes

Os testes podem ser executados com um único comando na **pasta raiz do código (`src`)**:

```bash
python -m pytest -v
```

A configuração é gerenciada pelo arquivo **pytest.ini**, que garante que o Python encontre todos os módulos do projeto corretamente.
A descoberta de testes é automática, executando todos os arquivos e funções que seguem o padrão `test_*`.

### Resultados e Evidências

- Todos os schemas da aplicação possuem cobertura de testes unitários.
- Os principais serviços e a estrutura de todas as rotas foram testados, validando a lógica de negócio e a arquitetura da API.
- O processo de teste foi fundamental para identificar e corrigir falhas críticas de configuração (ImportError), de contrato de dados (ValidationError) e de lógica (AttributeError, AssertionError), garantindo a estabilidade da aplicação antes de qualquer implantação.

### Cobertura de Testes de Backend

A cobertura de testes do backend foi medida utilizando a ferramenta **pytest-cov**, que gera relatórios detalhados sobre a execução dos testes e identifica quais linhas de código foram cobertas durante a execução.

#### Comando para Gerar Relatório de Cobertura

Para executar os testes com relatório de cobertura, utilize o seguinte comando na pasta raiz do projeto (`src`):

```bash
python3 -m pytest backend/tests --cov=backend/app --cov-report=term --cov-report=html:backend/htmlcov -v
```

Esse comando gera:
- **Relatório no terminal** (`--cov-report=term`): Exibe a cobertura por arquivo diretamente no console.
- **Relatório HTML** (`--cov-report=html`): Cria um relatório navegável em `backend/htmlcov/index.html` com detalhes linha por linha.

#### Métricas de Cobertura Geral

A execução resultou em **112 testes aprovados** de 115 totais, com uma cobertura geral de **79%** do código do backend após remoção de código legado.

<div align="center">

| **Métrica**            | **Valor** |
|------------------------|-----------|
| Total de Testes        | 115       |
| **Testes Aprovados**   | **112 (97%)** |
| Testes Ignorados       | 3*        |
| **Cobertura Geral**    | **79%**   |
| Total de Statements    | 1106      |
| Statements não cobertos| 228       |

<sub>Quadro 8.4.1 - Métricas Gerais de Cobertura de Testes Backend</sub>

*Os 3 testes ignorados testam métodos auxiliares (`calculate_average`, `filter_min_score`) que não foram implementados por não serem necessários para o escopo atual do projeto. Todos os testes de funcionalidades implementadas estão passando (97%).

</div>

#### Cobertura por Módulo

A cobertura foi analisada por camada da arquitetura, identificando os módulos mais críticos e suas respectivas coberturas:

<div align="center">

| **Módulo**                                     | **Statements** | **Miss** | **Cobertura** |
|------------------------------------------------|----------------|----------|---------------|
| **Schemas (Validação de Contratos)**          |                |          |               |
| `app/schemas/__init__.py`                      | 3              | 0        | **100%**      |
| `app/schemas/call_classification_schemas.py`   | 17             | 0        | **100%**      |
| `app/schemas/sentiment_schemas.py`             | 57             | 1        | **98%**       |
| **Services (Lógica de Negócio)**               |                |          |               |
| `app/services/__init__.py`                     | 4              | 0        | **100%**      |
| `app/services/quality_evaluators.py`           | 243            | 20       | **92%**       |
| `app/services/advanced_sentiment_service.py`   | 192            | 25       | **87%**       |
| `app/services/call_classification_service.py`  | 95             | 17       | **82%**       |
| `app/services/quality_analyzer.py`             | 127            | 23       | **82%**       |
| `app/services/sentiment_service.py`            | 113            | 54       | **52%**       |
| **Routers (API Endpoints)**                    |                |          |               |
| `app/routers/__init__.py`                      | 3              | 0        | **100%**      |
| `app/routers/call_classifier.py`               | 48             | 15       | **69%**       |
| `app/routers/sentiment.py`                     | 76             | 27       | **64%**       |
| `app/routers/quality.py`                       | 108            | 44       | **59%**       |
| **Aplicação Principal**                        |                |          |               |
| `app/__init__.py`                              | 3              | 0        | **100%**      |
| `app/main.py`                                  | 17             | 2        | **88%**       |

<sub>Quadro 8.4.2 - Cobertura de Testes por Módulo (Backend)</sub>

</div>

#### Análise por Camada

- **Schemas:** Cobertura média de **99%** (todos os schemas em uso com 98-100%)
- **Services:** Cobertura média de **85%** (quality_evaluators 92%, advanced_sentiment 87%)
- **Routers:** Cobertura média de **64%** (call_classifier 69%, sentiment 64%, quality 59%)

**Melhorias Implementadas:**
- Removido código legado não utilizado (`call_schemas_new.py` e `calls_simple.py`)
- Adicionados 7 novos testes para routers quality e sentiment
- Corrigida configuração duplicada em pytest.ini
- Cobertura aumentada de 72% para 79% (+7 pontos percentuais)

#### Relatório HTML Detalhado

O relatório completo está disponível em: `src/backend/htmlcov/index.html`


### Testes Unitários de Frontend

Os testes de frontend foram implementados utilizando as bibliotecas **Vitest** e **React Testing Library**, focando em garantir a qualidade das interfaces e a correta integração dos componentes do sistema.

#### Estratégias Adotadas

- **Testes Unitários:** Cada componente React foi testado isoladamente para validar seu comportamento, renderização, props e interações. Exemplos incluem testes de botões, inputs, cards, modais e componentes de navegação.
- **Testes de Integração:** Foram realizados testes que envolvem múltiplos componentes e contextos, simulando fluxos reais do usuário, como login, navegação entre páginas, logout, filtros, busca e upload de arquivos.
- **Mocks e Simulações:** Para garantir independência dos testes, foram mockados serviços externos (ex: AWS Amplify Auth), contextos de autenticação, navegação (React Router) e chamadas à API.
- **Cobertura de Casos Críticos:** Os testes cobrem cenários como autenticação, exibição de métricas no dashboard, paginação, filtros, feedback visual, acessibilidade e tratamento de erros.

#### Exemplos de Componentes Testados

- **Sidebar, Header, Dashboard, Atendimentos, Upload, NewsFeed, Pagination, SearchInput, DataTable, CategoryItem, NewsCard, FileDropArea, UploadHeader, UploadSummaryCard, UploadActions, ErrorMessage.**

#### Execução dos Testes

- Os testes podem ser executados via comando `pnpm test` ou `npm test` na pasta do frontend.
- Todos os testes são executados automaticamente em cada alteração, garantindo feedback rápido e contínuo.
- Avisos e erros de configuração de serviços externos são suprimidos para focar apenas em falhas reais dos componentes.

#### Resultados

- Todos os componentes principais possuem cobertura de testes unitários e de integração.
- O sistema apresenta alta confiabilidade visual e funcional, com validação automática dos principais fluxos do usuário.

<div align="center">
<sub>Figura 8.4.1 - Testes frontend</sub>
<img src="../documentos/img/testes-unitarios/testes.png" alt='Testes frontend' width="100%">
<sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>


=======
### Cobertura de Testes de Frontend

A cobertura de testes do frontend foi medida utilizando **Vitest** com **@vitest/coverage-v8**, gerando relatórios detalhados de execução e cobertura de código.

#### Comando para Gerar Relatório de Cobertura

```bash
cd src/frontend
npm run coverage    # Gera relatório de cobertura completo
npm test            # Executa testes em modo watch
```

#### Métricas de Cobertura Geral

<div align="center">

| **Métrica**                 | **Valor**       |
|-----------------------------|-----------------|
| Total de Arquivos de Teste  | 21              |
| Total de Testes             | 290             |
| **Testes Aprovados**        | **290 (100%)**  |
| **Cobertura Geral**         | **48.4%**       |
| Cobertura de Statements     | 48.4%           |
| Cobertura de Branches       | 70.6%           |
| Cobertura de Functions      | 60.8%           |

<sub>Quadro 8.4.3 - Métricas Gerais de Testes e Cobertura Frontend</sub>

</div>

#### Cobertura por Categoria de Componente

<div align="center">

| **Categoria**                  | **Cobertura** | **Observação**                                      |
|--------------------------------|---------------|-----------------------------------------------------|
| **Componentes Comuns**         | **86%**       | NewsCard, DataTable, Pagination, Sidebar (alta)     |
| **Componentes de Upload**      | **100%**      | FileDropArea, UploadHeader, Actions (completa)      |
| **Componentes Dashboard**      | **100%**      | Cards e visualizações (completa)                    |
| **Páginas Principais**         | **69%**       | Dashboard (91%), Atendimentos (81%), Upload (65%)   |
| **Autenticação**               | **27%**       | Login (91%), outras rotas não testadas              |
| **Arquivos de Entrada**        | **0%**        | App.jsx, main.jsx (não incluídos nos testes)        |

<sub>Quadro 8.4.4 - Cobertura por Categoria de Componente</sub>

</div>

#### Relatório HTML Detalhado

O relatório completo está disponível em: `src/frontend/coverage/index.html`


# 9. Planejamento e Execução de Testes

Esta seção apresenta o planejamento, execução e resultados dos testes. Os casos de teste devem ser documentados e visualizados dividindo claramente: Pré-condição, Procedimento, Resultado esperado e Pós-condição.

## 9.1 Testes Funcionais

&emsp;Os testes funcionais têm como objetivo validar se o sistema atende aos **Requisitos Funcionais (RFs)** definidos para o projeto.  
Eles garantem que cada funcionalidade implementada esteja operando conforme o esperado, oferecendo confiabilidade aos processos de processamento de chamadas, classificação, avaliação de qualidade, análise de sentimento, cálculo de score, armazenamento de resultados, visualização em dashboards e validação de acurácia.

## 9.1.1 Planejamento

&emsp;Para a elaboração do planejamento dos testes, foram considerados os cenários descritos nos RFs, com definição clara de pré-condições, procedimentos, resultados esperados e pós-condições.  
Esse planejamento permite identificar falhas de forma antecipada, além de fornecer insumos para melhorias contínuas no sistema.

### Casos de Teste - Funcional

| RF                                                                    | Pré-condição                                               | Procedimento                                                                                                                    | Resultado esperado                                                                                                               | Pós-condição                                                                     |
| --------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **RF01 - Receber transcrições de chamadas (Speech-to-Text)**          | Arquivo de transcrição gerado pelo pipeline de áudio.      | 1. Submeter a transcrição ao módulo de processamento.<br>2. Validar se o arquivo foi aceito pelo sistema.                       | A transcrição é carregada no sistema e vinculada à ligação correspondente.                                                       | Texto disponível para as próximas etapas de análise.                             |
| **RF02 - Classificar cada ligação em categoria principal**            | Transcrição da ligação disponível no sistema.              | 1. Executar o módulo de classificação por PLN.<br>2. Validar a categoria retornada.                                             | Retorna categoria com nível de confiança, como "emergência", "religação" ou "contas".                                            | Categoria registrada para uso no score e no dashboard.                           |
| **RF03 - Avaliar qualidade do atendimento via checklist**             | Checklist configurado e ativo no sistema.                  | 1. Rodar avaliação automática na transcrição.<br>2. Conferir se todos os itens do checklist foram avaliados.                    | Cada item do checklist recebe status (Atendeu / Não Atendeu / N/A) e evidência textual.                                          | Avaliação salva com referência à versão do checklist.                            |
| **RF04 - Aplicar análise de sentimento**                              | Transcrição e metadados de áudio disponíveis.              | 1. Executar análise de sentimento e linguagem.<br>2. Validar classificação e termos destacados.                                 | Resultado classificado como **positivo**, **neutro** ou **negativo**, com justificativa textual e marcação de termos impróprios. | Dados salvos para visualização no dashboard.                                     |
| **RF05 - Calcular score de qualidade (0–5)**                          | Avaliação do checklist e análise de sentimento concluídas. | 1. Calcular o score de acordo com os pesos definidos.<br>2. Conferir se o cálculo está correto.                                 | Score calculado e registrado com referência à versão das regras utilizadas.                                                      | Score disponível para métricas consolidadas e relatórios.                        |
| **RF06 - Armazenar resultados de análise**                            | Todas as análises da ligação concluídas.                   | 1. Registrar dados no banco com chave única da chamada.<br>2. Validar se não houve perdas ou duplicidades.                      | Dados persistidos corretamente, sem perdas ou duplicidades.                                                                      | Resultados disponíveis para consultas futuras, relatórios e comparações.         |
| **RF07 - Disponibilizar dashboard com indicadores**                   | Dados salvos no banco de dados.                            | 1. Acessar o dashboard.<br>2. Aplicar filtros como período, categoria e atendente.<br>3. Validar atualização das visualizações. | Indicadores e gráficos atualizados de acordo com os filtros aplicados.                                                           | Visualizações exportáveis para relatórios externos.                              |
| **RF08 - Validar acurácia comparando análises automáticas e humanas** | Base de avaliações humanas disponível no sistema.          | 1. Executar a rotina de comparação entre análises.<br>2. Validar a acurácia apresentada.                                        | Exibir acurácia global e por critério, listando divergências entre análises humanas e automáticas.                               | Relatório de validação armazenado para acompanhamento da performance do sistema. |

---

### Cenários de Teste Funcionais

| RF       | Tipo de Cenário | Cenário                                             | Passos                                                                                                                                             | Resultado Esperado                                                                                                    |
| -------- | --------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **RF01** | Positivo        | Carregamento bem-sucedido de transcrição            | 1. Gerar uma transcrição via pipeline de áudio.<br>2. Submeter a transcrição ao sistema.<br>3. Validar se foi associada à ligação correta.         | A transcrição é carregada e vinculada à ligação correspondente, ficando disponível para as etapas seguintes.          |
| **RF01** | Negativo        | Falha ao carregar transcrição corrompida            | 1. Gerar transcrição com dados incompletos ou corrompidos.<br>2. Submeter ao sistema.<br>3. Observar resposta.                                     | Sistema rejeita a transcrição e exibe mensagem de erro clara, sem afetar as transcrições já salvas.                   |
| **RF02** | Positivo        | Classificação correta da ligação                    | 1. Acessar ligação com transcrição disponível.<br>2. Executar o módulo de classificação.<br>3. Validar categoria retornada.                        | A ligação é classificada corretamente como “emergência”, “religação” ou “contas”, com nível de confiança apresentado. |
| **RF02** | Negativo        | Classificação falha por transcrição ausente         | 1. Tentar rodar classificação sem transcrição disponível.<br>2. Observar comportamento.                                                            | Sistema exibe erro informando a ausência de dados e impede a execução do processo.                                    |
| **RF03** | Positivo        | Avaliação de checklist concluída com sucesso        | 1. Selecionar transcrição e checklist ativo.<br>2. Rodar a avaliação automática.<br>3. Conferir resultado.                                         | Cada item do checklist recebe status (Atendeu / Não / N/A) com evidência textual salva no sistema.                    |
| **RF03** | Negativo        | Checklist não configurado                           | 1. Rodar avaliação automática sem checklist ativo.<br>2. Observar resultado.                                                                       | Sistema informa que não existe checklist configurado e não executa a análise.                                         |
| **RF04** | Positivo        | Análise de sentimento executada corretamente        | 1. Acessar transcrição e metadados de áudio.<br>2. Rodar a análise de sentimento.<br>3. Validar resultado.                                         | Retorno classificado como positivo, neutro ou negativo, com termos críticos destacados.                               |
| **RF04** | Negativo        | Falha na análise de sentimento por metadado ausente | 1. Remover metadados de áudio.<br>2. Rodar análise de sentimento.<br>3. Observar retorno.                                                          | Sistema informa a falta de informações necessárias e não gera resultado parcial incorreto.                            |
| **RF05** | Positivo        | Cálculo do score realizado corretamente             | 1. Garantir que a avaliação do checklist e análise de sentimento estejam concluídas.<br>2. Executar o cálculo do score.<br>3. Validar valor final. | Score calculado corretamente (0–5) e salvo com referência às regras utilizadas.                                       |
| **RF05** | Negativo        | Score não calculado por etapas incompletas          | 1. Tentar calcular score sem checklist e análise de sentimento concluídos.<br>2. Observar resultado.                                               | Sistema bloqueia cálculo e informa quais etapas precisam ser concluídas primeiro.                                     |
| **RF06** | Positivo        | Armazenamento de resultados bem-sucedido            | 1. Finalizar todas as análises da ligação.<br>2. Salvar dados no banco.<br>3. Validar integridade dos dados.                                       | Resultados salvos corretamente, sem perdas ou duplicidades, prontos para consulta futura.                             |
| **RF06** | Negativo        | Erro ao salvar dados duplicados                     | 1. Tentar salvar resultados com chave duplicada de ligação.<br>2. Observar comportamento.                                                          | Sistema impede gravação duplicada e retorna mensagem de erro clara.                                                   |
| **RF07** | Positivo        | Visualização correta no dashboard                   | 1. Acessar dashboard.<br>2. Aplicar filtros de data e categoria.<br>3. Validar atualização dos gráficos.                                           | Indicadores exibidos corretamente, refletindo os filtros aplicados, com opção de exportação habilitada.               |
| **RF07** | Negativo        | Dashboard sem dados disponíveis                     | 1. Acessar dashboard quando não há dados salvos.<br>2. Aplicar filtros.<br>3. Observar visualização.                                               | Sistema exibe mensagem informando ausência de dados, sem quebrar a interface ou mostrar gráficos vazios sem contexto. |
| **RF08** | Positivo        | Validação de acurácia bem-sucedida                  | 1. Acessar base de análises automáticas e humanas.<br>2. Rodar rotina de validação.<br>3. Conferir relatório gerado.                               | Sistema exibe acurácia global e divergências detalhadas entre análises humanas e automáticas.                         |
| **RF08** | Negativo        | Falha na validação por base humana ausente          | 1. Executar validação sem base de avaliações humanas cadastrada.<br>2. Observar retorno.                                                           | Sistema informa ausência de base necessária e não executa a validação incompleta.                                     |

---

&emsp;A definição dos casos de teste funcionais fornece uma base sólida para garantir a qualidade do sistema.  
Com esses testes, será possível validar o comportamento de cada funcionalidade, assegurar a integridade do fluxo de processamento e confirmar que os resultados atendem às necessidades do negócio e dos usuários finais.  
Além disso, o detalhamento das etapas de teste facilita a rastreabilidade e a documentação das execuções, servindo como referência para futuras manutenções e evoluções do sistema.

## 9.1.2 Resultados

Evidências da execução (logs, capturas, saídas) e status por caso (Aprovado/Reprovado/Bloqueado), registrados no mesmo formato: Pré-condição, Procedimento, Resultado observado, Pós-condição e Observações.

## 9.2 Testes de RNFs

Testes desenhados para o MVP de automação de monitoramento de ligações (speech-to-text + NLP + dashboard), conforme escopo do projeto da Comgás.

### 9.2.1 Planejamento

### RNF01 — Eficiência: Processar ≥20% das ligações sem aumento de custo >5%

**Propósito:** confirmar que o pipeline consegue elevar a amostragem analisada para pelo menos 20% das chamadas mensais sem impacto de custo relevante.

**Pré-condições / Ferramentas**

- Base de ligações de 1 mês (transcrições anonimizadas).
- Custos trimestrais de referência (cloud, processamento, mão de obra).
- Ferramentas: scripts Python, relatórios de billing cloud.

**Procedimento**

1. Carregar dataset de ligações mensais.
2. Executar pipeline de análise automática.
3. Coletar nº total de ligações e nº processadas.
4. Calcular % processado.
5. Extrair custos de recursos usados.
6. Comparar com baseline do trimestre anterior.
7. Registrar relatório final.

**Métricas:** % ligações processadas; variação de custo.  
**Critério:** PASS se ≥20% processadas e custo ≤+5%.  
**Cenários:**

- Positivo: 25% processadas, custo +3%.
- Negativo: 15% processadas, custo +7%.  
  **Abrangência:** cobre eficiência e custo; não avalia qualidade da análise (RNF02).

---

### RNF02 — Confiabilidade: Acurácia ≥80%

**Propósito:** verificar se a análise automática se aproxima da avaliação humana.

**Pré-condições / Ferramentas**

- Amostra rotulada por analistas.
- Ferramentas: Python, scikit-learn.

**Procedimento**

1. Selecionar amostra rotulada.
2. Rodar pipeline na mesma amostra.
3. Comparar outputs automáticos x humanos.
4. Calcular métricas (precisão, recall, F1).
5. Documentar relatório.

**Métricas:** F1 ≥80%.  
**Critério:** PASS se F1 ≥80%.  
**Cenários:**

- Positivo: F1 = 83%.
- Negativo: F1 = 70%.  
  **Abrangência:** cobre confiabilidade do modelo; não cobre deriva de longo prazo.

---

### RNF03 — Eficiência: Tempo ≤5s por ligação

**Propósito:** garantir tempo aceitável em condições ideais.

**Pré-condições / Ferramentas**

- Ambiente controlado (rede ≤50ms, CPU <50%).
- Ferramentas: `curl`, `time`.

**Procedimento**

1. Processar ligação teste via API.
2. Medir tempo total de execução.
3. Repetir N=30 vezes.
4. Calcular média, P95 e P99.
5. Documentar resultados.

**Métricas:** P95 ≤5s.  
**Critério:** PASS se P95 ≤5s.  
**Cenários:**

- Positivo: P95 = 4.3s.
- Negativo: P95 = 6.0s.  
  **Abrangência:** cobre baseline ideal; não cobre concorrência (RNF05).

---

### RNF04 — Usabilidade/Eficiência: Dashboard ≤2s

**Propósito:** validar tempo de carregamento aceitável.

**Pré-condições / Ferramentas**

- Base de 100 registros.
- Ferramentas: Chrome DevTools, Lighthouse.

**Procedimento**

1. Abrir dashboard com 100 registros.
2. Medir tempo de carregamento.
3. Rodar Lighthouse CLI para métricas adicionais.
4. Repetir 5–10 vezes.
5. Documentar P95.

**Métricas:** tempo ≤2s.  
**Critério:** PASS se P95 ≤2s.  
**Cenários:**

- Positivo: 1.5s.
- Negativo: 3.0s.  
  **Abrangência:** cobre consultas padrão; não cobre consultas complexas.

---

### RNF05 — Desempenho/Confiabilidade: ≥500 análises simultâneas

**Propósito:** validar resiliência sob carga alta.

**Pré-condições / Ferramentas**

- Ambiente de staging.
- Ferramentas: Locust/JMeter/k6, Prometheus.

**Procedimento**

1. Medir baseline de 1 análise.
2. Configurar carga de 500 usuários simultâneos.
3. Rodar teste de 10 minutos.
4. Monitorar latência, throughput, error rate, recursos.
5. Calcular variação vs baseline.
6. Documentar relatório.

**Métricas:** latência ≤+10%, erro ≤1%.  
**Critério:** PASS se limites respeitados.  
**Cenários:**

- Positivo: +7% latência, erro 0.5%.
- Negativo: +20% latência, erro 2%.  
  **Abrangência:** cobre stress test; não cobre indisponibilidade de serviços externos.

---

### RNF06 — Segurança: Anonimização de dados

**Propósito:** garantir remoção de PII antes do processamento.

**Pré-condições / Ferramentas**

- Dataset com PII fictícia.
- Ferramentas: scripts Python regex, NER.

**Procedimento**

1. Processar dataset com PII fictícia.
2. Inspecionar saídas (logs, transcrições, dashboard).
3. Rodar varredura regex/NLP.
4. Validar se não há PII.
5. Documentar evidências.

**Métricas:** nº ocorrências PII = 0.  
**Critério:** PASS se nenhum PII presente.  
**Cenários:**

- Positivo: 0 ocorrências.
- Negativo: PII encontrado.  
  **Abrangência:** cobre anonimização no pipeline; não cobre armazenamento/backup.

---

### RNF07 — Confiabilidade: Disponibilidade ≥99,5%

**Propósito:** medir uptime do sistema.

**Pré-condições / Ferramentas**

- Endpoint `/health`.
- Ferramentas: UptimeRobot, Prometheus.

**Procedimento**

1. Monitorar `/health` a cada 1 min por 30 dias.
2. Registrar falhas e downtime.
3. Calcular uptime %.
4. Documentar incidentes.

**Métricas:** uptime %.  
**Critério:** PASS se uptime ≥99,5%.  
**Cenários:**

- Positivo: 99.7%.
- Negativo: 98%.  
  **Abrangência:** cobre disponibilidade; não cobre DR/failover.

---

### RNF08 — Portabilidade: Compatibilidade com Docker

**Propósito:** validar funcionamento idêntico em Linux e Windows.

**Pré-condições / Ferramentas**

- Dockerfile pronto.
- Ambientes Linux e Windows.

**Procedimento**

1. Construir imagem Docker.
2. Rodar container em Linux.
3. Executar smoke tests (processar ligação, abrir dashboard).
4. Repetir em Windows.
5. Comparar outputs.

**Métricas:** smoke-tests pass/fail.  
**Critério:** PASS se outputs idênticos.  
**Cenários:**

- Positivo: sem ajustes.
- Negativo: ajustes necessários.  
  **Abrangência:** cobre compatibilidade básica; não cobre performance cross-OS.

---

### RNF09 — Manutenibilidade: Alteração ≤2 dias

**Propósito:** avaliar facilidade de manutenção.

**Pré-condições / Ferramentas**

- Repositório com docs atualizadas.
- Novo dev no time.

**Procedimento**

1. Fornecer docs e repo ao novo dev.
2. Solicitar alteração simples (ex.: mudar peso de critério).
3. Medir tempo desde onboarding até PR aceito.
4. Documentar dificuldades.

**Métricas:** tempo de entrega.  
**Critério:** PASS se ≤2 dias úteis.  
**Cenários:**

- Positivo: 1 dia.
- Negativo: 3 dias.  
  **Abrangência:** cobre tarefas simples; não cobre refatorações complexas.

---

### RNF10 — Usabilidade: Funções em ≤3 cliques e ≤10s

**Propósito:** validar clareza e eficiência da interface.

**Pré-condições / Ferramentas**

- Protótipo funcional.
- Usuários representativos.

**Procedimento**

1. Preparar roteiros de tarefas (ex.: consultar score).
2. Convidar usuários e aplicar tarefas.
3. Medir nº de cliques e tempo.
4. Coletar feedback qualitativo.
5. Consolidar resultados.

**Métricas:** nº de cliques, tempo gasto.  
**Critério:** PASS se ≥80% das tarefas em ≤3 cliques/10s.  
**Cenários:**

- Positivo: 90% ≤3 cliques/10s.
- Negativo: 50% ≤3 cliques/10s.  
  **Abrangência:** cobre funções principais; não cobre fluxos avançados.

### 9.2.2 Resultados (a preencher após execução)

Para cada RNF, registrar:

- Métricas coletadas (CSV/JSON).
- Evidências (logs, prints, relatórios).
- Comparação com limites (Pass/Fail).
- Ações corretivas, se necessário.

---

## 9.2.3 Testes de Carga

### Objetivo

Validar a capacidade do banco de dados de suportar a carga de trabalho esperada, simulando múltiplos usuários realizando leituras e escritas concorrentes.

### Cenário e Parâmetros

**Operações Simuladas:**
- **Leituras do Dashboard (90%):** Filtragem e visualização de atendimentos.
- **Escritas das Análises (10%):** Atualização de status/classificações processadas pelo pipeline.

**Parâmetros (pgbench):**

| Parâmetro                | Valor            |
|--------------------------|------------------|
| Clientes simultâneos     | 10               |
| Threads                  | 10               |
| Duração                  | 60 s             |
| Modo de acesso           | Máquina local (externo) |
| Banco alvo               | AWS RDS          |
| Scripts                  | leitura_dashboard.sql / escrita_analise.sql |

### Resultados

``` sql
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

**Detalhamento por Operação:**

| Script                                   | Peso | Transações | % Total | Latência Média |
|------------------------------------------|------|-----------:|--------:|---------------:|
| leitura_dashboard.sql (Leitura)          | 90%  | 3351       | 89.5%   | 157.273 ms     |
| escrita_analise.sql (Escrita)            | 10%  | 394        | 10.5%   | 157.484 ms     |

### Análise

- **Estabilidade:** 0% de falhas (3.746 transações bem-sucedidas).
- **Vazão (Throughput):** 63,5 TPS médios sob acesso externo. Adequado para fase inicial.
- **Latência:** ~157 ms média. Dentro do aceitável para workload híbrido leitura/escrita remoto.
- **Monitoramento (AWS RDS):** CPU baixa a moderada, sem saturação. Conexões estáveis em ~10.

### Conclusão

O banco demonstrou estabilidade e desempenho adequados para o cenário testado (10 usuários simultâneos / carga mista). A arquitetura está apta para a fase inicial da aplicação.

### Próximos Passos

| Ação                                  | Prioridade | Objetivo |
|--------------------------------------|-----------|----------|
| Teste com 30–50 clientes             | Alta      | Projeção de escalabilidade |
| Monitorar I/O e Cache hit ratio      | Média     | Otimização futura |
| Criar alertas de métricas críticas   | Média     | Observabilidade |
| Index review baseado em queries reais| Média     | Redução de latência |

**Documentação completa:** [src/Database/tests/Teste_carga.md](../src/Database/tests/Teste_carga.md)

---

## 9.3 Testes de Usabilidade

### Introdução

&emsp; Os testes de usabilidade são fundamentais para validar a experiência do usuário e garantir que a plataforma de monitoramento automatizado da qualidade de ligações telefônicas atenda às necessidades reais dos analistas de qualidade e gestores da Comgás. Esta seção apresenta um roteiro estruturado para avaliar a eficiência, eficácia e satisfação dos usuários ao interagir com o sistema.

&emsp; O objetivo principal é identificar possíveis problemas de usabilidade, validar a clareza das informações apresentadas no dashboard, e verificar se os usuários conseguem realizar suas tarefas de forma intuitiva e eficiente. Os testes serão conduzidos com pelo menos 5 participantes externos à turma, representando diferentes perfis de usuários que utilizarão o sistema em ambiente real.

&emsp; A metodologia adotada combina observação direta, protocolo de "pensar alto", gravação das sessões e aplicação do questionário SUS (System Usability Scale) para obter uma avaliação padronizada e comparável da usabilidade do sistema. Os resultados coletados fornecerão insights valiosos para refinamentos na interface e na experiência do usuário antes da implementação final.

### 9.3.1 Planejamento

#### Metodologia

&emsp; Os testes de usabilidade foram conduzidos utilizando a metodologia System Usability Scale (SUS), uma ferramenta padronizada e amplamente reconhecida para avaliação da usabilidade de sistemas. A abordagem adotada consistiu em sessões individuais onde os participantes interagiram livremente com o **Sistema de Monitoramento Automatizado de Qualidade de Atendimento**, explorando suas funcionalidades principais antes de fornecer feedback estruturado através do questionário SUS.

#### Seleção de Participantes

&emsp; Foram selecionados 5 participantes para os testes de usabilidade. Os participantes foram:

- Sophia Senne
- Ana Beggiato
- Ana Julia
- Claret
- Carol

#### Procedimento de Teste

&emsp; O processo de teste foi estruturado em três etapas principais:

1.  **Preparação e Orientação:** Cada participante recebeu uma breve explicação sobre o objetivo do **Sistema de Monitoramento Automatizado de Qualidade de Atendimento** (otimizar a monitoria de qualidade dos atendimentos da Comgás utilizando Processamento de Linguagem Natural (PLN) e dashboards interativos) e foi orientado a explorar livremente as funcionalidades disponíveis.

2.  **Exploração do Sistema:** Os participantes tiveram tempo para navegar pela interface, testar diferentes funcionalidades e formar uma impressão geral sobre a usabilidade do sistema. Durante esta fase, foi encorajado que expressassem suas impressões e dúvidas.

3.  **Avaliação Formal:** Após a exploração, cada participante preencheu o questionário SUS, avaliando 10 aspectos específicos da usabilidade do aplicativo em uma escala de 1 a 5.

#### Questionário System Usability Scale (SUS)

&emsp; O questionário SUS contém 10 afirmações avaliadas em escala de 1 (Discordo Totalmente) a 5 (Concordo Totalmente):

| Nº  | Afirmação                                                                                                                                                               |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Eu acho que gostaria de usar frequentemente o Sistema de Monitoramento Automatizado de Qualidade de Atendimento para analisar as interações.                            |
| 2   | Eu achei o Sistema de Monitoramento Automatizado de Qualidade de Atendimento desnecessariamente complexo para realizar a monitoria.                                     |
| 3   | Eu achei o Sistema de Monitoramento Automatizado de Qualidade de Atendimento fácil de usar para acompanhar a qualidade dos atendimentos.                                |
| 4   | Eu acho que precisaria de suporte técnico para conseguir usar o Sistema de Monitoramento Automatizado de Qualidade de Atendimento de forma eficaz.                      |
| 5   | Eu achei que as várias funções do Sistema de Monitoramento Automatizado de Qualidade de Atendimento (PLN, dashboards) estavam bem integradas.                           |
| 6   | Eu achei que havia muita inconsistência na interface ou no funcionamento do Sistema de Monitoramento Automatizado de Qualidade de Atendimento.                          |
| 7   | Eu imagino que a maioria dos usuários aprenderia a usar o Sistema de Monitoramento Automatizado de Qualidade de Atendimento rapidamente para suas tarefas de monitoria. |
| 8   | Eu achei o Sistema de Monitoramento Automatizado de Qualidade de Atendimento muito complicado de usar para extrair insights.                                            |
| 9   | Eu me senti confiante usando o Sistema de Monitoramento Automatizado de Qualidade de Atendimento para avaliar a qualidade dos atendimentos.                             |
| 10  | Eu precisei aprender muitas coisas antes de conseguir usar o Sistema de Monitoramento Automatizado de Qualidade de Atendimento de forma eficiente.                      |

### 9.3.2 Resultados

#### Respostas Coletadas

**Sophia Senne:**

- Q1: 5 (Concordo Totalmente)
- Q2: 2 (Discordo)
- Q3: 4 (Concordo)
- Q4: 1 (Discordo Totalmente)
- Q5: 5 (Concordo Totalmente)
- Q6: 1 (Discordo Totalmente)
- Q7: 5 (Concordo Totalmente)
- Q8: 1 (Discordo Totalmente)
- Q9: 5 (Concordo Totalmente)
- Q10: 1 (Discordo Totalmente)

 <div align="center">
  <sub>Figura 9.3.2.1 - Testadora Sophia Senne</sub><br>
  <img src="img/teste-usabilidade/sophia.jpg" width="50%"><br>
  <sup>Fonte: Material produzido pelos autores (2025) </sup>
  </div>

**Ana Beggiato:**

- Q1: 4 (Concordo)
- Q2: 1 (Discordo Totalmente)
- Q3: 4 (Concordo)
- Q4: 1 (Discordo Totalmente)
- Q5: 4 (Concordo)
- Q6: 1 (Discordo Totalmente)
- Q7: 5 (Concordo Totalmente)
- Q8: 1 (Discordo Totalmente)
- Q9: 5 (Concordo Totalmente)
- Q10: 1 (Discordo Totalmente)

 <div align="center">
  <sub>Figura 9.3.2.2 - Testadora Ana Beggiato</sub><br>
  <img src="img/teste-usabilidade/ana.jpg" width="50%"><br>
  <sup>Fonte: Material produzido pelos autores (2025) </sup>
  </div>

**Ana Julia:**

- Q1: 5 (Concordo Totalmente)
- Q2: 1 (Discordo Totalmente)
- Q3: 5 (Concordo Totalmente)
- Q4: 2 (Discordo)
- Q5: 4 (Concordo)
- Q6: 2 (Discordo)
- Q7: 5 (Concordo Totalmente)
- Q8: 2 (Discordo)
- Q9: 5 (Concordo Totalmente)
- Q10: 1 (Discordo Totalmente)

 <div align="center">
  <sub>Figura 9.3.2.3 - Testadora Ana Julia</sub><br>
  <img src="img/teste-usabilidade/anajulia.jpg" width="50%"><br>
  <sup>Fonte: Material produzido pelos autores (2025) </sup>
  </div>

**Miguel Claret:**

- Q1: 4 (Concordo)
- Q2: 1 (Discordo Totalmente)
- Q3: 5 (Concordo Totalmente)
- Q4: 2 (Discordo)
- Q5: 4 (Concordo)
- Q6: 2 (Discordo)
- Q7: 4 (Concordo)
- Q8: 2 (Discordo)
- Q9: 4 (Concordo)
- Q10: 2 (Discordo)

 <div align="center">
  <sub>Figura 9.3.2.4 - Testador Miguel Claret</sub><br>
  <img src="img/teste-usabilidade/claret.jpg" width="50%"><br>
  <sup>Fonte: Material produzido pelos autores (2025) </sup>
  </div>

**Carol Pascarelli:**

- Q1: 5 (Concordo Totalmente)
- Q2: 2 (Discordo)
- Q3: 4 (Concordo)
- Q4: 2 (Discordo)
- Q5: 4 (Concordo)
- Q6: 1 (Discordo Totalmente)
- Q7: 5 (Concordo Totalmente)
- Q8: 1 (Discordo Totalmente)
- Q9: 4 (Concordo)
- Q10: 1 (Discordo Totalmente)

 <div align="center">
  <sub>Figura 9.3.2.5 - Testadora Carol Pascarelli</sub><br>
  <img src="img/teste-usabilidade/carol.jpg" width="50%"><br>
  <sup>Fonte: Material produzido pelos autores (2025) </sup>
  </div>

#### Cálculo das Pontuações SUS

**Fórmula de Cálculo:**

- Questões ímpares (1,3,5,7,9): Pontuação - 1
- Questões pares (2,4,6,8,10): 5 - Pontuação
- Soma total × 2,5 = Pontuação SUS

**Pontuações Individuais:**

**Sophia Senne:**

- Q1: 5-1=4, Q2: 5-2=3, Q3: 4-1=3, Q4: 5-1=4, Q5: 5-1=4, Q6: 5-1=4, Q7: 5-1=4, Q8: 5-1=4, Q9: 5-1=4, Q10: 5-1=4
- Soma: 4+3+3+4+4+4+4+4+4+4 = 38
- Pontuação SUS: 38 × 2,5 = 95 pontos

**Ana Beggiato:**

- Q1: 4-1=3, Q2: 5-1=4, Q3: 4-1=3, Q4: 5-1=4, Q5: 4-1=3, Q6: 5-1=4, Q7: 5-1=4, Q8: 5-1=4, Q9: 5-1=4, Q10: 5-1=4
- Soma: 3+4+3+4+3+4+4+4+4+4 = 37
- Pontuação SUS: 37 × 2,5 = 92.5 pontos

**Ana Julia:**

- Q1: 5-1=4, Q2: 5-1=4, Q3: 5-1=4, Q4: 5-2=3, Q5: 4-1=3, Q6: 5-2=3, Q7: 5-1=4, Q8: 5-2=3, Q9: 5-1=4, Q10: 5-1=4
- Soma: 4+4+4+3+3+3+4+3+4+4 = 36
- Pontuação SUS: 36 × 2,5 = 90 pontos

**Claret:**

- Q1: 4-1=3, Q2: 5-1=4, Q3: 5-1=4, Q4: 5-2=3, Q5: 4-1=3, Q6: 5-2=3, Q7: 4-1=3, Q8: 5-2=3, Q9: 4-1=3, Q10: 5-2=3
- Soma: 3+4+4+3+3+3+3+3+3+3 = 32
- Pontuação SUS: 32 × 2,5 = 80 pontos

**Carol:**

- Q1: 5-1=4, Q2: 5-2=3, Q3: 4-1=3, Q4: 5-2=3, Q5: 4-1=3, Q6: 5-1=4, Q7: 5-1=4, Q8: 5-1=4, Q9: 4-1=3, Q10: 5-1=4
- Soma: 4+3+3+3+3+4+4+4+3+4 = 35
- Pontuação SUS: 35 × 2,5 = 87.5 pontos

#### Análise dos Resultados

**Pontuação SUS Média:** (95 + 92.5 + 90 + 80 + 87.5) / 5 = 89 pontos

**Interpretação:**

- Uma pontuação SUS acima de 80 indica excelente usabilidade.
- A pontuação média de 89 demonstra que o **Sistema de Monitoramento Automatizado de Qualidade de Atendimento** possui uma usabilidade muito boa, superando a média de 68 pontos que é considerada aceitável.
- A consistência nas respostas, com a maioria dos participantes concordando fortemente com as afirmações positivas e discordando fortemente das negativas, indica um consenso geral sobre a facilidade de uso e eficiência do sistema.

**Pontos Fortes Identificados:**

- **Facilidade de Uso e Aprendizado:** A maioria dos usuários achou o sistema fácil de usar e acreditam que outros aprenderiam rapidamente a utilizá-lo (Q3, Q7).
- **Integração de Funções:** As funcionalidades de PLN e dashboards foram percebidas como bem integradas (Q5).
- **Confiabilidade:** Os usuários se sentiram confiantes ao usar o sistema para avaliar a qualidade dos atendimentos (Q9).
- **Baixa Complexidade e Necessidade de Suporte:** O sistema não foi considerado desnecessariamente complexo e a necessidade de suporte técnico foi baixa (Q2, Q4, Q8, Q10).
- **Consistência:** Houve pouca percepção de inconsistência na interface ou funcionamento (Q6).

**Pontos de Atenção (Baseado nos feedbacks qualitativos):**

- **Elementos Clicáveis:** Sophia Senne mencionou que "em alguns pontos da tela pareciam que era clicáveis, mas não redirecionaram para nenhum lugar."
- **Visualização de Senha:** Ana Beggiato sugeriu a "possibilidade de visualizar a senha digitada."
- **Melhorias em Gráficos do Dashboard:** Ana Julia apontou a necessidade de "incluir legenda no gráfico ‘Tendência de qualidade’, assim como adicionar quadradinhos com as cores das labels do gráfico de pizza ‘Análise de Sentimento’."
- **Links de Notícias:** Ana Julia também observou que "todos os links [de notícias] levam para o mesmo lugar, o que pode causar estranhamento no usuário, já que ele clica em uma notícia com um título específico, mas é sempre direcionado para uma página que pesquisa notícias gerais da Comgás."
- **Upload de Arquivos:** Carol relatou que "apesar de mostrar como formato compatível, não consegui fazer o upload dos arquivos m4a."

#### Feedback Qualitativo

Além da avaliação quantitativa através do questionário SUS, os participantes forneceram feedback qualitativo sobre aspectos específicos da interface:

- **Sophia Senne:** "Achei bem intuitivo e organizado, foi fácil de entender, só em alguns pontos da tela pareciam que era clicáveis, mas não redirecionaram para nenhum lugar."
- **Ana Beggiato:** "Lacre! Sugestão: possibilidade de visualizar a senha digitada."
- **Ana Julia:** "Como já dito, podem ter algumas melhoras nos gráficos do dashboard como incluir legenda no gráfico ‘Tendência de qualidade’, assim como adicionar quadradinhos com as cores das labels do gráfico de pizza ‘Análise de Sentimento’. Achei a tela de Atendimentos bem intuitiva com um design limpo e harmonioso. Já na tela de notícias, achei que ficou intuitiva também, porém todos os links levam para o mesmo lugar, o que pode causar estranhamento no usuário, já que ele clica em uma notícia com um título específico, mas é sempre direcionado para uma página que pesquisa notícias gerais da Com gás. Tela de upload, tudo ótimo. Em geral, gostei da aplicação, ela mostra a sua utilidade e é simples de usar, esses apontamentos só ajudariam a deixar ainda melhor. Parabéns pelo trabalho!"
- **Claret:** "Lacre! ;)"
- **Carol:** "Plataforma intuitiva e simples de usar, mostrando claramente informações e métricas sobre as chamadas. No entanto, apesar de mostrar como formato compatível, não consegui fazer o upload dos arquivos m4a."

## 9.4 Plano de testes de Integração

### 1. Objetivo

&emsp;Este plano tem como objetivo validar a integração entre os **componentes internos do sistema** e os **sistemas externos via APIs**, garantindo que os fluxos de dados funcionem corretamente, de forma segura, escalável e em conformidade com os requisitos funcionais e não funcionais do projeto.

&emsp;O foco é validar que o pipeline do sistema funcione ponta a ponta — desde o upload de áudios até a visualização das métricas no dashboard — processando ao menos 20% das ligações, sem aumento de custo operacional.

---

### 2. Escopo

#### 2.1 Inclusões

- Validação das integrações internas:
  - Upload de áudios → Pipeline de processamento.
  - Pipeline → Amazon Transcribe.
  - Amazon Transcribe → Módulo NLP (análise de qualidade e sentimento).
  - NLP → Serviço de Scoring.
  - Scoring → Banco de Dados.
  - Banco de Dados → Dashboard.
- Integrações externas:
  - Comunicação com **Amazon Transcribe** (Speech-to-Text).
  - Comunicação com **Amazon Polly** (Text-to-Speech, funcionalidade complementar).
- Testes ponta a ponta do fluxo completo (E2E).
- Garantia de **anonimização de dados** antes do envio para serviços externos.

#### 2.2 Exclusões

- Integração com sistemas internos da Comgás, como CRM ou call center.
- Processamento em tempo real (o MVP opera de forma assíncrona).
- Processamento em escala Big Data (>150 mil ligações/mês).

---

### 3. Pontos de Integração

| **Origem**           | **Destino**          | **Tipo de Integração**     | **Tecnologia**               |
| -------------------- | -------------------- | -------------------------- | ---------------------------- |
| Sistema de Telefonia | Pipeline de Ingestão | Upload de áudios           | HTTPS / REST                 |
| Pipeline             | Amazon Transcribe    | API externa Speech-to-Text | AWS SDK / REST API           |
| Amazon Transcribe    | NLP                  | Texto transcrito em JSON   | REST interno                 |
| NLP                  | Serviço de Scoring   | Dados processados          | REST interno                 |
| Scoring              | Banco de Dados       | Armazenamento de registros | PostgreSQL / ORM             |
| Banco de Dados       | Dashboard            | Consulta de métricas       | REST / GraphQL ou BI externo |

---

### 4. Fluxo de Dados

1. **Upload do áudio**: Supervisores enviam áudios anonimizados para a plataforma.
2. **Processamento no pipeline**: Arquivo enviado para o Amazon Transcribe.
3. **Transcrição Speech-to-Text**: Conversão do áudio em texto.
4. **NLP híbrido**:
   - **Análise de qualidade:** conformidade ao script via Sentence Transformers.
   - **Análise de sentimento:** Hugging Face Transformers.
5. **Cálculo de Score:** geração de pontuação de 0 a 5 por chamada.
6. **Armazenamento no banco de dados:** resultados salvos para consultas futuras.
7. **Visualização no dashboard:** métricas consolidadas para analistas e gestores.

---

### 5. Estratégia de Validação

| **Fase**                         | **Objetivo**                                           | **Ferramentas**                |
| -------------------------------- | ------------------------------------------------------ | ------------------------------ |
| **Testes de Módulo**             | Validar cada componente isolado.                       | Pytest                         |
| **Testes de Integração Interna** | Validar comunicação entre módulos internos.            | Pytest, Postman                |
| **Testes com APIs Externas**     | Garantir que serviços externos respondem corretamente. | AWS Sandbox, Postman           |
| **Testes E2E**                   | Garantir o fluxo completo ponta a ponta.               | Postman, Scripts automatizados |
| **Testes de Resiliência**        | Avaliar respostas a falhas ou indisponibilidade.       | Chaos Testing                  |
| **Testes de Segurança**          | Confirmar LGPD e anonimização de dados.                | OWASP ZAP                      |

---

### 6. Cenários de Teste

| **ID**  | **Cenário**                   | **Pré-condições**                | **Passos**                                  | **Resultado Esperado**                     |
| ------- | ----------------------------- | -------------------------------- | ------------------------------------------- | ------------------------------------------ |
| INT-001 | Upload de áudio válido        | Áudio anonimizado disponível     | Enviar arquivo pela interface de upload     | Arquivo aceito e armazenado                |
| INT-002 | Comunicação com AWS           | Pipeline ativo                   | Pipeline envia áudio para Amazon Transcribe | Transcrição retornada em JSON              |
| INT-003 | Falha na API AWS              | Simular indisponibilidade da API | Enviar áudio durante downtime               | Erro tratado e reprocessamento agendado    |
| INT-004 | Análise NLP                   | Texto transcrito disponível      | Processar texto no módulo NLP               | Resultado de qualidade e sentimento gerado |
| INT-005 | Geração de Score              | Resultados do NLP disponíveis    | Calcular score final                        | Score gerado corretamente                  |
| INT-006 | Integração com Banco de Dados | Score disponível                 | Salvar dados no banco                       | Dados persistidos com sucesso              |
| INT-007 | Dashboard                     | Dados no banco                   | Consultar dashboard                         | Métricas exibidas corretamente             |
| INT-008 | Segurança de Dados            | Dados anonimizados               | Validar payload enviado à AWS               | Nenhum dado sensível identificado          |

---

### 7. Ferramentas de Validação

| **Ferramenta**         | **Uso no Projeto**                       |
| ---------------------- | ---------------------------------------- |
| **Postman**            | Testes de APIs internas e externas       |
| **Pytest**             | Testes unitários e de integração         |
| **AWS Sandbox**        | Testes controlados com Amazon Transcribe |
| **Docker**             | Ambientes isolados de teste              |
| **Grafana/Prometheus** | Monitoramento de performance             |
| **OWASP ZAP**          | Testes de segurança e LGPD               |

---

### 8. Critérios de Aceitação (Definition of Done)

A integração será considerada validada quando:

1. O fluxo ponta a ponta estiver funcionando:
   - Upload → Transcrição → Análise NLP → Score → Dashboard.
2. **100% dos cenários críticos aprovados**, incluindo:
   - Upload, Transcrição, Análise, Banco e Dashboard.
3. **Anonimização validada** antes de qualquer envio para serviços externos.
4. Sistema se recuperar automaticamente em casos de falhas externas.
5. Dashboard exibir métricas corretas baseadas em dados reais.
6. Conformidade com a **LGPD** confirmada.

---

### 9. Riscos e Mitigações

| **Risco**                       | **Impacto** | **Mitigação**                            |
| ------------------------------- | ----------- | ---------------------------------------- |
| Indisponibilidade da AWS        | Alto        | Reprocessamento automático e alertas.    |
| Vazamento de dados sensíveis    | Muito Alto  | Anonimização obrigatória + criptografia. |
| Falha na integração interna     | Alto        | Testes automatizados em cada módulo.     |
| Baixa acurácia do NLP           | Médio       | Validação cruzada com amostras manuais.  |
| Dados insuficientes para testes | Médio       | Uso de datasets sintéticos anonimizados. |

&emsp;O plano de validação de integração garante que todas as conexões entre os módulos internos e sistemas externos sejam testadas de forma estruturada e segura, minimizando riscos de falhas em produção.  
&emsp;Com a execução desse plano, será possível confirmar a robustez, a confiabilidade e a conformidade do pipeline do MVP, assegurando que o fluxo ponta a ponta — desde o upload dos áudios até a visualização das métricas no dashboard — opere conforme os objetivos do projeto e dentro dos padrões exigidos pela Comgás.

### **10. Resultados da Execução dos Testes de Integração**

Nesta seção, são documentados os resultados obtidos a partir da execução dos cenários de teste de integração definidos no plano. Os testes foram realizados de forma automatizada para garantir a validação contínua dos fluxos de front-end.

#### **10.1 Teste de Integração da Tela de Upload (Referente ao Cenário INT-001)**

O primeiro conjunto de testes de integração executado teve como foco a interface de **Upload de Áudio**, validando a interação do usuário com o formulário e a correta comunicação com o ponto de entrada da API do pipeline de ingestão.

* **Ferramentas Utilizadas:** `Vitest`, `React Testing Library`.
* **Objetivo do Teste:** Validar o comportamento do componente de frontend `Upload.jsx`, simulando a interação completa do usuário e a comunicação (mockada) com a API (`/upload-audio`) em cenários de sucesso e de falha.

**Cenários Executados e Resultados:**

1.  **Cenário 1: Envio de Áudio Válido (Happy Path)**
    * **Passos Simulados:**
        1.  Renderização do componente e carregamento dos dados de atendentes e clientes.
        2.  Seleção de um atendente no campo correspondente.
        3.  Seleção de um cliente no campo correspondente.
        4.  Seleção de um arquivo de áudio (`.mp3`) através do input de arquivo.
        5.  Acionamento do botão "Enviar Áudio".
    * **Verificações (Assertions):**
        * Confirmou-se que uma chamada `POST` foi enviada para o endpoint `/upload-audio`.
        * Validou-se que o payload da requisição continha os dados corretos (IDs, nome do arquivo, etc.).
        * Verificou-se que, após o sucesso da chamada, o formulário foi limpo, preparando a interface para um novo envio.
    * **Resultado:** ✅ **Aprovado.**

2.  **Cenário 2: Falha na Comunicação com a API (Sad Path)**
    * **Passos Simulados:**
        1.  Execução dos mesmos passos do cenário de sucesso.
        2.  Simulação de uma resposta de erro (ex: status `500`) da API de backend.
    * **Verificações (Assertions):**
        * Confirmou-se que a chamada `POST` foi realizada.
        * Validou-se que uma mensagem de erro apropriada ("Erro de servidor simulado.") foi exibida na interface para o usuário.
        * Verificou-se que os dados preenchidos no formulário **não** foram limpos, permitindo que o usuário corrija o problema e tente novamente sem perder o trabalho.
    * **Resultado:** ✅ **Aprovado.**

**Evidências:**

```bash
✓ src/components/pages/Upload/Upload.integration.test.jsx (2 tests)
  ✓ ... deve preencher o formulário, enviar um áudio com sucesso...
  ✓ ... deve exibir uma mensagem de erro se o envio para a API falhar

Test Files  1 passed (1)
      Tests  2 passed (2)
```

**Conclusão Parcial (INT-001):** A interface de usuário para o cenário **INT-001 (Upload de áudio válido)** foi validada com sucesso, garantindo que a "porta de entrada" de dados no sistema é funcional e resiliente.

---

#### **10.2 Teste de Integração da Tela de Atendimentos (Referente ao Cenário INT-007)**

O segundo conjunto de testes de integração teve como foco a interface de **Atendimentos**, principal tela de visualização e consulta de dados para os analistas.

* **Ferramentas Utilizadas:** `Vitest`, `React Testing Library`.
* **Objetivo do Teste:** Validar o comportamento do componente `Atendimentos.jsx`, incluindo a busca e renderização de dados da API, e as funcionalidades de interação do usuário, como busca (filtro) e paginação.

**Cenários Executados e Resultados:**

1.  **Cenário 1: Renderização Inicial e Carga de Dados**
    * **Passos Simulados:** Renderização do componente e simulação de uma chamada `fetch` bem-sucedida para a API `/query-all-atendimentos`.
    * **Verificações (Assertions):** Confirmou-se que a API foi chamada, que os dados foram renderizados na tabela e que os cards de estatísticas exibiram os totais corretos.
    * **Resultado:** ✅ **Aprovado.**

2.  **Cenário 2: Funcionalidade de Busca (Filtro)**
    * **Passos Simulados:** Carregamento da página e simulação do usuário digitando um protocolo específico no campo de pesquisa.
    * **Verificações (Assertions):** A tabela foi atualizada para exibir apenas os resultados correspondentes ao termo buscado e o card de total foi atualizado.
    * **Resultado:** ✅ **Aprovado.**

3.  **Cenário 3: Funcionalidade de Paginação**
    * **Passos Simulados:** Carregamento da página com dados suficientes para gerar múltiplas páginas e simulação do clique no botão da "página 2".
    * **Verificações (Assertions):** Os itens da primeira página desapareceram e os itens correspondentes à segunda página foram renderizados.
    * **Resultado:** ✅ **Aprovado.**

**Evidências:**

```bash
✓ src/components/pages/AtendimentosPage.integration.test.jsx (3 tests)
  ✓ ... deve renderizar a página, buscar e exibir os 10 primeiros atendimentos
  ✓ ... deve filtrar os atendimentos ao digitar na busca
  ✓ ... deve navegar para a segunda página e exibir os itens corretos

Test Files  1 passed (1)
      Tests  3 passed (3)
```

**Conclusão Parcial (INT-007):** A interface de usuário para o cenário **INT-007 (Dashboard)** foi validada com sucesso em seus componentes de visualização, busca e paginação, garantindo que a "porta de saída" de dados do sistema é funcional.

---

#### **10.3 Teste de Integração da Tela de Notícias**

O terceiro conjunto de testes focou na interface do **Feed de Notícias**, validando a busca de dados de fontes externas e a interatividade da página.

* **Ferramentas Utilizadas:** `Vitest`, `React Testing Library`.
* **Objetivo do Teste:** Validar o comportamento da página `News.jsx`, focando na busca de dados do `newsScrapingService` (mockado), renderização dos cards e nas interações de filtro, busca e paginação.

**Cenários Executados e Resultados:**

1.  **Cenário 1: Renderização Inicial e Carga de Dados**
    * **Resultado:** ✅ **Aprovado.** (Verificou-se a chamada ao serviço e a renderização da primeira página de notícias).
2.  **Cenário 2: Funcionalidade de Busca por Texto**
    * **Resultado:** ✅ **Aprovado.** (A lista de notícias foi corretamente filtrada com base no termo digitado pelo usuário).
3.  **Cenário 3: Funcionalidade de Filtro por Categoria**
    * **Resultado:** ✅ **Aprovado.** (A lista de notícias foi corretamente filtrada ao simular a seleção de uma categoria).
4.  **Cenário 4: Funcionalidade de Paginação**
    * **Resultado:** ✅ **Aprovado.** (A navegação para a segunda página exibiu os cards corretos).

**Evidências:**

```bash
✓ src/components/pages/News/News.integration.test.jsx (4 tests)
  ✓ ... deve renderizar a página, buscar e exibir a primeira página de notícias
  ✓ ... deve filtrar as notícias ao usar a barra de busca
  ✓ ... deve filtrar as notícias ao selecionar uma categoria
  ✓ ... deve navegar para a segunda página e exibir as notícias corretas

Test Files  1 passed (1)
      Tests  4 passed (4)
```

**Conclusão Parcial:** A interface da página de Notícias foi validada com sucesso, confirmando a robustez das funcionalidades de interação do usuário com os dados externos.

---

### **Próximos Passos (Geral)**

Com a validação das principais interfaces de front-end (`Upload`, `Atendimentos` e `Notícias`), os testes automatizados garantem que a camada de visualização é funcional e resiliente. Os próximos testes de integração devem focar na validação do pipeline de **backend**, testando a comunicação **real** entre os serviços, começando pela integração entre o serviço de ingestão e o Amazon Transcribe (conforme cenário **INT-002**).

# 10. Procedimentos de Implantação

&emsp;Esta seção apresenta os procedimentos detalhados para a implantação completa do sistema. Os procedimentos foram estruturados para garantir uma implantação segura, escalável, seguindo as melhores práticas de DevOps e arquitetura em nuvem.

&emsp;A implantação seguirá uma abordagem incremental, iniciando pela infraestrutura base (banco de dados e armazenamento), seguida pelos serviços de processamento de ML/NLP e, finalmente, pela aplicação web com dashboard. Esta estratégia permite validação progressiva dos componentes.

## 10.1 Implantação e Configuração do Banco de Dados

&emsp;A configuração do banco de dados é o primeiro passo para a implantação do sistema. Utilizaremos Amazon RDS com PostgreSQL para garantir alta disponibilidade, backup automatizado e escalabilidade gerenciada.

Para analisar mais informações sobre o **Banco de Dados**, acesse o arquivo `README.md`, localizado em [database README](../database/README.md)

### 10.1.1 Pré-requisitos

**Ferramentas Necessárias:**

- AWS CLI configurado com credenciais apropriadas
- PostgreSQL client (psql) instalado localmente
- Acesso à console AWS com permissões para RDS, VPC e IAM
- Script SQL de criação do banco (`create_database.sql`)

**Verificação de Permissões IAM:**

```bash
# Verificar se as permissões necessárias estão configuradas
aws iam list-attached-user-policies --user-name <seu-usuario>
aws iam list-user-policies --user-name <seu-usuario>
```

### 10.1.2 Criação da Instância RDS

**1. Configuração via AWS CLI:**

```bash
# Criar subnet group para RDS
aws rds create-db-subnet-group \
    --db-subnet-group-name comgas-db-subnet-group \
    --db-subnet-group-description "Subnet group para banco Comgas" \
    --subnet-ids subnet-12345678 subnet-87654321 \
    --region us-east-1

# Criar security group para RDS
aws ec2 create-security-group \
    --group-name comgas-rds-sg \
    --description "Security group para RDS Comgas" \
    --vpc-id vpc-12345678

# Configurar regras do security group
aws ec2 authorize-security-group-ingress \
    --group-id sg-12345678 \
    --protocol tcp \
    --port 5432 \
    --source-group sg-87654321
```

**2. Criação da Instância PostgreSQL:**

```bash
aws rds create-db-instance \
    --db-instance-identifier flama-db \
    --db-instance-class db.t3.micro \
    --engine postgres \
    --engine-version 15.4 \
    --master-username postgres \
    --master-user-password <senha-segura> \
    --allocated-storage 20 \
    --storage-type gp2 \
    --db-subnet-group-name comgas-db-subnet-group \
    --vpc-security-group-ids sg-12345678 \
    --backup-retention-period 7 \
    --storage-encrypted \
    --region us-east-1
```

### 10.1.3 Configuração do Schema e Dados Iniciais

**1. Aguardar disponibilidade da instância:**

```bash
# Verificar status da instância
aws rds describe-db-instances \
    --db-instance-identifier comgas-atendimento-db \
    --query 'DBInstances[0].DBInstanceStatus'
```

**2. Conectar ao banco e executar scripts:**

```bash
# Obter endpoint da instância
ENDPOINT=$(aws rds describe-db-instances \
    --db-instance-identifier comgas-atendimento-db \
    --query 'DBInstances[0].Endpoint.Address' \
    --output text)

# Conectar e executar script de criação
psql -h $ENDPOINT -U postgres -d postgres -f Database/create_database.sql
```

**3. Verificar criação das tabelas:**

```sql
-- Conectar ao banco e verificar estrutura
\c postgres
\dt

-- Verificar constraints e índices
\d+ atendimento
\d+ cliente
\d+ atendente
\d+ categoria

-- Testar inserção de dados de exemplo
INSERT INTO cliente (id_cliente) VALUES (DEFAULT);
INSERT INTO atendente (id_atendente, nome) VALUES (DEFAULT, 'João Silva');
INSERT INTO categoria (id_categoria, descricao_categoria, qtde_criterios)
VALUES (DEFAULT, 'Reclamação', 5);
```

### 10.1.4 Configuração de Backup e Monitoramento

**1. Configurar backup automatizado:**

```bash
# Modificar instância para backup diário
aws rds modify-db-instance \
    --db-instance-identifier comgas-atendimento-db \
    --backup-retention-period 7 \
    --preferred-backup-window "03:00-04:00" \
    --preferred-maintenance-window "sun:04:00-sun:05:00"
```

**2. Configurar monitoramento:**

```bash
# Habilitar Enhanced Monitoring
aws rds modify-db-instance \
    --db-instance-identifier comgas-atendimento-db \
    --monitoring-interval 60 \
    --monitoring-role-arn arn:aws:iam::123456789012:role/rds-monitoring-role
```

### 10.1.5 Configuração de Segurança

**1. Criar usuário específico para aplicação:**

```sql
-- Conectar como postgres e criar usuário da aplicação
CREATE USER comgas_app WITH PASSWORD '<senha-da-aplicacao>';

-- Conceder permissões específicas
GRANT CONNECT ON DATABASE postgres TO comgas_app;
GRANT USAGE ON SCHEMA public TO comgas_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO comgas_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO comgas_app;

-- Garantir permissões para futuras tabelas
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO comgas_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT USAGE, SELECT ON SEQUENCES TO comgas_app;
```

**2. Configurar SSL:**

```bash
# Baixar certificado RDS
wget https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem

# Testar conexão SSL
psql "host=$ENDPOINT port=5432 dbname=postgres user=comgas_app sslmode=require sslcert=client-cert.pem sslkey=client-key.pem sslrootcert=global-bundle.pem"
```

## 10.3.1 Visão Geral

&emsp;A solução possui três camadas trabalhando em conjunto:

- Frontend web (React/Vite): interface para analistas com `Sidebar` + `Header` fixo e páginas de `Dashboard`, `Atendimentos`, `Notícias`, `Upload` e `Login`.

&emsp;Fluxo atual (sem integração): o usuário autentica (simulado), navega via Router, realiza upload com validação local e explora as páginas com dados mockados para visualização dos componentes de interface.

## 10.3.2 Rotas e Navegação (visão da interface)

&emsp;A navegação é feita por menu lateral (`Sidebar`) com itens: Dashboard, Atendimentos, Notícias, Upload e Login. Cada item direciona para a página correspondente na aplicação.

## 10.3.3 Páginas

### Upload

- Estrutura: `Sidebar`, `Header`, barra com `SearchInput` e `FilterButton`, e área de upload.
- Validação de arquivo no cliente (tipos aceitos e limite de tamanho):

```78:91:frontend/src/components/pages/Upload/Upload.jsx
  const validateFile = (file) => {
    const validTypes = [
      "audio/mpeg",
      "audio/wav",
      "audio/mp3",
      "audio/ogg",
      "audio/m4a",
    ];
    const maxSize = 50 * 1024 * 1024;
    if (!validTypes.includes(file.type))
      return "Tipo de arquivo não suportado. Use MP3, WAV, OGG ou M4A.";
    if (file.size > maxSize)
      return "Arquivo muito grande. Máximo 50MB permitido.";
    return null;
  };
```

<div align="center">
<sub>Figura 10.3.3.1 - Tela de Upload </sub> <br>
<img src="img/frontend/upload.jpeg" alt="Tela de Upload" />
</div>

### Notícias

- Lista de `NewsCard`, `NewsFeed` e `CategoryItem` com busca e filtros na barra superior.

<div align="center">
<sub>Figura 10.3.3.2 - Tela de Notícias </sub> <br>
<img src="img/frontend/noticiastela.jpeg" alt="Tela de Notícias" />
</div>

### Dashboard

- Grade 2x2 com `DashboardCard`: tendência de qualidade, critérios, heatmap de performance e análise de sentimento.

<div align="center">
<sub>Figura 10.3.3.3 - Tela de Dashboard
</sub> <br>
<img src="img/frontend/dashboardtelas.jpeg" alt="Tela de Dashboard" />
</div>

### Atendimentos

- Cards `SquareDashboard`, tabela `DataTable` e `Pagination`, com filtros (`FilterButton`) e busca (`SearchInput`).

<div align="center">
<sub>Figura 10.3.3.4 - Tela de Atendimentos </sub> <br>
<img src="img/frontend/atendimentostela.jpeg"  alt="Tela de Atendimentos" />
</div>

### Login

- Formulário controlado com validação de email e senha, estados `formData`, `errors` e `touched`, com feedback por campo.

<div align="center">
<sub>Figura 10.3.3.5 - Tela de Login </sub> <br>
<img src="img/frontend/logintela.jpeg"  alt="Tela de Login" />
</div>

## 10.3.4 Componentes da Interface

- `Header`: barra fixa superior com título da página e ação de sair.
- `Sidebar`: menu lateral navegável, modo expandido/colapsado e overlay em mobile.
- `SearchInput` e `FilterButton`: busca e filtros contextuais no topo das páginas.
- `DataTable` e `Pagination`: listagem e controle de página em `Atendimentos`.
- `DashboardCard` e `SquareDashboard`: cartões de KPIs e estatísticas.
- `NewsCard`, `NewsFeed`, `CategoryItem`: elementos do módulo de notícias.
- `FileDropArea`, `FileList`, `ErrorMessage`: componentes do fluxo de upload.

## 10.3.5 Instruções de Uso da Interface

1. Abra o aplicativo web local (Vite) e acesse o menu lateral para navegar pelas páginas.
2. Para explorar os dados exemplo:
   - `Dashboard`: visualize os indicadores e gráficos estáticos.
   - `Atendimentos`: use a busca e os filtros; navegue pela paginação.
   - `Notícias`: percorra os cartões e categorias.
   - `Upload`: arraste ou selecione um arquivo e observe as validações (sem envio ao backend nesta etapa).
3. Para retornar ao início, utilize o botão sair correspondente na `Header`.

# 11. Planejamento Financeiro e Orçamento

 Este capítulo centraliza os valores do orçamento do projeto, com base na premissa de carga horária de 2 horas por dia por pessoa (10 h/semana), 5 dias por semana, ao longo de 10 semanas.

## 11.1 Escopo do orçamento (resumo)
- Backend FastAPI (Python) com módulos de NLP (Transformers/Torch)
- Pipeline AWS (S3, Lambda, SQS, RDS, opcionalmente SageMaker/ECS)
- Frontend React (Vite) para dashboards
- Integração AssemblyAI para transcrição
- Equipe de 8 desenvolvedores, 2 h/dia por pessoa

## 11.2 Custos do projeto (mão de obra, licenças, insumos)
 Premissas de horas por função (10 semanas → 100 h/pessoa):
- 1 Tech Lead (100 h)
- 2 Backend (200 h)
- 2 Frontend (200 h)
- 1 Data/ML (100 h)
- 1 DevOps/Cloud (100 h)
- 1 QA/Automation (100 h)

 Tarifas médias (BRL/h):
- Tech Lead: R$ 200/h
- Backend: R$ 140/h
- Frontend: R$ 130/h
- Data/ML: R$ 180/h
- DevOps: R$ 170/h
- QA/Automation: R$ 90/h

 Total de mão de obra (10 semanas): R$ 118.000

 Licenças/insumos diretos (proporcional a 10/13 das estimativas de 3 meses):
- AssemblyAI (20% de 120k chamadas/mês, 3 min médios): ≈ R$ 13.708
- AWS diretamente ligada à entrega (RDS, S3, Lambda, API Gateway, CloudWatch, SQS, ECS/SageMaker mínimos): ≈ R$ 4.671
- OSS (FastAPI, React, Vite, Transformers, Torch): sem custo de licença

 Subtotal custos diretos (mão de obra + insumos): R$ 136.379

 Fontes no repositório (stack e licenças):
- Frontend: React, Vite, D3, axios (`src/frontend/package.json`)
- Backend: FastAPI, Uvicorn, Transformers, Torch, Pydantic (`src/backend/requirements.txt`)
- Cloud: AWS S3, Lambda, SQS, RDS, ECS/ECR, API Gateway, CloudWatch, SageMaker (`documentos/Projeto.md` — arquitetura/implantação)
- Transcrição: AssemblyAI (`documentos/Projeto.md` e `src/services/audio_transcription_lambda/src/lambda_function.py`)
- Licença do repositório: Creative Commons Attribution 4.0 (`README.md`)

## 11.3 Despesas operacionais associadas
 - Marketing/divulgação: R$ 2.000
 - Atendimento/CS inicial: R$ 1.500
 - Domínio/SSL (rateio 10 semanas): R$ 25
 - Overhead administrativo (10% sobre mão de obra): R$ 11.800

 Subtotal despesas operacionais: R$ 15.325

## 11.4 Carga tributária (estimativa)
 Enquadramento simulado: empresa no Simples Nacional prestadora de serviços de software. Carga efetiva estimada em 15% sobre a receita do projeto, calculada “por dentro” (imposto embutido no preço), incluindo margem para ISS municipal.

 Base para impostos (custos + despesas): R$ 151.704,00
 Impostos (15% por dentro, sobre a receita): R$ 35.008,62

## 11.5 Margem de lucro desejada
 Margem alvo: 25% aplicada sobre a soma de custos, despesas e impostos, considerando risco técnico (NLP/Cloud) e suporte ao go-live.

 Lucro estimado (25% sobre R$ 186.712,62): R$ 46.678,15

## 11.6 Preço final do projeto
Resumo (BRL):
- Custos diretos (mão de obra + insumos): R$ 136.379,00
- Despesas operacionais: R$ 15.325,00
- Subtotal (custos + despesas): R$ 151.704,00
- Impostos (15% por dentro): R$ 35.008,62
- Subtotal com impostos: R$ 186.712,62
- Margem de lucro (25%): R$ 46.678,15
- Preço final (sem contingência): R$ 233.390,77 → Proposta: R$ 233.000,00
- Contingência técnica (7,5%): R$ 17.504,31
- Preço final com contingência: R$ 250.895,08 → Proposta: R$ 251.000,00

 Planilhas de apoio: `docs/orcamento.csv` e `docs/orcamento_modelo.csv` (com fórmulas padronizadas para impostos por dentro, lucro e contingência).

# Referências

<a id="ref1">[1]</a> Abegás - Dados da Comgás. Disponível em: https://www.abegas.org.br/arquivos/88400. Acesso em: 12 ago. 2025.

<a id="ref2">[2]</a> Abertura do Mercado de Gás Natural. Disponível em: https://custobrasil.org.br/projetos/abertura-do-mercado-de-gas-natural/. Acesso em: 12 ago. 2025.

<a id="ref3">[3]</a> Além da Superfície - Desafios do Gás Natural. Disponível em: https://alemdasuperficie.org/transicao-energetica/os-desafios-do-gas-natural-no-mercado-brasileiro/. Acesso em: 12 ago. 2025.

<a id="ref4">[4]</a> Apresentação ANP 2024. Disponível em: https://www.gov.br/anp/pt-br/centrais-de-conteudo/apresentacoes-palestras/2024/arquivos/2024-07-24-symone-araujo-sog.pdf. Acesso em: 12 ago. 2025.

<a id="ref5">[5]</a> ARSESP - Gás Canalizado. Disponível em: https://www.arsesp.sp.gov.br/Paginas/gas/gas-canalizado.aspx. Acesso em: 12 ago. 2025.

<a id="ref6">[6]</a> Audiência Pública na Câmara - Uso de Gás Natural. Disponível em: https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-permanentes/cics/apresentacoes-em-eventos/2024/audiencia-publica-07-05-24-os-desafios-do-uso-de-gas-natural-no-brasil/marcelo-mendonca/view. Acesso em: 12 ago. 2025.

<a id="ref7">[7]</a> Comgás - Nosso Negócio. Disponível em: https://ri.comgas.com.br/a-companhia/nosso-negocio/. Acesso em: 12 ago. 2025.

<a id="ref8">[8]</a> Documento local (TAPI) - Automação com Reconhecimento de Áudio. Disponível em: https://drive.google.com/file/d/1kmt6_JCDrcXo39LNRZ43nfuhuwF_ZmHL/view?usp=sharing. Acesso em: 12 ago. 2025.

<a id="ref9">[9]</a> IBP - Soluções para o Mercado Brasileiro de Gás. Disponível em: https://www.ibp.org.br/noticias/setor-de-gas-busca-solucoes-para-acelerar-o-crescimento-do-mercado-brasileiro/. Acesso em: 12 ago. 2025.

<a id="ref10">[10]</a> Lei do Gás - Desafios e Oportunidades. Disponível em: https://www.mattosfilho.com.br/unico/lei-gas-desafios-oportunidades-brasil/. Acesso em: 12 ago. 2025.

<a id="ref11">[11]</a> Mordor Intelligence - Brazil City Gas Distribution Market. Disponível em: https://www.mordorintelligence.com/pt/industry-reports/brazil-city-gas-distribution-market. Acesso em: 12 ago. 2025.

<a id="ref12">[12]</a> Newsletter Eixos - Mercado de Gás 2024. Disponível em: https://www.eixos.com.br/newsletters/newsletter-gas-week/dez-temas-para-entender-o-mercado-de-gas-em-2024-e-se-preparar-para-2025/. Acesso em: 12 ago. 2025.

<a id="ref13">[13]</a> Novidades do Setor de Gás - Comgás. Disponível em: https://valor.globo.com/conteudo-de-marca/comgas/noticia/2025/07/30/novidades-do-setor-de-gas-impulsionam-industria-paulista.ghtml. Acesso em: 12 ago. 2025.

<a id="ref14">[14]</a> Novo Mercado de Gás - MME. Disponível em: https://www.gov.br/mme/pt-br/assuntos/secretarias/petroleo-gas-natural-e-biocombustiveis/novo-mercado-de-gas. Acesso em: 12 ago. 2025.

<a id="ref15">[15]</a> PhoneTrack - https://blog.phonetrack.com.br/monitoria-de-qualidade-para-call-center-conheca-o-speech-analytics-da-phonetrack/

<a id="ref16">[16]</a> PhoneTrack - https://blog.phonetrack.com.br/monitoria-de-qualidade-para-call-center-conheca-o-speech-analytics-da-phonetrack/

<a id="ref15">[15]</a> V2 Consulting - https://v2consulting.com.br/speech-analytics-vantagens-para-o-atendimento/

<a id="ref17">[17]</a> Formulário realizado com profissionais da Comgás - https://docs.google.com/spreadsheets/d/e/2PACX-1vQjZJry0tkpnbY3GD6D4XNeI8AxcsLJJitWVEvYs_EYmnKbKbJQUnwWmu8xng06NZnP7OrcnKNEZogR/pubhtml?gid=180735094&single=true
