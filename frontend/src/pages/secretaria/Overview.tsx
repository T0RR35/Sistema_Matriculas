import { Icon } from "../../components/Icons"
import { EmptyState } from "../../components/Ui"
import type { DadosSecretaria } from "./types"

export function Overview({
  dados,
  onNavigate,
}: {
  dados: DadosSecretaria
  onNavigate: (key: string) => void
}) {
  const alunos = dados.usuarios.filter((usuario) => usuario.tipo === "ALUNO").length
  const professores = dados.usuarios.filter((usuario) => usuario.tipo === "PROFESSOR").length

  return (
    <div className="stack">
      <div className="summary">
        <div className="summary-item">
          <span>Usuários</span>
          <strong>{dados.usuarios.length}</strong>
        </div>
        <div className="summary-item">
          <span>Alunos</span>
          <strong>{alunos}</strong>
        </div>
        <div className="summary-item">
          <span>Professores</span>
          <strong>{professores}</strong>
        </div>
        <div className="summary-item">
          <span>Cursos</span>
          <strong>{dados.cursos.length}</strong>
        </div>
        <div className="summary-item">
          <span>Disciplinas</span>
          <strong>{dados.disciplinas.length}</strong>
        </div>
        <div className="summary-item">
          <span>Currículos</span>
          <strong>{dados.curriculos.length}</strong>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <div>
            <h2>Currículos por semestre</h2>
            <p>Matrículas registradas em cada currículo.</p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate("curriculos")}>
            Gerenciar currículos
            <Icon name="arrowRight" size={14} />
          </button>
        </div>
        <div className="card-body flush" style={{ paddingTop: 14 }}>
          {dados.curriculos.length === 0 ? (
            <EmptyState
              icon="calendar"
              title="Nenhum currículo cadastrado"
              description="Crie o primeiro currículo do semestre."
              action={
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate("curriculos")}>
                  Criar currículo
                </button>
              }
            />
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Semestre</th>
                    <th>Disciplinas</th>
                    <th>Matrículas</th>
                    <th>Período</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {dados.curriculos
                    .slice()
                    .sort((a, b) => b.semestre.localeCompare(a.semestre))
                    .map((curriculo) => {
                      const matriculas = dados.matriculasPorCurriculo[curriculo.id] ?? []
                      return (
                        <tr key={curriculo.id}>
                          <td>
                            <div className="cell-title">{curriculo.semestre}</div>
                          </td>
                          <td>{curriculo.disciplinaIds.length}</td>
                          <td>{matriculas.length}</td>
                          <td>
                            <span
                              className={`badge ${
                                curriculo.periodoMatriculaAberto ? "badge-success" : "badge-warning"
                              }`}
                            >
                              {curriculo.periodoMatriculaAberto ? "Aberto" : "Fechado"}
                            </span>
                          </td>
                          <td>
                            <div className="row-actions">
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => onNavigate("curriculos")}
                              >
                                Abrir
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
