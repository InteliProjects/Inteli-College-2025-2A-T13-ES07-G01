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

- <a href="https://www.linkedin.com/in/gabriel-nascimento3/">Gabriel Nascimento</a>
- <a href="https://www.linkedin.com/in/giacomo-zema-matizonkas-7ab9072b2">Giacomo Zema</a>
- <a href="https://www.linkedin.com/in/iasmim-/">Iasmim Jesus</a>
- <a href="https://www.linkedin.com/in/lucas-nunes-matheus/">Lucas Matheus Nunes</a>
- <a href="https://www.linkedin.com/in/renan-reis1907/">Renan Reis</a>
- <a href="https://www.linkedin.com/in/thalyta-viana/">Thalyta Viana</a>
- <a href="https://www.linkedin.com/in/vinicius-maciel-flor/">Vinicius Maciel Flor</a>
- <a href="https://www.linkedin.com/in/viniciussavian/">Vinicius Savian</a>

# Sumário

- [Nome do Projeto: Ganímedes](#nome-do-projeto-ganimedes)
  - [Nome do Grupo: Júpiter](#nome-do-grupo-jupiter)
  - [Integrantes:](#integrantes)
- [Sumário](#sumário)
- [1. Introdução](#1-introdução)
  - [1.1 Objetivo do Documento](#11-objetivo-do-documento)
- [2. Política de Branches](#2-política-de-branches)
  - [2.1 Visão Geral do Gitflow](#21-visão-geral-do-gitflow)
  - [2.2 Estrutura de Branches](#22-estrutura-de-branches)
  - [2.3 Diretrizes de Uso das Branches](#23-diretrizes-de-uso-das-branches)
- [3. Políticas de Commit](#3-políticas-de-commit)
  - [Diretrizes para Branches](#diretrizes-para-branches)
  - [Restrições e Considerações](#restrições-e-considerações)
  - [Padrão de Mensagens de Commit — Conventional Commits](#padrão-de-mensagens-de-commit--conventional-commits)
    - [Tipos aceitos:](#tipos-aceitos)
    - [Mensagens proibidas:](#mensagens-proibidas)
  - [Exemplos de Commits](#exemplos-de-commits)
  - [Considerações Importantes](#considerações-importantes)
  - [Validação Automática dos Commits](#validação-automática-dos-commits)
- [4. Política de Push e Pull Requests](#4-política-de-push-e-pull-requests)
- [5. Infraestrutura como Código](#5-infraestrutura-como-código)
- [6. Gestão de Arquivos Sensíveis](#6-gestao-de-arquivos-sensiveis)
- [7. Política de Rollback](#7-política-de-rollback)
- [8. Registro de Variáveis de Ambiente](#8-registro-de-variáveis-de-ambiente)
- [Referências](#referências)

# 1. Introdução
Este documento define e descreve as políticas e os procedimentos de Gestão de Configuração que a equipe de desenvolvimento do projeto Sistema de Monitoramento Automatizado de Qualidade de Atendimento deve seguir. Ele abrange desde a política de branches, regras de commit e push, até a gestão de infraestrutura e arquivos sensíveis. A adesão a estas diretrizes é fundamental para garantir a integridade, a rastreabilidade e a qualidade do código-fonte do projeto, promovendo um ambiente de desenvolvimento colaborativo, consistente e seguro.


## 1.1 Objetivo do Documento

Este documento estabelece diretrizes claras para a utilização de boas práticas no desenvolvimento de software, visando a organização e a qualidade do código. Todos os membros da equipe devem seguir as instruções definidas.

# 2. Política de Branches
A gestão de branches é a base para o desenvolvimento de software em equipe, pois permite que o trabalho de diferentes desenvolvedores seja isolado e integrado de forma controlada. A estratégia adotada por este projeto é o Gitflow.

## 2.1 Visão Geral do Gitflow
Gitflow é um modelo de ramificação para o Git que organiza o fluxo de trabalho de desenvolvimento de software de forma robusta e previsível. Ele é ideal para projetos com ciclos de lançamento definidos, pois utiliza branches de longa duração para as linhas principais de desenvolvimento (main e dev) e branches de curta duração para tarefas específicas (feature, bugfix, release e hotfix).

<div align="center">
<sup>Figura 1 - Diagrama do fluxo de trabalho com GitFlow.</sup>
<img src="./img/gitflow-diagrama.png">
<sub>Fonte: <a href="https://www.alura.com.br/artigos/git-flow-o-que-e-como-quando-utilizar">Alura</a></sub>
</div>

O principal benefício do Gitflow é a clareza sobre o estado do código em cada branch: a branch main sempre reflete o código de produção, enquanto a branch dev contém o código que será incluído na próxima release. Isso garante que a equipe possa trabalhar em novas funcionalidades e correções de forma paralela, sem impactar a estabilidade do ambiente de produção. **Observação**: A implementação do fluxo de trabalho com GitFlow possui especificidades para cada time que o utiliza, dessa forma, após essa explicação geral, a seguir serão expostos os detalhes da implementação neste projeto.

## 2.2 Estrutura de Branches
**Padrão de nomenclatura**: A nomeação das branches deve seguir o seguinte formato, utilizando o `kebab-case`:

```
[tipo de branch]/[nome-da-branch]
```
**Tipos de branches**: 

> **main**: Contém o código pronto para produção.

> **develop**: Integração contínua das novas funcionalidades em desenvolvimento.

> **feature/[nome-da-feature]**: Para desenvolvimento de novas funcionalidades. Exemplo: feature/integracao-api

> **docs/[descricao-da-secao]**: Para documentação geral durante o desenvolvimento do projeto. Exemplo: docs/estrutura-de-branches

> **bugfix/[nome-do-bug]**: Para correção de bugs. Exemplo: bugfix/corrige-login

> **hotfix/[nome-do-hotfix]**: Correção urgente diretamente na produção. Exemplo: hotfix/corrige-bug-em-producao
> **chore/[descrição-da-tarefa]**: Para atividades de manutenção, configuração ou tarefas gerais que não alteram funcionalidades. Exemplo: chore/atualiza-dependencias

&emsp; A seguir, apresentamos o diagrama de estrutura de branches, que ilustra a hierarquia e o propósito de cada branch utilizada no nosso projeto. Essa estrutura foi projetada para garantir clareza, organização e eficiência no gerenciamento do código-fonte.

```bash
├── main                              # Código e documentação consolidados referentes à última sprint finalizada
│
│   └── hotfix/nome-do-hotfix         # Correção urgente aplicada diretamente na branch `main`
│
├── develop                           # Integração contínua das novas funcionalidades e documentação em desenvolvimento
│
│   ├── feature/nome-da-feature       # Nova funcionalidade sendo desenvolvida
│   │
│   ├── feature/outra-feature         # Outra funcionalidade em desenvolvimento
│   │
│   ├── chore/nome-da-tarefa          # Tarefa de manutenção, configuração ou atualização de dependências
│   │
│   ├── docs/nome-da-secao            # Documentação de uma seção específica do projeto
│   │
│   ├── docs/outra-secao              # Documentação de outra seção específica do projeto
│   │
│   ├── bugfix/nome-do-bug            # Correção não urgente de um bug
│   │
│   └── release/versao-x.y.z          # Preparação da versão mais atualizada e estável para lançamento da versão x.y.z
```

&emsp; Além disso, neste momento, não utilizaremos branches como `support`, `experiment`, `spike` ou `refactor`. Caso precisemos adotar outros tipos de branches, este documento será atualizado para refletir as mudanças e garantir que todos os membros da equipe estejam alinhados.



## 2.3 Diretrizes de Uso das Branches

- Cada nova funcionalidade deve ser desenvolvida em uma branch de feature criada a partir da branch develop.
  - Nomeação das branches de features deve seguir o padrão feature/[nome-da-feature].
- Todas as novas funcionalidades devem ser desenvolvidas em branches de features e integradas na branch develop através de pull requests.
- Commits diretos na branch main são proibidos! 
  - O repositório do projeto no Github está configurado para proteger a branch main de commits diretos.
- Branches de hotfix devem ser criadas a partir da branch main para corrigir problemas críticos em produção.
  - Nomeação das branches de hotfix deve seguir o padrão hotfix/[nome-do-hotfix].

# 3. Políticas de Commit

Integrar **Conventional Commits** nas políticas de commit ajuda a manter um histórico claro e estruturado, facilitando automações como geração de changelogs e versionamento semântico.

Para garantir consistência e organização no gerenciamento das branches, estabelecemos diretrizes claras sobre criação, nomeação e uso de cada tipo de branch no projeto. Todas as branches, exceto `hotfix`, devem ser integradas à branch `develop` via pull requests. Todas as branches devem seguir o padrão **kebab-case**.

## Diretrizes para Branches

| **Finalidade da branch**               | **Diretriz**                                                                                                 | **Padrão de nomenclatura (kebab-case)** |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| **Desenvolvimento de Funcionalidades** | Cada nova funcionalidade deve ser desenvolvida a partir da branch `develop`.                                 | `feature/[nome-da-feature]`             |
| **Documentação**                       | Branches para documentação criadas a partir da `develop`.                                                    | `docs/[nome-da-secao]`                  |
| **Manutenção / Tarefas Gerais**        | Branches para manutenção, configuração ou tarefas que não alteram funcionalidades.                           | `chore/[descricao-da-tarefa]`           |
| **Correção de Bugs**                   | Correções não urgentes devem ser feitas em branches criadas a partir de `develop`.                           | `bugfix/[nome-do-bug]`                  |
| **Preparação de Release**              | Branches para testes finais antes de produção, criadas a partir de `develop`.                                | `release/[versao]`                      |
| **Correções Críticas (Hotfix)**        | Branches para correções críticas, criadas a partir da `main`. Após correção, integrar em `main` e `develop`. | `hotfix/[nome-do-hotfix]`               |

---

## Restrições e Considerações

- **Commits diretos em `main` e `develop` são proibidos!**  
  As branches `main` e `develop` não aceitam commits diretos. As alterações devem ser integradas via pull requests:

  - De qualquer branch de trabalho (feature, bugfix, chore, docs, release) para `develop`.
  - De `develop` para `main`.

- **Pull Requests devem ser revisados e aprovados** por pelo menos uma pessoa, considerando a versão mais recente.

- **Novos padrões ou branches** só podem ser adotados após aprovação do grupo e docentes. Todas as mudanças devem ser documentadas neste documento.

---

## Padrão de Mensagens de Commit — Conventional Commits

As mensagens de commit devem seguir o padrão **Conventional Commits** para garantir clareza e consistência.

**Formato:** [Tipo][Escopo opcional]: Mensagem clara e descritiva

### Tipos aceitos:

| Tipo       | Descrição                                                          |
| ---------- | ------------------------------------------------------------------ |
| `feat`     | Nova funcionalidade para o usuário.                                |
| `fix`      | Correção de bug.                                                   |
| `docs`     | Mudanças na documentação.                                          |
| `style`    | Ajustes que não afetam o significado do código (formatação).       |
| `refactor` | Mudança no código que não corrige bug nem adiciona funcionalidade. |
| `test`     | Adição ou correção de testes.                                      |
| `chore`    | Atualizações em build, ferramentas auxiliares ou bibliotecas.      |

---

**Exemplo de commit válido:** feat(auth): add login feature with JWT

---

### Mensagens proibidas:

- Uso de emojis.
- Mensagens vagas, como "melhorias" ou "atualizações".

---

## Exemplos de Commits

| Tipo            | Exemplo                                   | Justificativa                                           |
| --------------- | ----------------------------------------- | ------------------------------------------------------- |
| **Válido ✅**   | `feat(auth): adicionar feature de login`  | Segue o padrão, com tipo, escopo e mensagem descritiva. |
| **Válido ✅**   | `docs: adicionar documentação da seção 3` | Escopo é opcional, mensagem segue padrão.               |
| **Inválido ❌** | `melhorias: ajustes no código`            | Mensagem vaga, não segue o formato estruturado.         |
| **Inválido ❌** | `docs📝: adição da seção X`               | Contém emoji, proibido.                                 |

---

## Considerações Importantes

- Realize commits **frequentes (diários)** para facilitar rastreamento e colaboração.

---

## Validação Automática dos Commits

Para garantir qualidade e consistência:

1. O **Husky** intercepta todo `git commit` e executa:

   - **Commitlint**: valida a mensagem segundo o padrão Conventional Commits.

2. O **Commitlint bloqueia commits** que não sigam o padrão.

3. **Commitizen** está integrado para facilitar a criação de commits padronizados.

# 4. Política de Push e Pull Requests

**Políticas de Push**:
- É proibido realizar push direto para main ou dev. Observação: *os validadores impedem isso*.
- Todas as contribuições devem ser feitas via branches e submetidas por meio de pull requests.
- Foram adicionadas travas no GitHub para impedir push direto na main e develop, exigindo pull requests para qualquer mudança.

**Regras de Push**:
- Todo código deve passar por revisão de código por pares antes de ser mergeado. Sendo assim, todo PR deve ser revisado por pelo menos um membro. *Foi adicionada uma configuração no Github que garante isso*.
- Todas as discussões abertas devem ser resolvidas antes do merge. *Foi adicionada uma configuração no Github que garante isso*.
- Todo PR deve passar por testes automatizados.
- Após o merge de um PR, a branch correspondente deve ser excluída para manter o repositório organizado e evitar acúmulo de branches obsoletas.

**Revisão por Pares - Critério de Aprovação**:

- O pull request deve ser revisado por, no mínimo, uma pessoa.
- A revisão de código deve considerar:
  - Está funcional e resolve o problema proposto.
  - Passou em todos os testes automatizados.
  - Cobertura mínima de testes (60% ou mais).
  - Verificação de boas práticas de código.
  - Não introduz duplicidade de código.
- Após a aprovação, a branch deve ser mergeada na dev e o pull request pode ser fechado.
- O Scrum Master da Sprint é responsável por subir os artefatos para a MAIN ao final da Sprint.

## 5. Infraestrutura como Código

- Uso obrigatório de Docker para padronizar ambientes de desenvolvimento e produção.
- Incluir na raiz do repositório:
  - Dockerfile(s) para build de aplicações e serviços.
  - .dockerignore para excluir arquivos desnecessários do contexto de build.
  - docker-compose.yml para orquestrar múltiplos serviços/containers localmente.
- Cada serviço/contêiner deve ter seu próprio Dockerfile customizável, se necessário.
- O Docker Compose deve funcionar para rodar toda a stack do sistema localmente com um único comando (docker-compose up).

## 6. Gestão de Arquivos Sensíveis

- É obrigatório o uso de .gitignore bem configurado para bloquear:
  - Arquivos contendo senhas, segredos ou informações sensíveis.
  - Arquivos de configuração individuais (por exemplo, .env, configs locais, etc).
- Explicação/documentação das diferenças entre arquivos de configuração locais, de desenvolvimento e de produção (ex.: .env.local, .env.dev, .env.prod).
- Nunca commitar dados sensíveis ou credenciais diretamente no repositório.

## 7. Política de Rollback

- Documentar o processo básico para rollback de uma release defeituosa.
- Passos mínimos recomendados:
  - Identificar rapidamente a versão estável anterior (tag/release/commit).
  - Criar uma branch/selecione a tag da versão a ser restaurada.
  - Realizar o deploy dessa versão, conforme procedimento do time.
  - Comunicar o time e stakeholders sobre a reversão.
- Deixar esses procedimentos registrados no repositório (ex: docs/rollback.md).

## 8. Registro de Variáveis de Ambiente

- Obrigatório manter um arquivo .env.example documentando todas as variáveis de ambiente exigidas pela aplicação.
- O arquivo deve listar todas as keys (sem valores reais/sensíveis) e breve explicação de cada variável.
- Todos os membros devem usar esse exemplo para criar seus próprios arquivos .env locais.
- Exemplo:
  - DB_HOST= # Endereço do banco de dados
  - DB_USER= # Usuário do banco
  - DB_PASS= # Senha do banco (NUNCA commitada)
  - SECRET_KEY= # Chave secreta do sistema

# Referências

- Conventional Commits: https://www.conventionalcommits.org/en/v1.0.0/
- GitFlow: https://nvie.com/posts/a-successful-git-branching-model/
- Gitihub/iuricode: https://github.com/iuricode/padroes-de-commits
- Docker (documentação oficial): https://docs.docker.com/
- Best Practices for Writing Dockerfiles: https://docs.docker.com/develop/develop-images/dockerfile_best-practices/
- Docker Compose (documentação oficial): https://docs.docker.com/compose/
- .dockerignore Reference: https://docs.docker.com/engine/reference/builder/#dockerignore-file
- .gitignore (documentação oficial): https://git-scm.com/docs/gitignore
- gitignore.io (gerador de .gitignore para diferentes stacks): https://www.toptal.com/developers/gitignore/
- Handling secrets in Git repos (GitHub Guide): https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-and-storing-encrypted-secrets
- Creating a pull request template for your repository: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository
- Exemplo de Checklists para PRs: https://github.com/othneildrew/Best-README-Template#pull-request-template
- Best Practices for Rollbacks (Atlassian): https://www.atlassian.com/continuous-delivery/principles/rollback-strategies
- How to Use Git Revert and Git Reset: https://www.git-tower.com/learn/git/faq/git-reset-vs-revert/
- 12 Factor App: Config: https://12factor.net/config
- Dotenv (Exemplo e uso de arquivos .env): https://github.com/motdotla/dotenv#usage

