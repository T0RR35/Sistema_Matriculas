# Sistema de Matriculas Universitarias

Sistema web para informatizar o processo de matriculas (back-end em Spring Boot + MongoDB, front-end em React/Vite).

## Status

Funcional. Back-end REST e front-end React cobrindo os fluxos de secretaria, aluno e professor. A interface prioriza telas simples e funcionais (tabelas e formulários), sem elementos decorativos.

## Tecnologias

- Back-end: Java 25, Spring Boot, Spring Data MongoDB
- Banco: MongoDB (Atlas ou local)
- Front-end: React + Vite + TypeScript

## Estrutura do repositorio

- `SGM/` : back-end (Spring Boot, Maven)
- `frontend/` : front-end (Vite + React + TS)
- `docs/` : diagramas do projeto (casos de uso e classes)
- `.env.example` : modelo de variaveis de ambiente (back-end)
- `frontend/.env.example` : modelo para o front-end

## Documentação

- Diagrama de casos de uso: [`docs/casos_de_uso.png`](docs/casos_de_uso.png)
- Diagrama de classes: [`docs/diagrama_classes.png`](docs/diagrama_classes.png)

### Casos de uso

![Diagrama de casos de uso](docs/casos_de_uso.png)

### Diagrama de classes

![Diagrama de classes](docs/diagrama_classes.png)

## Configuracao (Back-end)

1. Entre na pasta do back-end:
   ```bash
   cd SGM
   ```
2. Configure variaveis de ambiente (veja `.env.example` na raiz):
   - `SERVER_PORT` (ex: 8080)
   - `MONGODB_URI` (string do MongoDB Atlas)
   - `MONGODB_DATABASE` (ex: sgm)
3. Rode:
   ```bash
   mvn spring-boot:run
   ```

## Configuracao (Front-end)

1. Entre na pasta do front-end:
   ```bash
   cd frontend
   ```
2. Instale dependencias:
   ```bash
   npm install
   ```
3. (Opcional) Crie `.env` baseado em `frontend/.env.example`:
   - `VITE_API_URL=http://localhost:8080`
4. Rode:
   ```bash
   npm run dev
   ```

## Contas de demonstração

O seed é criado automaticamente quando o banco está vazio (`DataLoader`). Senhas padrão `123`:

| Perfil | Login | Senha |
| --- | --- | --- |
| Secretaria | `admin` | `123` |
| Aluno | `aluno` | `123` |
| Aluno | `helena` | `123` |
| Professor | `prof` | `123` |

> Se o banco já possuir usuários, o seed não roda novamente. Limpe a base para recarregar os dados de demonstração.

## Requisitos atendidos

- Secretaria gera o currículo de cada semestre e mantém disciplinas, cursos, professores e alunos.
- Curso possui nome, quantidade de créditos e é composto por disciplinas.
- Aluno pode se matricular em até 4 disciplinas obrigatórias e 2 optativas por currículo.
- Durante o período aberto o aluno pode matricular-se e cancelar matrículas anteriores.
- Ao encerrar o período, disciplinas com pelo menos 3 alunos são ativadas; as demais são canceladas.
- Cada disciplina aceita no máximo 60 alunos e as inscrições fecham quando lotar.
- Ao finalizar, o sistema de cobrança é notificado com as disciplinas do semestre.
- Professores consultam os alunos matriculados em cada disciplina.
- Todos os usuários têm senha validada no login (hash BCrypt).

## Endpoints principais (resumo)

- `POST /auth/login` body: `{ "login": "...", "senha": "..." }`
- `GET/POST/PUT/DELETE /usuarios`
- `GET/POST/PUT/DELETE /cursos`
- `GET/POST/PUT/DELETE /disciplinas`
- `GET/POST/PUT/DELETE /curriculos`
- `POST /curriculos/{id}/abrir-periodo`
- `POST /curriculos/{id}/fechar-periodo`
- `POST /curriculos/{id}/encerrar-e-checar` (fecha periodo e ativa/cancela disciplinas: >=3 ativa, <3 inativa)
- `POST /matriculas` body: `{ "alunoId":"...", "disciplinaId":"...", "curriculoId":"...", "obrigatoria": true }`
- `DELETE /matriculas/{id}?curriculoId=...`
- `GET /matriculas/aluno/{alunoId}`
- `GET /matriculas/disciplina/{disciplinaId}`
- `POST /matriculas/finalizar` body: `{ "alunoId":"...", "curriculoId":"..." }` (simula notificacao ao sistema de cobrancas via log)

## Regras implementadas (simples)

- Aluno pode ter ate 4 matriculas obrigatorias e 2 optativas por curriculo (durante periodo aberto).
- Disciplina nao permite mais de 60 matriculas.
- Ao encerrar periodo (`/curriculos/{id}/encerrar-e-checar`), disciplinas com >= 3 matriculas ficam ativas; caso contrario, inativas.
- Login valida senha com hash (BCrypt).

## Observacoes

- Este codigo foi feito de forma simples para atender o enunciado. Pode ser melhorado (validacoes, seguranca, DTOs, tratamento de erros, etc.).
- Configure o MongoDB Atlas no `MONGODB_URI`.

## Autores

- Rafael Ferreira Torres Modesto
