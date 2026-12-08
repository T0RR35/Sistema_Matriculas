import { useState } from "react"
import type { FormEvent } from "react"
import {
  ApiError,
  abrirPeriodoCurriculo,
  criarCurriculo,
  deletarCurriculo,
  encerrarEChecarCurriculo,
  fecharPeriodoCurriculo,
} from "../../service/api"
import { Icon } from "../../components/Icons"
import { Alert, EmptyState } from "../../components/Ui"
import { contarPorDisciplina, type PainelProps } from "./types"

export function CurriculosPanel({ dados, user, recarregar }: PainelProps) {
  const [semestre, setSemestre] = useState("")
  const [selecionadas, setSelecionadas] = useState<string[]>([])
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [salvando, setSalvando] = useState(false)
  const [acaoId, setAcaoId] = useState("")

  const disciplinaPorId = new Map(dados.disciplinas.map((disciplina) => [disciplina.id, disciplina]))

  function alternarDisciplina(id: string) {
    setSelecionadas((atuais) =>
      atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id],
    )
  }

  async function handleCriar(event: FormEvent) {
    event.preventDefault()
    setErro("")
    setSucesso("")

    if (!semestre.trim()) {
      setErro("Informe o semestre, por exemplo 2026.2.")
      return
    }
    if (selecionadas.length === 0) {
      setErro("Selecione ao menos uma disciplina para o currículo.")
      return
    }
    if (dados.curriculos.some((curriculo) => curriculo.semestre === semestre.trim())) {
      setErro("Já existe um currículo para este semestre.")
      return
    }

    setSalvando(true)
    try {
      await criarCurriculo({
        semestre: semestre.trim(),
        secretariaId: user.id,
        disciplinaIds: selecionadas,
      })
      setSemestre("")
      setSelecionadas([])
      setSucesso("Currículo criado com sucesso.")
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível criar o currículo.")
    } finally {
      setSalvando(false)
    }
  }

  async function executarAcao(
    id: string,
    acao: "abrir" | "fechar" | "encerrar" | "deletar",
    semestreCurriculo: string,
  ) {
    if (acao === "encerrar") {
      const confirmar = window.confirm(
        `Encerrar o período de ${semestreCurriculo} e definir as disciplinas ativas? Disciplinas com menos de 3 alunos serão canceladas.`,
      )
      if (!confirmar) return
    }
    if (acao === "deletar" && !window.confirm(`Remover o currículo ${semestreCurriculo}?`)) {
      return
    }

    setErro("")
    setSucesso("")
    setAcaoId(`${id}-${acao}`)
    try {
      if (acao === "abrir") await abrirPeriodoCurriculo(id)
      if (acao === "fechar") await fecharPeriodoCurriculo(id)
      if (acao === "encerrar") await encerrarEChecarCurriculo(id)
      if (acao === "deletar") await deletarCurriculo(id)

      const mensagens = {
        abrir: "Período de matrículas aberto.",
        fechar: "Período de matrículas fechado.",
        encerrar: "Período encerrado. Disciplinas ativadas ou canceladas conforme a quantidade de alunos.",
        deletar: "Currículo removido.",
      }
      setSucesso(mensagens[acao])
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível concluir a ação.")
    } finally {
      setAcaoId("")
    }
  }

  return (
    <div className="stack">
      {erro && <Alert kind="error" onClose={() => setErro("")}>{erro}</Alert>}
      {sucesso && <Alert kind="success" onClose={() => setSucesso("")}>{sucesso}</Alert>}

      <div className="grid-sidebar">
        <div className="stack">
          {dados.curriculos.length === 0 ? (
            <div className="card">
              <EmptyState
                icon="calendar"
                title="Nenhum currículo cadastrado"
                description="Crie um currículo para um semestre e vincule as disciplinas que serão ofertadas."
              />
            </div>
          ) : (
            dados.curriculos
              .slice()
              .sort((a, b) => b.semestre.localeCompare(a.semestre))
              .map((curriculo) => {
                const matriculas = dados.matriculasPorCurriculo[curriculo.id] ?? []
                const contagem = contarPorDisciplina(matriculas)
                return (
                  <section className="card" key={curriculo.id}>
                    <div className="card-head">
                      <div>
                        <h2>{curriculo.semestre}</h2>
                        <p>
                          {curriculo.disciplinaIds.length} disciplina(s) · {matriculas.length} matrícula(s)
                        </p>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                        <span
                          className={`badge ${
                            curriculo.periodoMatriculaAberto ? "badge-success" : "badge-warning"
                          }`}
                        >
                          {curriculo.periodoMatriculaAberto ? "Período aberto" : "Período fechado"}
                        </span>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() =>
                            void executarAcao(
                              curriculo.id,
                              curriculo.periodoMatriculaAberto ? "fechar" : "abrir",
                              curriculo.semestre,
                            )
                          }
                          disabled={Boolean(acaoId)}
                        >
                          {curriculo.periodoMatriculaAberto ? "Fechar" : "Abrir"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => void executarAcao(curriculo.id, "encerrar", curriculo.semestre)}
                          disabled={Boolean(acaoId)}
                        >
                          Encerrar e checar
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => void executarAcao(curriculo.id, "deletar", curriculo.semestre)}
                          disabled={Boolean(acaoId)}
                        >
                          <Icon name="trash" size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="card-body">
                      {curriculo.disciplinaIds.length === 0 ? (
                        <p className="muted small">Nenhuma disciplina vinculada.</p>
                      ) : (
                        <div className="table-wrap">
                          <table className="data-table">
                            <thead>
                              <tr>
                                <th>Disciplina</th>
                                <th>Inscritos</th>
                                <th>Mínimo</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {curriculo.disciplinaIds.map((disciplinaId) => {
                                const disciplina = disciplinaPorId.get(disciplinaId)
                                if (!disciplina) return null
                                const inscritos = contagem[disciplinaId] ?? 0
                                const ativa = inscritos >= 3
                                return (
                                  <tr key={disciplinaId}>
                                    <td>
                                      <div className="cell-title">{disciplina.nome}</div>
                                      <div className="cell-sub">{disciplina.codigo}</div>
                                    </td>
                                    <td>{inscritos}</td>
                                    <td>3</td>
                                    <td>
                                      <span className={`badge ${ativa ? "badge-success" : "badge-warning"}`}>
                                        {ativa ? "Será ativada" : "Aguardando alunos"}
                                      </span>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </section>
                )
              })
          )}
        </div>

        <div className="card">
          <div className="card-head">
            <div>
              <h2>Novo currículo</h2>
              <p>Defina o semestre e as disciplinas que farão parte dele.</p>
            </div>
          </div>
          <form className="card-body" onSubmit={handleCriar}>
            <div className="field">
              <label htmlFor="curriculo-semestre">Semestre</label>
              <input
                id="curriculo-semestre"
                className="input"
                value={semestre}
                onChange={(event) => setSemestre(event.target.value)}
                placeholder="2026.2"
              />
            </div>

            <fieldset className="fieldset" style={{ marginTop: 14 }}>
              <legend>Disciplinas ofertadas</legend>
              {dados.disciplinas.length === 0 ? (
                <p className="muted small">Cadastre disciplinas antes de criar um currículo.</p>
              ) : (
                <div className="check-list">
                  {dados.disciplinas.map((disciplina) => (
                    <label className="check-pill" key={disciplina.id}>
                      <input
                        type="checkbox"
                        checked={selecionadas.includes(disciplina.id)}
                        onChange={() => alternarDisciplina(disciplina.id)}
                      />
                      {disciplina.codigo} · {disciplina.nome}
                    </label>
                  ))}
                </div>
              )}
            </fieldset>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              style={{ marginTop: 16 }}
              disabled={salvando || dados.disciplinas.length === 0}
            >
              <Icon name="plus" size={15} />
              {salvando ? "Criando currículo..." : "Criar currículo"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
