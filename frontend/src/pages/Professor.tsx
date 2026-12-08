import { useEffect, useMemo, useState } from "react"
import {
  ApiError,
  listarCursos,
  listarDisciplinas,
  listarMatriculasPorDisciplina,
  listarUsuarios,
} from "../service/api"
import type { Curso, Disciplina, Matricula, Usuario } from "../types"
import { Layout } from "../components/Layout"
import type { NavItem } from "../components/Layout"
import { Icon } from "../components/Icons"
import { Alert, EmptyState, PageHeader, formatDateTime, roleLabel } from "../components/Ui"

type Props = {
  user: Usuario
  onLogout: () => void
}

const navItems: NavItem[] = [
  { key: "disciplinas", label: "Minhas disciplinas", icon: "book" },
  { key: "alunos", label: "Alunos matriculados", icon: "users" },
]

export default function Professor({ user, onLogout }: Props) {
  const [secao, setSecao] = useState("disciplinas")
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([])
  const [cursos, setCursos] = useState<Curso[]>([])
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [selecionadaId, setSelecionadaId] = useState("")
  const [matriculas, setMatriculas] = useState<Matricula[]>([])
  const [busca, setBusca] = useState("")
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  const minhasDisciplinas = useMemo(
    () =>
      disciplinas
        .filter((disciplina) => disciplina.professorId === user.id)
        .sort((a, b) => a.nome.localeCompare(b.nome)),
    [disciplinas, user.id],
  )

  const selecionada = minhasDisciplinas.find((disciplina) => disciplina.id === selecionadaId)

  const alunosPorId = useMemo(
    () => new Map(usuarios.map((usuario) => [usuario.id, usuario])),
    [usuarios],
  )
  const cursoPorId = useMemo(() => new Map(cursos.map((curso) => [curso.id, curso])), [cursos])

  useEffect(() => {
    let ativo = true

    async function carregarBase() {
      setCarregando(true)
      try {
        const [listaDisciplinas, listaUsuarios, listaCursos] = await Promise.all([
          listarDisciplinas(),
          listarUsuarios(),
          listarCursos(),
        ])
        if (!ativo) return
        setDisciplinas(listaDisciplinas)
        setUsuarios(listaUsuarios)
        setCursos(listaCursos)
        const minhas = listaDisciplinas.filter((disciplina) => disciplina.professorId === user.id)
        setSelecionadaId((atual) => atual || minhas[0]?.id || "")
      } catch (error) {
        if (ativo) setErro(error instanceof ApiError ? error.message : "Erro ao carregar os dados.")
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    void carregarBase()
    return () => {
      ativo = false
    }
  }, [user.id])

  useEffect(() => {
    let ativo = true
    if (!selecionadaId) {
      setMatriculas([])
      return
    }

    async function carregarAlunos() {
      try {
        const lista = await listarMatriculasPorDisciplina(selecionadaId)
        if (ativo) setMatriculas(lista)
      } catch (error) {
        if (ativo) setErro(error instanceof ApiError ? error.message : "Erro ao carregar os alunos.")
      }
    }

    void carregarAlunos()
    return () => {
      ativo = false
    }
  }, [selecionadaId])

  const alunosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return matriculas
    return matriculas.filter((matricula) => {
      const aluno = alunosPorId.get(matricula.alunoId)
      return (
        aluno?.nome.toLowerCase().includes(termo) ||
        aluno?.ra?.toLowerCase().includes(termo) ||
        aluno?.login.toLowerCase().includes(termo)
      )
    })
  }, [matriculas, busca, alunosPorId])

  function abrirAlunos(disciplinaId: string) {
    setSelecionadaId(disciplinaId)
    setSecao("alunos")
    setBusca("")
  }

  return (
    <Layout user={user} navItems={navItems} active={secao} onNavigate={setSecao} onLogout={onLogout}>
      <div className="page">
        <PageHeader
          title="Área do professor"
          subtitle={`${user.nome}${user.departamento ? ` · ${user.departamento}` : ""}`}
          actions={
            <>
              <span className="topbar-role">{roleLabel(user.tipo)}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.location.reload()}>
                <Icon name="refresh" size={14} />
                Atualizar
              </button>
            </>
          }
        />

        {erro && <Alert kind="error" onClose={() => setErro("")}>{erro}</Alert>}

        {carregando ? (
          <div className="loading-bar" aria-label="Carregando">
            <span />
          </div>
        ) : secao === "disciplinas" ? (
          <div className="card">
            <div className="card-head">
              <div>
                <h2>Minhas disciplinas</h2>
                <p>Selecione uma disciplina para consultar os alunos matriculados.</p>
              </div>
              <span className="badge badge-brand">{minhasDisciplinas.length} disciplina(s)</span>
            </div>
            <div className="card-body flush" style={{ paddingTop: 14 }}>
              {minhasDisciplinas.length === 0 ? (
                <EmptyState
                  icon="book"
                  title="Nenhuma disciplina atribuída"
                  description="A secretaria ainda não vinculou disciplinas ao seu perfil."
                />
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Código</th>
                        <th>Disciplina</th>
                        <th>Curso</th>
                        <th>Créditos</th>
                        <th>Alunos</th>
                        <th>Status</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {minhasDisciplinas.map((disciplina) => {
                        const curso = disciplina.cursoId ? cursoPorId.get(disciplina.cursoId) : undefined
                        return (
                          <tr key={disciplina.id}>
                            <td className="mono">{disciplina.codigo}</td>
                            <td>
                              <div className="cell-title">{disciplina.nome}</div>
                            </td>
                            <td className="muted">{curso?.nome ?? "—"}</td>
                            <td>{disciplina.creditos}</td>
                            <td>{disciplina.matriculaIds.length}</td>
                            <td>
                              <span className={`badge ${disciplina.ativa ? "badge-success" : "badge-warning"}`}>
                                {disciplina.ativa ? "Ativa" : "Aguardando"}
                              </span>
                            </td>
                            <td>
                              <div className="row-actions">
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => abrirAlunos(disciplina.id)}
                                >
                                  Ver alunos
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
        ) : (
          <div className="card">
            <div className="card-head">
              <div>
                <h2>Alunos matriculados</h2>
                <p>{selecionada ? `${selecionada.codigo} · ${selecionada.nome}` : "Selecione uma disciplina."}</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <select
                  className="select"
                  style={{ minWidth: 220 }}
                  value={selecionadaId}
                  onChange={(event) => setSelecionadaId(event.target.value)}
                  aria-label="Selecionar disciplina"
                >
                  {minhasDisciplinas.length === 0 && <option value="">Nenhuma disciplina</option>}
                  {minhasDisciplinas.map((disciplina) => (
                    <option key={disciplina.id} value={disciplina.id}>
                      {disciplina.codigo} · {disciplina.nome}
                    </option>
                  ))}
                </select>
                <input
                  className="input"
                  style={{ maxWidth: 200 }}
                  placeholder="Buscar aluno ou RA"
                  value={busca}
                  onChange={(event) => setBusca(event.target.value)}
                />
              </div>
            </div>
            <div className="card-body flush" style={{ paddingTop: 14 }}>
              {matriculas.length === 0 ? (
                <EmptyState
                  icon="users"
                  title="Nenhum aluno matriculado"
                  description="Ainda não há matrículas nesta disciplina."
                />
              ) : alunosFiltrados.length === 0 ? (
                <EmptyState icon="search" title="Nenhum aluno encontrado" description="Tente outro nome ou RA." />
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Aluno</th>
                        <th>RA / login</th>
                        <th>Tipo</th>
                        <th>Data da matrícula</th>
                        <th>Situação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alunosFiltrados.map((matricula) => {
                        const aluno = alunosPorId.get(matricula.alunoId)
                        return (
                          <tr key={matricula.id}>
                            <td>
                              <div className="cell-title">{aluno?.nome ?? "Aluno não encontrado"}</div>
                            </td>
                            <td>
                              <div className="cell-title mono">{aluno?.ra ?? "—"}</div>
                              <div className="cell-sub">{aluno?.login ?? "—"}</div>
                            </td>
                            <td>
                              <span className={`badge ${matricula.obrigatoria ? "badge-brand" : "badge-info"}`}>
                                {matricula.obrigatoria ? "Obrigatória" : "Optativa"}
                              </span>
                            </td>
                            <td className="muted">{formatDateTime(matricula.data)}</td>
                            <td>
                              <span className="badge badge-success">{matricula.situacao || "ATIVA"}</span>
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
        )}
      </div>
    </Layout>
  )
}
