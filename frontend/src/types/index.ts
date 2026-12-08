export type Usuario = {
  id?: string
  nome?: string
  login?: string
  senha?: string
  tipo?: string
  ra?: string
  departamento?: string
}

export type Curso = {
  id?: string
  nome?: string
  creditos?: number
  disciplinaIds?: string[]
}

export type Disciplina = {
  id?: string
  codigo?: string
  nome?: string
  creditos?: number
  ativa?: boolean
  professorId?: string
  cursoId?: string
  matriculaIds?: string[]
}

export type Curriculo = {
  id?: string
  semestre?: string
  secretariaId?: string
  disciplinaIds?: string[]
  periodoMatriculaAberto?: boolean
}

export type Matricula = {
  id?: string
  obrigatoria?: boolean
  data?: string
  situacao?: string
  alunoId?: string
  disciplinaId?: string
}