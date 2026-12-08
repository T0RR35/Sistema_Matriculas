<!-- Template de README adaptado de: https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web -->

---

# 🎓 SGM — Sistema de Matrículas Universitárias 👨‍💻

> [!NOTE]
> Sistema web para informatizar o processo de matrículas de uma universidade: geração de currículo por semestre, matrícula e cancelamento pelo aluno, ativação/cancelamento automático de disciplinas, controle de vagas, notificação ao sistema de cobrança e consulta de alunos pelos professores.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        O <b>SGM</b> centraliza a operação de matrículas acadêmicas em um único lugar. A <i>secretaria</i> mantém usuários, cursos, disciplinas e currículos; o <i>aluno</i> escolhe até 4 disciplinas obrigatórias e 2 optativas por semestre e pode cancelar matrículas enquanto o período estiver aberto; o <i>professor</i> consulta os alunos matriculados em cada disciplina. Ao encerrar o período, o sistema ativa disciplinas com pelo menos 3 alunos e cancela as demais, respeitando o limite de 60 alunos por disciplina. O objetivo é substituir controles manuais por um fluxo claro, com regras de negócio aplicadas no back-end e uma interface simples e funcional.
      </div>
    </td>
    <td>
      <div align="center">
        <img src="https://img.shields.io/badge/SGM-Matr%C3%ADculas-2563eb?style=for-the-badge" alt="Logo SGM" width="160px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

![Status](https://img.shields.io/badge/Status-Funcional-15803d?style=for-the-badge)
![Versão](https://img.shields.io/badge/Vers%C3%A3o-0.0.1--SNAPSHOT-blue?style=for-the-badge)
![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-green?style=for-the-badge)

![Java](https://img.shields.io/badge/Java-25-007ec6?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.10-007ec6?style=for-the-badge&logo=springboot&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%7C%20Local-007ec6?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.1-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.0-007ec6?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-007ec6?style=for-the-badge&logo=typescript&logoColor=white)

![GitHub last commit](https://img.shields.io/github/last-commit/T0RR35/Sistema_Matriculas?style=for-the-badge&logo=clockify)
![GitHub repo size](https://img.shields.io/github/repo-size/T0RR35/Sistema_Matriculas?style=for-the-badge&logo=files)
![GitHub language count](https://img.shields.io/github/languages/count/T0RR35/Sistema_Matriculas?style=for-the-badge)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Diagramas](#diagramas)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Variáveis de Ambiente](#-variáveis-de-ambiente)
  - [Instalação de Dependências](#-instalação-de-dependências)
  - [Banco de Dados (MongoDB)](#-banco-de-dados-mongodb)
  - [Como Executar a Aplicação](#-como-executar-a-aplicação)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Endpoints Principais](#-endpoints-principais)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Licença](#-licença)

---

## 🔗 Links Úteis

* 📖 **Documentação:** Diagramas em [`docs/`](./docs)
* 🔌 **API (local):** `http://localhost:8080`
* 💻 **Aplicação Web (local):** `http://localhost:5173`

> 💡 O projeto não possui deploy público no momento; a execução é local conforme a seção [Instalação e Execução](#-instalação-e-execução).

---

## 📝 Sobre o Projeto

O SGM nasceu da necessidade de organizar o processo de matrícula de uma universidade, que normalmente envolve várias etapas manuais e regras que se perdem facilmente.

- **Por que existe:** automatizar a geração de currículos por semestre e o fluxo de matrícula dos alunos.
- **Problema que resolve:** controlar limites de disciplinas (4 obrigatórias + 2 optativas), vagas por disciplina (máximo 60), cancelamento dentro do período e ativação automática de disciplinas no fechamento.
- **Contexto:** projeto acadêmico de desenvolvimento web full-stack.
- **Onde pode ser utilizado:** secretarias acadêmicas, protótipos de sistemas de gestão educacional e demonstrações de regras de negócio de matrícula.

> [!NOTE]
> As regras de negócio ficam no back-end (camada de serviços) e a interface apenas reflete o estado retornado pela API.

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação:** login com senha validada por hash BCrypt para todos os perfis.
- 🗂️ **Gestão de usuários:** cadastro de alunos, professores e acessos da secretaria.
- 🎓 **Gestão de cursos:** nome, quantidade de créditos e disciplinas que compõem o curso.
- 📚 **Gestão de disciplinas:** código, créditos, curso vinculado e professor responsável.
- 📅 **Currículo por semestre:** seleção das disciplinas ofertadas e controle de abertura/fechamento do período.
- 📝 **Matrícula do aluno:** até 4 disciplinas obrigatórias e 2 optativas por currículo.
- ❌ **Cancelamento:** aluno pode cancelar matrículas enquanto o período estiver aberto.
- ✅ **Ativação automática:** ao encerrar o período, disciplinas com ≥ 3 alunos são ativadas; as demais são canceladas.
- 👥 **Controle de vagas:** limite de 60 alunos por disciplina.
- 💳 **Notificação de cobrança:** ao finalizar, o sistema de cobrança é notificado com as disciplinas do semestre.
- 👨‍🏫 **Área do professor:** consulta dos alunos matriculados em cada disciplina.

---

## 📖 Histórias de Usuário

### 👤 Secretaria

| ID | História de Usuário | Critérios de aceite |
| :-- | :-- | :-- |
| **US-01** | Como **secretária**, quero **cadastrar e manter usuários** (alunos, professores e acessos da secretaria) para que cada perfil tenha acesso ao sistema. | Aluno possui nome, RA e login; professor possui nome, departamento e login; todo usuário tem senha armazenada com hash. |
| **US-02** | Como **secretária**, quero **cadastrar cursos** com nome e quantidade de créditos para organizar a oferta acadêmica. | Curso exige nome e créditos e pode ser vinculado a disciplinas. |
| **US-03** | Como **secretária**, quero **cadastrar disciplinas** vinculadas a um curso e a um professor para montar o currículo de cada semestre. | Disciplina possui código, nome, créditos, curso e professor responsável. |
| **US-04** | Como **secretária**, quero **gerar o currículo de um semestre** selecionando as disciplinas ofertadas para definir o que será aberto à matrícula. | Currículo é único por semestre e contém as disciplinas selecionadas. |
| **US-05** | Como **secretária**, quero **abrir e fechar o período de matrículas** para controlar quando os alunos podem se matricular ou cancelar. | Aluno só consegue matricular/cancelar com o período aberto. |
| **US-06** | Como **secretária**, quero **encerrar o período e checar as disciplinas** para ativar as que atingiram o mínimo de alunos e cancelar as demais. | Disciplina com **≥ 3** matriculados fica ativa; com **< 3** é cancelada. |

### 🎓 Aluno

| ID | História de Usuário | Critérios de aceite |
| :-- | :-- | :-- |
| **US-07** | Como **aluno**, quero **entrar com login e senha** para acessar minha área de matrícula com segurança. | Login válido retorna o usuário; senha incorreta é recusada (HTTP 401). |
| **US-08** | Como **aluno**, quero **visualizar as disciplinas ofertadas no semestre** para escolher o que cursar. | Lista mostra código, nome, créditos, professor e vagas. |
| **US-09** | Como **aluno**, quero **me matricular em até 4 disciplinas obrigatórias e 2 optativas** para montar minha grade. | O sistema bloqueia a matrícula ao ultrapassar 4 obrigatórias ou 2 optativas no currículo. |
| **US-10** | Como **aluno**, quero **cancelar uma matrícula anterior** enquanto o período estiver aberto para corrigir minha escolha. | Cancelamento só é permitido com o período aberto. |
| **US-11** | Como **aluno**, quero **ser impedido de entrar em disciplina lotada** para respeitar o limite de vagas. | Cada disciplina aceita no máximo **60** alunos; ao lotar, novas inscrições são bloqueadas. |
| **US-12** | Como **aluno**, quero **finalizar minha matrícula e notificar a cobrança** para que as disciplinas do semestre sejam cobradas. | Ao finalizar, o sistema de cobrança é notificado com as disciplinas do aluno no currículo. |

### 👨‍🏫 Professor

| ID | História de Usuário | Critérios de aceite |
| :-- | :-- | :-- |
| **US-13** | Como **professor**, quero **entrar com login e senha** para acessar minhas disciplinas. | Login válido retorna o usuário; senha incorreta é recusada (HTTP 401). |
| **US-14** | Como **professor**, quero **ver os alunos matriculados em cada disciplina** para acompanhar minhas turmas. | Lista mostra nome, RA/login e tipo de matrícula (obrigatória/optativa) por disciplina. |

### 💳 Sistema de Cobrança

| ID | História de Usuário | Critérios de aceite |
| :-- | :-- | :-- |
| **US-15** | Como **sistema de cobrança**, quero **receber a notificação das matrículas finalizadas** para gerar a cobrança do semestre. | A finalização envia as disciplinas do aluno no currículo para o sistema de cobrança. |

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end

* **Framework/Biblioteca:** React 19.3.1
* **Linguagem:** TypeScript 7.0.2
* **Estilização:** CSS próprio (tema simples e funcional)
* **Build Tool:** Vite 8.4.0
* **Lint:** oxlint

### 🖥️ Back-end

* **Linguagem/Runtime:** Java 25 (JDK)
* **Framework:** Spring Boot 4.0.10
* **Banco de Dados:** MongoDB (Atlas ou local)
* **Persistência:** Spring Data MongoDB
* **Autenticação/Segurança:** Spring Security Crypto (BCrypt)

---

## 🏗 Arquitetura

O projeto é um monólito dividido em duas aplicações:

- **Back-end (`SGM/`)** — API REST em Spring Boot organizada em camadas:
  - `controller`: exposição dos endpoints REST.
  - `services`: regras de negócio (matrícula, currículo, ativação de disciplinas).
  - `repository`: acesso ao MongoDB via Spring Data.
  - `model`: entidades do domínio.
  - `config`: configurações gerais, CORS e carga de dados de demonstração (`DataLoader`).
  - `controller/GlobalExceptionHandler`: tradução de erros de negócio em respostas HTTP 400.
- **Front-end (`frontend/`)** — SPA em React/Vite que consome a API:
  - `service/api.ts`: cliente HTTP tipado.
  - `types`: modelos TypeScript compartilhados.
  - `components`: layout, ícones e componentes de UI reutilizáveis.
  - `pages`: telas de login, aluno, professor e secretaria.

**Fluxo resumido:** o aluno escolhe disciplinas de um currículo aberto → a API valida limites, vagas e período → grava a matrícula → ao encerrar o período a API ativa/cancela disciplinas → o aluno finaliza e o sistema de cobrança é notificado.

### Diagramas

| Casos de Uso | Diagrama de Classes |
| :---: | :---: |
| <img src="docs/casos_de_uso.png" alt="Diagrama de casos de uso" width="420px"> | <img src="docs/diagrama_classes.png" alt="Diagrama de classes" width="420px"> |
| `docs/casos_de_uso.png` | `docs/diagrama_classes.png` |

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Java JDK 25** ou superior (back-end).
* **Node.js** LTS com npm (front-end).
* **MongoDB** local ou uma URI do MongoDB Atlas.
* **Maven** — o projeto inclui o wrapper `mvnw`.

---

### 🔑 Variáveis de Ambiente

#### 1. Back-end (Spring Boot)

Configure no arquivo `SGM/.env` ou como variáveis de ambiente do sistema.

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `SERVER_PORT` | Porta do back-end. | `8080` |
| `MONGODB_URI` | String de conexão do MongoDB. | `mongodb://localhost:27017` |
| `MONGODB_DATABASE` | Nome do banco de dados. | `sgm` |

#### 2. Front-end (React, Vite)

Crie `frontend/.env` com base em `frontend/.env.example`.

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `VITE_API_URL` | URL base da API do back-end. | `http://localhost:8080` |

> **Obs:** variáveis do Vite precisam começar com `VITE_` para serem expostas ao bundle do front-end.

---

### 📦 Instalação de Dependências

1. **Clone o repositório:**

```bash
git clone https://github.com/T0RR35/Sistema_Matriculas.git
cd Sistema_Matriculas
```

2. **Front-end:**

```bash
cd frontend
npm install
cd ..
```

3. **Back-end:**

```bash
cd SGM
./mvnw clean install
cd ..
```

---

### 💾 Banco de Dados (MongoDB)

O projeto usa **MongoDB**. Você pode usar o Atlas (definindo `MONGODB_URI`) ou subir um MongoDB local com Docker:

```bash
docker run --name sgm-mongo -p 27017:27017 -d mongo:7
```

Se `MONGODB_URI` não for definida, o back-end usa `mongodb://localhost:27017`.

> [!NOTE]
> Os dados de demonstração são criados automaticamente pelo `DataLoader` **apenas quando o banco está vazio**. Para recarregar o seed, limpe a base.

---

### ⚡ Como Executar a Aplicação

Execute em **dois terminais separados**.

#### Terminal 1: Back-end (Spring Boot)

```bash
cd SGM
./mvnw spring-boot:run
```

🚀 *Back-end disponível em `http://localhost:8080`.*

#### Terminal 2: Front-end (React, Vite)

```bash
cd frontend
npm run dev
```

🎨 *Front-end disponível em `http://localhost:5173`.*

---

## 📂 Estrutura de Pastas

```
.
├── .github/                     # 🤖 Configurações do GitHub
├── docs/                        # 📚 Diagramas do projeto
│   ├── casos_de_uso.png         # 🎭 Diagrama de casos de uso
│   └── diagrama_classes.png     # 🧬 Diagrama de classes
├── SGM/                         # 📁 Back-end (Spring Boot)
│   ├── .env.example             # 🧩 Exemplo de variáveis de ambiente
│   ├── mvnw / mvnw.cmd          # ⚙️ Maven Wrapper
│   ├── pom.xml                  # 🛠️ Build e dependências
│   └── src/main/
│       ├── java/com/example/SGM/
│       │   ├── config/          # 🔧 Configurações e DataLoader
│       │   ├── controller/      # 🎮 Endpoints REST e tratamento de erros
│       │   ├── model/           # 🧬 Entidades do domínio
│       │   ├── repository/      # 🗄️ Repositórios (Spring Data MongoDB)
│       │   └── services/        # ⚙️ Regras de negócio
│       └── resources/
│           └── application.properties # ⚙️ Configuração da aplicação
├── frontend/                    # 📁 Front-end (React + Vite)
│   ├── .env.example             # 🧩 Exemplo de variáveis de ambiente
│   ├── index.html               # 🌐 HTML base
│   ├── package.json             # 📦 Dependências e scripts
│   └── src/
│       ├── assets/              # 🖼️ Recursos estáticos
│       ├── components/          # 🧱 Layout, ícones e UI
│       ├── pages/               # 📄 Login, aluno, professor e secretaria
│       │   └── secretaria/      # 📄 Painéis da secretaria
│       ├── service/             # 🔌 Cliente HTTP da API
│       ├── types/               # 🧩 Tipos TypeScript
│       ├── App.tsx              # 🚩 Componente raiz
│       ├── index.css            # 🎨 Estilos globais
│       └── main.tsx             # 🚀 Entrada da aplicação
├── LICENSE                      # ⚖️ Licença MIT
└── README.md                    # 📘 Documentação principal
```

---

## 🎥 Demonstração

> [!WARNING]
> Ainda não há capturas de tela ou GIFs versionados. Os diagramas abaixo ajudam a entender o domínio da aplicação.

| Casos de Uso | Classes |
| :---: | :---: |
| <img src="docs/casos_de_uso.png" alt="Casos de uso" width="360px"> | <img src="docs/diagrama_classes.png" alt="Classes" width="360px"> |

### 🔑 Contas de demonstração

Criadas pelo seed quando o banco está vazio. Senha padrão `123`:

| Perfil | Login | Senha |
| :--- | :--- | :--- |
| Secretaria | `admin` | `123` |
| Aluno | `aluno` | `123` |
| Aluno | `helena` | `123` |
| Professor | `prof` | `123` |

---

## 🔌 Endpoints Principais

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Autentica com `{ "login", "senha" }`. |
| `GET/POST/PUT/DELETE` | `/usuarios` | CRUD de usuários. |
| `GET/POST/PUT/DELETE` | `/cursos` | CRUD de cursos. |
| `GET/POST/PUT/DELETE` | `/disciplinas` | CRUD de disciplinas. |
| `GET/POST/PUT/DELETE` | `/curriculos` | CRUD de currículos. |
| `POST` | `/curriculos/{id}/abrir-periodo` | Abre o período de matrículas. |
| `POST` | `/curriculos/{id}/fechar-periodo` | Fecha o período de matrículas. |
| `POST` | `/curriculos/{id}/encerrar-e-checar` | Encerra e ativa/cancela disciplinas (≥ 3 ativa, < 3 inativa). |
| `POST` | `/matriculas` | Cria matrícula `{ alunoId, disciplinaId, curriculoId, obrigatoria }`. |
| `DELETE` | `/matriculas/{id}?curriculoId=...` | Cancela matrícula. |
| `GET` | `/matriculas/aluno/{alunoId}` | Matrículas de um aluno. |
| `GET` | `/matriculas/disciplina/{disciplinaId}` | Matrículas de uma disciplina. |
| `GET` | `/matriculas/curriculo/{curriculoId}` | Matrículas de um currículo. |
| `POST` | `/matriculas/finalizar` | Notifica o sistema de cobrança `{ alunoId, curriculoId }`. |

---

## 🧪 Testes

No momento o projeto **não possui suíte de testes automatizados**. As verificações possíveis são:

```bash
# Verificação de tipos e build do front-end
cd frontend
npm run build

# Compilação do back-end
cd SGM
./mvnw -DskipTests compile
```

---

## 🔗 Documentações utilizadas

* 📖 **React:** [Documentação Oficial](https://react.dev/)
* 📖 **Vite:** [Guia de Configuração](https://vite.dev/)
* 📖 **TypeScript:** [Documentação Oficial](https://www.typescriptlang.org/docs/)
* 📖 **Spring Boot:** [Documentação Oficial](https://docs.spring.io/spring-boot/)
* 📖 **MongoDB:** [Documentação Oficial](https://www.mongodb.com/docs/)
* 📖 **Conventional Commits:** [Padrão de Mensagens](https://www.conventionalcommits.org/en/v1.0.0/)

---

## 👥 Autores

| 👤 Nome | :octocat: GitHub | 📤 Gmail |
|---------|-----------------|-----------|
| Rafael Ferreira Torres Modesto | <div align="center"><a href="https://github.com/T0RR35">T0RR35</a></div> | <div align="center"><a href="mailto:rafaelmodestoft@gmail.com">rafaelmodestoft@gmail.com</a></div> |

---

## 🤝 Contribuição

1. Faça um `fork` do projeto.
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`).
3. Commit suas mudanças (`git commit -m 'feat: adiciona nova funcionalidade'`) usando [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
4. Faça o `push` para a branch (`git push origin feature/minha-feature`).
5. Abra um **Pull Request**.

---

## 📄 Licença

Este projeto é distribuído sob a **Licença MIT**. Consulte o arquivo [`LICENSE`](./LICENSE) para mais detalhes.

Copyright (c) 2026 Rafael Torres.
