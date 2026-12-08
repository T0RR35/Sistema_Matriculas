import { useState } from "react"
import type { FormEvent } from "react"
import { ApiError, criarCurso, deletarCurso } from "../../service/api"
import { Icon } from "../../components/Icons"
import { Alert, EmptyState } from "../../components/Ui"
import type { PainelProps } from "./types"

export function CursosPanel({ dados, recarregar }: PainelProps) {
  const [nome, setNome] = useState("")
  const [creditos, setCreditos] = useState("")
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [salvando, setSalvando] = useState(false)
  const [removendo, setRemovendo] = useState("")

  async function handleCriar(event: FormEvent) {
    event.preventDefault()
    setErro("")
    setSucesso("")
    const creditosNumero = Number(creditos)

    if (!nome.trim()) {
      setErro("Informe o nome do curso.")
      return
    }
    if (!Number.isFinite(creditosNumero) || creditosNumero <= 0) {
      setErro("Informe uma quantidade de créditos maior que zero.")
      return
    }

    setSalvando(true)
    try {
      await criarCurso({ nome: nome.trim(), creditos: creditosNumero })
      setNome("")
      setCreditos("")
      setSucesso("Curso criado com sucesso.")
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível criar o curso.")
    } finally {
      setSalvando(false)
    }
  }

  async function handleRemover(id: string, nomeCurso: string) {
    const vinculadas = dados.disciplinas.filter((disciplina) => disciplina.cursoId === id)
    if (vinculadas.length > 0) {
      setErro(
        `O curso ${nomeCurso} possui ${vinculadas.length} disciplina(s) vinculada(s). Realoque ou remova essas disciplinas antes.`,
      )
      return
    }
    if (!window.confirm(`Remover o curso ${nomeCurso}?`)) return

    setErro("")
    setSucesso("")
    setRemovendo(id)
    try {
      await deletarCurso(id)
      setSucesso(`Curso ${nomeCurso} removido.`)
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível remover o curso.")
    } finally {
      setRemovendo("")
    }
  }

  return (
    <div className="stack">
      {erro && <Alert kind="error" onClose={() => setErro("")}>{erro}</Alert>}
      {sucesso && <Alert kind="success" onClose={() => setSucesso("")}>{sucesso}</Alert>}

      <div className="grid-sidebar">
        <div className="card">
          <div className="card-head">
            <div>
              <h2>Cursos da universidade</h2>
              <p>Cada curso tem nome, carga de créditos e é constituído por disciplinas.</p>
            </div>
            <span className="badge badge-brand">{dados.cursos.length} curso(s)</span>
          </div>
          <div className="card-body flush" style={{ paddingTop: 14 }}>
            {dados.cursos.length === 0 ? (
              <EmptyState
                icon="layers"
                title="Nenhum curso cadastrado"
                description="Crie o primeiro curso no formulário ao lado."
              />
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Curso</th>
                      <th>Créditos</th>
                      <th>Disciplinas</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {dados.cursos.map((curso) => {
                      const vinculadas = dados.disciplinas.filter(
                        (disciplina) => disciplina.cursoId === curso.id,
                      )
                      return (
                        <tr key={curso.id}>
                          <td>
                            <div className="cell-title">{curso.nome}</div>
                            <div className="cell-sub">{curso.disciplinaIds.length} vínculo(s) no currículo</div>
                          </td>
                          <td>
                            <span className="tag">{curso.creditos} créditos</span>
                          </td>
                          <td>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, maxWidth: 380 }}>
                              {vinculadas.length === 0 ? (
                                <span className="muted small">Nenhuma disciplina vinculada</span>
                              ) : (
                                vinculadas.slice(0, 4).map((disciplina) => (
                                  <span className="tag" key={disciplina.id}>
                                    {disciplina.codigo}
                                  </span>
                                ))
                              )}
                              {vinculadas.length > 4 && (
                                <span className="tag">+{vinculadas.length - 4}</span>
                              )}
                            </div>
                          </td>
                          <td>
                            <div className="row-actions">
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => void handleRemover(curso.id, curso.nome)}
                                disabled={removendo === curso.id}
                              >
                                <Icon name="trash" size={13} />
                                {removendo === curso.id ? "Removendo..." : "Remover"}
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

        <div className="card card-soft">
          <div className="card-head">
            <div>
              <h2>Novo curso</h2>
              <p>Depois de criar o curso, vincule disciplinas na aba de disciplinas.</p>
            </div>
          </div>
          <form className="card-body" onSubmit={handleCriar}>
            <div className="form-grid">
              <div className="field span-2">
                <label htmlFor="curso-nome">Nome do curso</label>
                <input
                  id="curso-nome"
                  className="input"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  placeholder="Ex.: Sistemas de Informação"
                />
              </div>
              <div className="field span-2">
                <label htmlFor="curso-creditos">Créditos totais</label>
                <input
                  id="curso-creditos"
                  className="input"
                  type="number"
                  min={1}
                  value={creditos}
                  onChange={(event) => setCreditos(event.target.value)}
                  placeholder="Ex.: 240"
                />
                <span className="field-hint">Carga total exigida para conclusão do curso.</span>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={salvando}>
              <Icon name="plus" size={15} />
              {salvando ? "Criando curso..." : "Criar curso"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
