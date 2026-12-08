# Sistema de Matriculas Universitarias

Sistema web para informatizar o processo de matriculas (back-end em Spring Boot + MongoDB, front-end em React/Vite).

## Status

Em desenvolvimento. Back-end inicial implementado (API REST). Front-end ainda basico.

## Tecnologias

- Back-end: Java 25, Spring Boot, Spring Data MongoDB
- Banco: MongoDB (Atlas ou local)
- Front-end: React + Vite + TypeScript

## Estrutura do repositorio

- `SGM/` : back-end (Spring Boot, Maven)
- `frontend/` : front-end (Vite)
- `.env.example` : modelo de variaveis de ambiente

## Configuracao (Back-end)

1. Entre na pasta do back-end:
   ```bash
   cd SGM
   ```

2. Crie um arquivo `.env` (ou configure variaveis de ambiente) baseado em `.env.example` na raiz do repo:
   - `SERVER_PORT` (ex: 8080)
   - `MONGODB_URI` (string do MongoDB Atlas)
   - `MONGODB_DATABASE` (ex: sgm)

   Exemplo (PowerShell):
   ```powershell
   $env:SERVER_PORT="8080"
   $env:MONGODB_URI="mongodb+srv://USER:SENHA@CLUSTER.mongodb.net/?retryWrites=true&w=majority"
   $env:MONGODB_DATABASE="sgm"
   ```

3. Rode o back-end:
   ```bash
   mvn spring-boot:run
   ```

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
