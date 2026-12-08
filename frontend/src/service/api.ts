import type {
  Curriculo,
  Curso,
  Disciplina,
  Matricula,
  NovaDisciplina,
  NovaMatricula,
  NovoUsuario,
  Usuario,
} from "../types"

const API = ((import.meta.env.VITE_API_URL as string) || "http://localhost:8080").replace(/\/$/, "")

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(API + path, init)
  } catch {
    throw new ApiError("Não foi possível conectar ao servidor. Verifique se o back-end está rodando.", 0)
  }

  const raw = await response.text()

  if (!response.ok) {
    let message = raw.trim() || `Erro ${response.status} ao processar a solicitação.`
    try {
      const parsed = JSON.parse(raw)
      message = parsed.message ?? parsed.error ?? message
    } catch {
      // A resposta de erro pode ser texto puro.
    }
    throw new ApiError(message, response.status)
  }

  if (!raw) return undefined as T
  try {
    return JSON.parse(raw) as T
  } catch {
    return raw as unknown as T
  }
}

function jsonInit(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }
}

export function login(login: string, senha: string): Promise<Usuario> {
  return request<Usuario>("/auth/login", jsonInit("POST", { login, senha }))
}

export function listarUsuarios(): Promise<Usuario[]> {
  return request<Usuario[]>("/usuarios")
}

export function criarUsuario(data: NovoUsuario): Promise<Usuario> {
  return request<Usuario>("/usuarios", jsonInit("POST", data))
}

export function atualizarUsuario(id: string, data: Partial<NovoUsuario>): Promise<Usuario> {
  return request<Usuario>(`/usuarios/${id}`, jsonInit("PUT", data))
}

export function deletarUsuario(id: string): Promise<void> {
  return request<void>(`/usuarios/${id}`, { method: "DELETE" })
}

export function listarCursos(): Promise<Curso[]> {
  return request<Curso[]>("/cursos")
}

export function criarCurso(data: { nome: string; creditos: number }): Promise<Curso> {
  return request<Curso>("/cursos", jsonInit("POST", data))
}

export function atualizarCurso(id: string, data: Partial<Curso>): Promise<Curso> {
  return request<Curso>(`/cursos/${id}`, jsonInit("PUT", data))
}

export function deletarCurso(id: string): Promise<void> {
  return request<void>(`/cursos/${id}`, { method: "DELETE" })
}

export function listarDisciplinas(): Promise<Disciplina[]> {
  return request<Disciplina[]>("/disciplinas")
}

export function criarDisciplina(data: NovaDisciplina): Promise<Disciplina> {
  return request<Disciplina>("/disciplinas", jsonInit("POST", data))
}

export function atualizarDisciplina(id: string, data: Partial<NovaDisciplina>): Promise<Disciplina> {
  return request<Disciplina>(`/disciplinas/${id}`, jsonInit("PUT", data))
}

export function deletarDisciplina(id: string): Promise<void> {
  return request<void>(`/disciplinas/${id}`, { method: "DELETE" })
}

export function listarCurriculos(): Promise<Curriculo[]> {
  return request<Curriculo[]>("/curriculos")
}

export function criarCurriculo(data: {
  semestre: string
  secretariaId?: string
  disciplinaIds: string[]
}): Promise<Curriculo> {
  return request<Curriculo>("/curriculos", jsonInit("POST", data))
}

export function atualizarCurriculo(id: string, data: Partial<Curriculo>): Promise<Curriculo> {
  return request<Curriculo>(`/curriculos/${id}`, jsonInit("PUT", data))
}

export function deletarCurriculo(id: string): Promise<void> {
  return request<void>(`/curriculos/${id}`, { method: "DELETE" })
}

export function abrirPeriodoCurriculo(id: string): Promise<Curriculo> {
  return request<Curriculo>(`/curriculos/${id}/abrir-periodo`, { method: "POST" })
}

export function fecharPeriodoCurriculo(id: string): Promise<Curriculo> {
  return request<Curriculo>(`/curriculos/${id}/fechar-periodo`, { method: "POST" })
}

export function encerrarEChecarCurriculo(id: string): Promise<void> {
  return request<void>(`/curriculos/${id}/encerrar-e-checar`, { method: "POST" })
}

export function matricular(data: NovaMatricula): Promise<Matricula> {
  return request<Matricula>("/matriculas", jsonInit("POST", data))
}

export function cancelarMatricula(id: string, curriculoId: string): Promise<void> {
  return request<void>(`/matriculas/${id}?curriculoId=${encodeURIComponent(curriculoId)}`, {
    method: "DELETE",
  })
}

export function listarMatriculasPorAluno(alunoId: string, curriculoId?: string): Promise<Matricula[]> {
  const query = curriculoId ? `?curriculoId=${encodeURIComponent(curriculoId)}` : ""
  return request<Matricula[]>(`/matriculas/aluno/${alunoId}${query}`)
}

export function listarMatriculasPorCurriculo(curriculoId: string): Promise<Matricula[]> {
  return request<Matricula[]>(`/matriculas/curriculo/${curriculoId}`)
}

export function listarMatriculasPorDisciplina(disciplinaId: string): Promise<Matricula[]> {
  return request<Matricula[]>(`/matriculas/disciplina/${disciplinaId}`)
}

export function finalizarMatriculas(alunoId: string, curriculoId: string): Promise<string> {
  return request<string>("/matriculas/finalizar", jsonInit("POST", { alunoId, curriculoId }))
}
