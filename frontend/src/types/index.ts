export type TipoUsuario = "ALUNO" | "PROFESSOR" | "SECRETARIA"

export type Usuario = {
  id: string
  nome: string
  login: string
  tipo: TipoUsuario
  ra?: string
  departamento?: string
}

export type Curso = {
  id: string
  nome: string
  creditos: number
  disciplinaIds: string[]
}

export type Disciplina = {
  id: string
  codigo: string
  nome: string
  creditos: number
  ativa: boolean
  professorId?: string
  cursoId?: string
  curriculoIds: string[]
  matriculaIds: string[]
}

export type Curriculo = {
  id: string
  semestre: string
  secretariaId?: string
  disciplinaIds: string[]
  periodoMatriculaAberto: boolean
}

export type Matricula = {
  id: string
  obrigatoria: boolean
  data: string
  situacao: string
  alunoId: string
  disciplinaId: string
  curriculoId: string
}

export type NovoUsuario = {
  nome: string
  login: string
  senha: string
  tipo: TipoUsuario
  ra?: string
  departamento?: string
}

export type NovaDisciplina = {
  codigo: string
  nome: string
  creditos: number
  cursoId?: string
  professorId?: string
  ativa?: boolean
}

export type NovaMatricula = {
  alunoId: string
  disciplinaId: string
  curriculoId: string
  obrigatoria: boolean
}
