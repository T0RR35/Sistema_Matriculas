import type { Curriculo, Curso, Disciplina, Matricula, Usuario } from "../../types"

export type DadosSecretaria = {
  usuarios: Usuario[]
  cursos: Curso[]
  disciplinas: Disciplina[]
  curriculos: Curriculo[]
  matriculasPorCurriculo: Record<string, Matricula[]>
}

export type PainelProps = {
  dados: DadosSecretaria
  user: Usuario
  recarregar: () => Promise<void>
  onNavigate: (key: string) => void
}

export function contarPorDisciplina(matriculas: Matricula[]) {
  return matriculas.reduce<Record<string, number>>((contagem, matricula) => {
    contagem[matricula.disciplinaId] = (contagem[matricula.disciplinaId] ?? 0) + 1
    return contagem
  }, {})
}
