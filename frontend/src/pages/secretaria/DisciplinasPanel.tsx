import { useState } from "react"
import type { FormEvent } from "react"
import {
  ApiError,
  atualizarDisciplina,
  criarDisciplina,
  deletarDisciplina,
} from "../../service/api"
import type { NovaDisciplina } from "../../types"
import { Icon } from "../../components/Icons"
import { Alert, EmptyState } from "../../components/Ui"
import type { PainelProps } from "./types"

const MAX_ALUNOS = 60

export function DisciplinasPanel({ dados, recarregar }: PainelProps) {
  const [form, setForm] = useState({
    codigo: "",
    nome: "",
    creditos: "",
    cursoId: "",
    professorId: "",
  })
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [salvando, setSalvando] = useState(false)
  const [atualizando, setAtualizando] = useState("")
  const [removendo, setRemovendo] = useState("")
  const [busca, setBusca] = useState("")

  const professores = dados.usuarios.filter((usuario) => usuario.tipo === "PROFESSOR")
  const cursoPorId = new Map(dados.cursos.map((curso) => [curso.id, curso]))
  const professorPorId = new Map(dados.usuarios.map((usuario) => [usuario.id, usuario]))

  const disciplinasFiltradas = dados.disciplinas.filter((disciplina) => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return true
    return (
      disciplina.nome.toLowerCase().includes(termo) ||
      disciplina.codigo.toLowerCase().includes(termo)
    )
  })

  async function handleCriar(event: FormEvent) {
    event.preventDefault()
    setErro("")
    setSucesso("")
    const creditosNumero = Number(form.creditos)

    if (!form.codigo.trim() || !form.nome.trim()) {
      setErro("Informe o código e o nome da disciplina.")
      return
    }
    if (!Number.isFinite(creditosNumero) || creditosNumero <= 0) {
      setErro("Informe uma quantidade de créditos maior que zero.")
      return
    }

    const payload: NovaDisciplina = {
      codigo: form.codigo.trim().toUpperCase(),
      nome: form.nome.trim(),
      creditos: creditosNumero,
    }
    if (form.cursoId) payload.cursoId = form.cursoId
    if (form.professorId) payload.professorId = form.professorId

    setSalvando(true)
    try {
      await criarDisciplina(payload)
      setForm({ codigo: "", nome: "", creditos: "", cursoId: "", professorId: "" })
      setSucesso("Disciplina criada com sucesso.")
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível criar a disciplina.")
    } finally {
      setSalvando(false)
    }
  }

  async function handleProfessor(disciplinaId: string, professorId: string) {
    const disciplina = dados.disciplinas.find((item) => item.id === disciplinaId)
    if (!disciplina) return

    setErro("")
    setSucesso("")
    setAtualizando(disciplinaId)
    try {
      await atualizarDisciplina(disciplinaId, {
        codigo: disciplina.codigo,
        nome: disciplina.nome,
        creditos: disciplina.creditos,
        ativa: disciplina.ativa,
        cursoId: disciplina.cursoId,
        professorId,
      })
      setSucesso("Professor atualizado.")
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível atualizar o professor.")
    } finally {
      setAtualizando("")
    }
  }

  async function handleRemover(id: string, nome: string) {
    if (
      !window.confirm(
        `Remover a disciplina ${nome}? Ela também será desvinculada dos cursos e currículos.`,
      )
    ) {
      return
    }
    setErro("")
    setSucesso("")
    setRemovendo(id)
    try {
      await deletarDisciplina(id)
      setSucesso(`Disciplina ${nome} removida.`)
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível remover a disciplina.")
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
              <h2>Disciplinas</h2>
              <p>Cadastre disciplinas, vincule ao curso e defina o professor responsável.</p>
            </div>
            <div style={{ position: "relative" }}>
              <input
                className="input"
                style={{ paddingLeft: 34, width: 210 }}
                placeholder="Buscar disciplina"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
              />
              <span
                style={{
                  position: "absolute",
                  left: 11,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--muted-light)",
                  display: "flex",
                }}
              >
                <Icon name="search" size={15} />
              </span>
            </div>
          </div>
          <div className="card-body flush" style={{ paddingTop: 14 }}>
            {disciplinasFiltradas.length === 0 ? (
              <EmptyState
                icon="book"
                title="Nenhuma disciplina encontrada"
                description="Crie uma nova disciplina pelo formulário ao lado."
              />
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Disciplina</th>
                      <th>Curso</th>
                      <th>Professor</th>
                      <th>Inscritos</th>
                      <th>Status</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {disciplinasFiltradas.map((disciplina) => {
                      const inscritos = disciplina.matriculaIds.length
                      const curso = disciplina.cursoId ? cursoPorId.get(disciplina.cursoId) : undefined
                      const professor = disciplina.professorId
                        ? professorPorId.get(disciplina.professorId)
                        : undefined
                      return (
                        <tr key={disciplina.id}>
                          <td>
                            <div className="cell-title">{disciplina.nome}</div>
                            <div className="cell-sub">
                              {disciplina.codigo} · {disciplina.creditos} créditos
                            </div>
                          </td>
                          <td className="muted">{curso?.nome ?? "—"}</td>
                          <td>
                            <select
                              className="select select-sm"
                              value={disciplina.professorId ?? ""}
                              onChange={(event) => void handleProfessor(disciplina.id, event.target.value)}
                              disabled={atualizando === disciplina.id}
                              aria-label={`Professor de ${disciplina.nome}`}
                            >
                              <option value="">A definir</option>
                              {professores.map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.nome}
                                </option>
                              ))}
                            </select>
                            {professor && <div className="cell-sub">{professor.departamento ?? "Professor"}</div>}
                          </td>
                          <td>
                            <span className="tag">
                              {inscritos}/{MAX_ALUNOS}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${disciplina.ativa ? "badge-success" : "badge-warning"}`}>
                              {disciplina.ativa ? "Ativa" : "Em análise"}
                            </span>
                          </td>
                          <td>
                            <div className="row-actions">
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => void handleRemover(disciplina.id, disciplina.nome)}
                                disabled={removendo === disciplina.id}
                              >
                                <Icon name="trash" size={13} />
                                {removendo === disciplina.id ? "Removendo..." : "Remover"}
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
              <h2>Nova disciplina</h2>
              <p>Ao vincular um curso, a disciplina entra automaticamente na estrutura dele.</p>
            </div>
          </div>
          <form className="card-body" onSubmit={handleCriar}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="disciplina-codigo">Código</label>
                <input
                  id="disciplina-codigo"
                  className="input"
                  value={form.codigo}
                  onChange={(event) => setForm({ ...form, codigo: event.target.value })}
                  placeholder="ESW301"
                />
              </div>
              <div className="field">
                <label htmlFor="disciplina-creditos">Créditos</label>
                <input
                  id="disciplina-creditos"
                  className="input"
                  type="number"
                  min={1}
                  value={form.creditos}
                  onChange={(event) => setForm({ ...form, creditos: event.target.value })}
                  placeholder="4"
                />
              </div>
              <div className="field span-2">
                <label htmlFor="disciplina-nome">Nome</label>
                <input
                  id="disciplina-nome"
                  className="input"
                  value={form.nome}
                  onChange={(event) => setForm({ ...form, nome: event.target.value })}
                  placeholder="Ex.: Engenharia de Software II"
                />
              </div>
              <div className="field span-2">
                <label htmlFor="disciplina-curso">Curso</label>
                <select
                  id="disciplina-curso"
                  className="select"
                  value={form.cursoId}
                  onChange={(event) => setForm({ ...form, cursoId: event.target.value })}
                >
                  <option value="">Selecione um curso</option>
                  {dados.cursos.map((curso) => (
                    <option key={curso.id} value={curso.id}>
                      {curso.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field span-2">
                <label htmlFor="disciplina-professor">Professor responsável</label>
                <select
                  id="disciplina-professor"
                  className="select"
                  value={form.professorId}
                  onChange={(event) => setForm({ ...form, professorId: event.target.value })}
                >
                  <option value="">Definir depois</option>
                  {professores.map((professor) => (
                    <option key={professor.id} value={professor.id}>
                      {professor.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={salvando}>
              <Icon name="plus" size={15} />
              {salvando ? "Criando disciplina..." : "Criar disciplina"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
