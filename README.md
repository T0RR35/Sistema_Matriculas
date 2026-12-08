# 🎓 Sistema de Matrículas Universitárias

Sistema web desenvolvido para informatizar e facilitar o processo de matrículas de uma universidade, permitindo o gerenciamento de cursos, disciplinas, professores, alunos e matrículas semestrais.

---

## 🚧 Status do Projeto

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)
![Java](https://img.shields.io/badge/Java-25-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.x-brightgreen)
![React](https://img.shields.io/badge/React-Vite-blue)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-green)

**Etapa atual:** Planejamento e modelagem do sistema.

- [x] Definição inicial dos requisitos.
- [x] Diagrama de Casos de Uso.
- [x] Histórias de Usuário.
- [x] Diagrama de Classes.
- [ ] Estrutura inicial do Back-end.
- [ ] Implementação da autenticação.
- [ ] Implementação das funcionalidades principais.
- [ ] Integração com MongoDB Atlas.
- [ ] Testes e validação.
- [ ] Revisão dos diagramas.

---

## 📚 Índice

- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Objetivos](#-objetivos)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Regras de Negócio](#-regras-de-negócio)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Testes](#-testes)
- [Documentações Utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)

---

## 🔗 Links Úteis

- **Repositório:** [Link do GitHub](#)
- **Diagrama de Casos de Uso:** A definir.
- **Diagrama de Classes:** A definir.
- **Demonstração:** A definir.

---

## 📝 Sobre o Projeto

O Sistema de Matrículas Universitárias é uma aplicação web desenvolvida com o objetivo de informatizar o processo de matrículas de uma universidade, centralizando o gerenciamento de informações acadêmicas e facilitando a interação entre alunos, professores e secretaria.

Atualmente, o sistema será responsável por administrar os cursos, disciplinas, professores, alunos e currículos semestrais, além de controlar os períodos de matrícula e cancelamento de disciplinas.

Os alunos poderão acessar a plataforma para selecionar suas disciplinas de interesse, registrar quatro disciplinas como primeira opção e indicar outras duas como alternativas. O sistema deverá respeitar as regras de disponibilidade de vagas e os períodos definidos pela secretaria.

Ao término do período de matrículas, as disciplinas que não atingirem o número mínimo de três alunos inscritos serão canceladas. Disciplinas com pelo menos três inscritos serão confirmadas, respeitando o limite máximo de sessenta alunos por turma.

Após a realização das matrículas, o sistema também deverá notificar o sistema de cobranças da universidade, disponibilizando as informações necessárias para a cobrança dos alunos.

A aplicação contará com autenticação obrigatória para todos os usuários, com permissões e funcionalidades específicas de acordo com seus respectivos perfis.

O projeto será desenvolvido como atividade acadêmica da disciplina de Desenvolvimento e Integração de Aplicações Web.

---

## 🎯 Objetivos

### Objetivo Geral

Desenvolver uma aplicação web para gerenciamento do processo de matrículas universitárias, automatizando operações acadêmicas e centralizando as informações relacionadas aos semestres letivos.

### Objetivos Específicos

- Permitir o gerenciamento de cursos, disciplinas, alunos e professores.
- Possibilitar a criação e manutenção dos currículos semestrais.
- Controlar os períodos de matrícula e cancelamento.
- Permitir que alunos selecionem disciplinas de primeira opção e alternativas.
- Controlar automaticamente a quantidade de alunos inscritos em cada disciplina.
- Confirmar ou cancelar disciplinas conforme o número mínimo de inscritos.
- Impedir novas matrículas quando uma disciplina atingir sua capacidade máxima.
- Disponibilizar aos professores a relação de alunos matriculados em suas disciplinas.
- Notificar o sistema de cobranças após a realização das matrículas.
- Garantir a autenticação e o controle de acesso dos usuários.

---

## ✨ Funcionalidades Principais

### 🔐 Autenticação e Controle de Acesso

- Login obrigatório para todos os usuários.
- Validação de usuário e senha.
- Identificação do perfil do usuário: aluno, professor ou secretaria.
- Restrição de funcionalidades conforme o perfil autenticado.

### 🎓 Gerenciamento Acadêmico

- Cadastro e manutenção de cursos.
- Cadastro e manutenção de disciplinas.
- Cadastro e manutenção de alunos.
- Cadastro e manutenção de professores.
- Associação de disciplinas aos respectivos cursos.
- Criação e gerenciamento dos currículos semestrais.

### 📚 Matrículas

- Consulta às disciplinas disponíveis no semestre.
- Seleção de quatro disciplinas como primeira opção.
- Seleção de duas disciplinas alternativas.
- Realização de matrículas durante o período estabelecido.
- Cancelamento de matrículas dentro do prazo permitido.
- Consulta às matrículas realizadas.
- Controle de vagas disponíveis por disciplina.

### 📊 Gerenciamento de Disciplinas

- Controle da quantidade de alunos inscritos.
- Encerramento automático das inscrições ao atingir sessenta alunos.
- Confirmação de disciplinas com pelo menos três alunos inscritos.
- Cancelamento de disciplinas que não atingirem o número mínimo de inscritos ao término do período.

### 👨‍🏫 Área do Professor

- Consulta às disciplinas sob sua responsabilidade.
- Visualização da relação de alunos matriculados em cada disciplina.

### 💰 Integração com o Sistema de Cobranças

- Envio das informações de matrícula ao sistema de cobranças.
- Disponibilização das disciplinas confirmadas para cobrança dos alunos.

---

## 📏 Regras de Negócio

| Código | Regra |
|---|---|
| RN01 | Todos os usuários devem estar autenticados para acessar o sistema. |
| RN02 | Cada usuário possui um perfil de acesso: aluno, professor ou secretaria. |
| RN03 | Cada curso possui um nome, uma quantidade de créditos e diversas disciplinas associadas. |
| RN04 | A secretaria é responsável pela geração e manutenção dos currículos semestrais. |
| RN05 | Cada aluno pode selecionar quatro disciplinas como primeira opção. |
| RN06 | Cada aluno pode selecionar outras duas disciplinas como alternativas. |
| RN07 | Matrículas e cancelamentos só podem ser realizados durante o período estabelecido pela secretaria. |
| RN08 | Uma disciplina pode possuir, no máximo, sessenta alunos inscritos. |
| RN09 | Ao atingir sessenta inscritos, as inscrições para a disciplina devem ser encerradas. |
| RN10 | Uma disciplina somente será confirmada se possuir pelo menos três alunos inscritos ao término do período de matrículas. |
| RN11 | Disciplinas com menos de três alunos inscritos ao término do período serão canceladas. |
| RN12 | Após a realização das matrículas, o sistema deverá notificar o sistema de cobranças. |
| RN13 | Professores podem consultar os alunos matriculados nas disciplinas sob sua responsabilidade. |
| RN14 | As senhas dos usuários devem ser armazenadas de maneira segura, utilizando mecanismos de hash apropriados. |

---

## 👤 Histórias de Usuário

## Autenticação
 
### 1. Login
Como usuário (aluno, professor ou secretaria), quero fazer login com minha senha, para acessar apenas as funções do meu perfil.
 
- Login inválido é rejeitado com mensagem de erro.
 
## Aluno
 
### 2. Matrícula em disciplinas obrigatórias
Como aluno, quero me matricular em até 4 disciplinas obrigatórias, para compor minha grade do semestre.
 
- Só é possível durante o período de matrículas.
 
### 3. Matrícula em disciplinas optativas
Como aluno, quero me matricular em 2 disciplinas optativas como alternativas, para ter opções caso uma obrigatória seja cancelada.
 
- O sistema não aceita mais de 2 optativas.
 
### 4. Cancelamento de matrícula
Como aluno, quero cancelar uma matrícula feita anteriormente, para ajustar minha grade antes do fim do período.
 
- O cancelamento só é permitido dentro do período de matrículas.
 
### 5. Bloqueio de disciplinas lotadas
Como aluno, quero ser impedido de me matricular em disciplinas lotadas, para saber quando não há mais vagas.
 
- A inscrição é encerrada ao atingir 60 alunos, com aviso claro.
 
### 6. Consulta das minhas matrículas
Como aluno, quero ver as disciplinas em que estou matriculado, para conferir minha grade.
 
- A lista mostra o tipo de cada uma (obrigatória ou optativa).
 
## Professor
 
### 7. Consulta de alunos matriculados
Como professor, quero consultar os alunos matriculados em cada uma das minhas disciplinas, para me preparar para o semestre.
 
- Só aparecem as disciplinas em que o professor leciona.
 
## Secretaria
 
### 8. Geração do currículo do semestre
Como secretaria, quero gerar o currículo do semestre, para definir quais disciplinas serão ofertadas.
 
- Cada disciplina tem nome, créditos e professor.
 
### 9. Manutenção de cadastros
Como secretaria, quero cadastrar e manter disciplinas, professores e alunos, para manter os dados da universidade atualizados.
 
### 10. Controle do período de matrículas
Como secretaria, quero abrir e encerrar o período de matrículas, para controlar quando os alunos podem se inscrever ou cancelar.
 
### 11. Cancelamento de disciplinas com poucos alunos
Como secretaria, quero que disciplinas com menos de 3 alunos sejam canceladas ao fim do período, para não ofertar turmas inviáveis.
 
- As demais disciplinas ficam ativas para o semestre seguinte.
 
### 12. Consulta do resultado da ativação
Como secretaria, quero ver quais disciplinas foram ativadas ou canceladas, para avisar alunos e professores.
 
## Integração
 
### 13. Notificação ao sistema de cobranças
Como sistema de cobranças, quero ser notificado quando um aluno conclui sua matrícula no semestre, para cobrar as disciplinas corretas.
 
- A notificação contém o aluno e as disciplinas do semestre.

### 🔐 Autenticação

**US01 – Realizar login**

Como usuário do sistema, quero realizar login utilizando meu usuário e senha, para acessar as funcionalidades disponíveis de acordo com meu perfil.

**US02 – Acesso por perfil**

Como usuário do sistema, quero visualizar somente as funcionalidades permitidas ao meu perfil, para garantir que cada tipo de usuário tenha acesso adequado às informações.

### 🎓 Secretaria

**US03 – Gerenciar alunos**

Como funcionário da secretaria, quero cadastrar, consultar, atualizar e remover alunos, para manter os registros acadêmicos atualizados.

**US04 – Gerenciar professores**

Como funcionário da secretaria, quero cadastrar, consultar, atualizar e remover professores, para manter as informações do corpo docente.

**US05 – Gerenciar cursos**

Como funcionário da secretaria, quero cadastrar e manter os cursos da universidade, informando seus nomes, créditos e disciplinas associadas.

**US06 – Gerenciar disciplinas**

Como funcionário da secretaria, quero cadastrar e manter as disciplinas, para disponibilizá-las nos currículos semestrais.

**US07 – Gerar currículo semestral**

Como funcionário da secretaria, quero gerar e configurar o currículo de cada semestre, definindo as disciplinas que serão disponibilizadas aos alunos.

**US08 – Definir período de matrículas**

Como funcionário da secretaria, quero estabelecer o período de realização e cancelamento das matrículas, para controlar quando os alunos poderão realizar essas operações.

**US09 – Acompanhar matrículas**

Como funcionário da secretaria, quero consultar as matrículas realizadas e a quantidade de alunos inscritos em cada disciplina, para acompanhar o processo de matrícula.

**US10 – Encerrar período de matrículas**

Como funcionário da secretaria, quero encerrar o período de matrículas e verificar a quantidade de inscritos em cada disciplina, para confirmar aquelas que atingiram o mínimo necessário e cancelar as demais.

### 👨‍🎓 Aluno

**US11 – Consultar disciplinas disponíveis**

Como aluno, quero visualizar as disciplinas disponíveis para o próximo semestre, para escolher aquelas que desejo cursar.

**US12 – Selecionar disciplinas**

Como aluno, quero selecionar quatro disciplinas como primeira opção e outras duas como alternativas, para registrar minhas preferências de matrícula.

**US13 – Realizar matrícula**

Como aluno, quero confirmar minhas escolhas durante o período de matrículas, para registrar minha intenção de cursar as disciplinas no próximo semestre.

**US14 – Cancelar matrícula**

Como aluno, quero cancelar matrículas realizadas anteriormente durante o período permitido, para modificar minhas escolhas.

**US15 – Consultar minhas matrículas**

Como aluno, quero visualizar minhas matrículas e seus respectivos estados, para acompanhar minha situação acadêmica no semestre.

### 👨‍🏫 Professor

**US16 – Consultar disciplinas**

Como professor, quero visualizar as disciplinas sob minha responsabilidade, para acompanhar minhas turmas.

**US17 – Consultar alunos matriculados**

Como professor, quero visualizar a relação de alunos matriculados em cada disciplina, para saber quem participará das minhas aulas.

### 💰 Sistema de Cobranças

**US18 – Receber informações de matrícula**

Como sistema de cobranças, quero receber as informações das matrículas realizadas e das disciplinas confirmadas, para disponibilizar os dados necessários à cobrança dos alunos.

---

## 🛠 Tecnologias Utilizadas

As tecnologias definidas para o desenvolvimento do projeto são:

### 💻 Front-end

- **Framework/Biblioteca:** React.
- **Build Tool:** Vite.
- **Linguagem:** TypeScript.
- **Comunicação com o Back-end:** API REST.

### 🖥️ Back-end

- **Linguagem:** Java JDK 25.
- **Framework:** Spring Boot 4.0.10.
- **Gerenciador de dependências:** Apache Maven.
- **Arquitetura:** API REST.
- **Persistência:** Spring Data MongoDB.
- **Autenticação:** Spring Security (estratégia de autenticação a definir).

### 🗄️ Banco de Dados

- **SGBD:** MongoDB.
- **Hospedagem:** MongoDB Atlas.
- **Modelo:** Banco de dados orientado a documentos.

---

## 🏗 Arquitetura

### Visão Geral

O sistema será desenvolvido utilizando uma arquitetura cliente-servidor, dividida em duas aplicações principais: Front-end e Back-end.

O Front-end será responsável pela interface de interação com os usuários, disponibilizando telas e funcionalidades de acordo com o perfil autenticado.

O Back-end será responsável pelas regras de negócio, autenticação, validações, gerenciamento das matrículas e comunicação com o banco de dados.

A persistência das informações será realizada no MongoDB Atlas, acessado pelo Back-end por meio do Spring Data MongoDB.

A comunicação entre as aplicações será realizada por meio de uma API REST, utilizando requisições HTTP e dados no formato JSON.

### Componentes principais

**Front-end (React + Vite)**
- Interface de autenticação.
- Painel do aluno.
- Painel do professor.
- Painel da secretaria.
- Telas de gerenciamento acadêmico.
- Telas de realização e consulta de matrículas.

**Back-end (Spring Boot)**
- Controllers: recebem e respondem às requisições HTTP.
- Services: implementam as regras de negócio.
- Repositories: realizam as operações de persistência.
- Models: representam as entidades e documentos do sistema.
- DTOs: transportam os dados entre as camadas.
- Security: controla a autenticação e autorização.

**Banco de Dados (MongoDB Atlas)**
- Armazenamento de usuários.
- Armazenamento de cursos.
- Armazenamento de disciplinas.
- Armazenamento de currículos semestrais.
- Armazenamento de matrículas.

### Diagramas

Os diagramas serão elaborados e atualizados durante o desenvolvimento do projeto.

| Diagrama | Status |
|---|---|
| Diagrama de Casos de Uso | Pendente |
| Diagrama de Classes | Pendente |
| Diagrama de Arquitetura | Pendente |
| Diagrama de Modelo de Dados | Pendente |

---

## 🔧 Instalação e Execução

**Observação:** As instruções abaixo serão complementadas após a criação e configuração dos projetos Back-end e Front-end.

### Pré-requisitos

- Java JDK 25.
- Apache Maven.
- Node.js (versão compatível com o Vite).
- npm.
- Conta no MongoDB Atlas.
- Git.

### 🔑 Variáveis de Ambiente

#### 1. Back-end (Spring Boot)

As seguintes variáveis serão utilizadas para configurar a conexão com o banco de dados e as propriedades da aplicação.

| Variável | Descrição |
|---|---|
| `SERVER_PORT` | Porta de execução do Back-end. |
| `MONGODB_URI` | URI de conexão com o MongoDB Atlas. |
| `MONGODB_DATABASE` | Nome do banco de dados. |
| `JWT_SECRET` | Chave secreta para assinatura dos tokens, caso seja adotada autenticação JWT. |

#### 2. Front-end (React + Vite)

| Variável | Descrição |
|---|---|
| `VITE_API_URL` | Endereço base da API REST do Back-end. |

**Importante:** Arquivos contendo credenciais e informações sensíveis não devem ser enviados ao repositório. As variáveis de ambiente devem ser configuradas localmente.

### 📦 Instalação de Dependências

#### Back-end

```bash
cd backend
mvn clean install
```

#### Front-end

```bash
cd frontend
npm install
```

### ⚡ Como Executar a Aplicação

#### Terminal 1: Back-end

```bash
cd backend
mvn spring-boot:run
```

#### Terminal 2: Front-end

```bash
cd frontend
npm run dev
```

Os endereços de execução serão definidos durante a configuração dos projetos.

---

## 📂 Estrutura de Pastas

Estrutura inicial planejada para o repositório:

```text
sistema-matriculas/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── .../
│   │   │   │       ├── controller/
│   │   │   │       ├── service/
│   │   │   │       ├── repository/
│   │   │   │       ├── model/
│   │   │   │       ├── dto/
│   │   │   │       ├── security/
│   │   │   │       └── config/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── routes/
│   │   └── assets/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── diagramas/
│   └── documentacao/
│
├── .gitignore
└── README.md
```

A estrutura poderá ser modificada conforme as necessidades identificadas durante a implementação.

---

## 🧪 Testes

Serão implementados testes para verificar o funcionamento das principais funcionalidades e garantir que as regras de negócio sejam respeitadas.

### Back-end

- Testes unitários das regras de negócio.
- Testes dos serviços de matrícula.
- Testes de autenticação e autorização.
- Testes de validação dos limites de vagas.
- Testes de confirmação e cancelamento de disciplinas.
- Testes de integração com o MongoDB.

### Front-end

- Testes dos principais componentes.
- Testes de navegação entre páginas.
- Testes dos formulários de autenticação.
- Testes do fluxo de realização de matrículas.

---

## 📖 Documentações Utilizadas

- [Java Documentation](https://docs.oracle.com/en/java/)
- [Spring Boot Documentation](https://docs.spring.io/spring-boot/index.html)
- [Spring Security Documentation](https://docs.spring.io/spring-security/reference/)
- [Spring Data MongoDB Documentation](https://docs.spring.io/spring-data/mongodb/reference/)
- [Apache Maven Documentation](https://maven.apache.org/guides/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)

---

## 👨‍💻 Autores

- **Nome:** Rafael Ferreira Torres Modesto
- **Curso:** Engenharia de Software
- **Instituição:** PUC Minas

---

## 🤝 Contribuição

Contribuições e sugestões são bem-vindas. Para contribuir com o projeto:

1. Faça um fork do repositório.
2. Crie uma branch para sua alteração.
3. Realize as modificações necessárias.
4. Envie um Pull Request para análise.

---

## 📄 Licença

Projeto desenvolvido para fins acadêmicos na disciplina de Desenvolvimento e Integração de Aplicações Web.

A definição de uma licença específica será realizada posteriormente.