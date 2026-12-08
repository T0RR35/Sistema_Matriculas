const API = (import.meta.env.VITE_API_URL as string) || "http://localhost:8080"

export async function login(login: string, senha: string) {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ login, senha })
  })
  return res.json()
}

export async function listarUsuarios() {
  const res = await fetch(API + "/usuarios")
  return res.json()
}

export async function criarUsuario(data: any) {
  const res = await fetch(API + "/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  return res.json()
}

export async function listarCursos() {
  const res = await fetch(API + "/cursos")
  return res.json()
}

export async function criarCurso(data: any) {
  const res = await fetch(API + "/cursos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  return res.json()
}

export async function listarDisciplinas() {
  const res = await fetch(API + "/disciplinas")
  return res.json()
}

export async function criarDisciplina(data: any) {
  const res = await fetch(API + "/disciplinas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  return res.json()
}

export async function listarCurriculos() {
  const res = await fetch(API + "/curriculos")
  return res.json()
}

export async function criarCurriculo(data: any) {
  const res = await fetch(API + "/curriculos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  return res.json()
}

export async function abrirPeriodoCurriculo(id: string) {
  const res = await fetch(API + "/curriculos/" + id + "/abrir-periodo", { method: "POST" })
  return res.json()
}

export async function fecharPeriodoCurriculo(id: string) {
  const res = await fetch(API + "/curriculos/" + id + "/fechar-periodo", { method: "POST" })
  return res.json()
}

export async function encerrarEChecarCurriculo(id: string) {
  const res = await fetch(API + "/curriculos/" + id + "/encerrar-e-checar", { method: "POST" })
  return res.text()
}

export async function matricular(data: any) {
  const res = await fetch(API + "/matriculas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  return res.json()
}

export async function listarMatriculasPorAluno(alunoId: string) {
  const res = await fetch(API + "/matriculas/aluno/" + alunoId)
  return res.json()
}

export async function finalizarMatriculas(alunoId: string, curriculoId: string) {
  const res = await fetch(API + "/matriculas/finalizar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ alunoId, curriculoId })
  })
  return res.text()
}