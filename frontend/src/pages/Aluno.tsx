import { useEffect, useMemo, useState } from "react"
import {
  ApiError,
  cancelarMatricula,
  finalizarMatriculas,
  listarCurriculos,
  listarDisciplinas,
  listarMatriculasPorCurriculo,
  listarUsuarios,
  matricular,
} from "../service/api"
import type { Curriculo, Disciplina, Matricula, Usuario } from "../types"
import { Layout } from "../components/Layout"
import type { NavItem } from "../components/Layout"
import { Icon } from "../components/Icons"
import { Alert, EmptyState, PageHeader, formatDateTime, roleLabel } from "../components/Ui"

type Props = {
  user: Usuario
  onLogout: () => void
}

const navItems: NavItem[] = [
  { key: "matricula", label: "Nova matrícula", icon: "book" },
  { key: "minhas", label: "Minhas matrículas", icon: "check" },
]

const MAX_OBRIGATORIAS = 4
const MAX_OPTATIVAS = 2
const MAX_ALUNOS = 60

export default function Aluno({ user, onLogout }: Props) {
  const [secao, setSecao] = useState("matricula")
  const [curriculos, setCurriculos] = useState<Curriculo[]>([])
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([])
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [curriculoId, setCurriculoId] = useState("")
  const [matriculas, setMatriculas] = useState<Matricula[]>([])
  const [busca, setBusca] = useState("")
  const [carregando, setCarregando] = useState(true)
  const [acaoEmAndamento, setAcaoEmAndamento] = useState("")
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")

  const curriculo = curriculos.find((item) => item.id === curriculoId)
  const periodoAberto = Boolean(curriculo?.periodoMatriculaAberto)

  const minhasMatriculas = useMemo(
    () => matriculas.filter((matricula) => matricula.alunoId === user.id),
    [matriculas, user.id],
  )
  const obrigatorias = minhasMatriculas.filter((matricula) => matricula.obrigatoria).length
  const optativas = minhasMatriculas.filter((matricula) => !matricula.obrigatoria).length

  const creditos = minhasMatriculas.reduce((total, matricula) => {
    const disciplina = disciplinas.find((item) => item.id === matricula.disciplinaId)
    return total + (disciplina?.creditos ?? 0)
  }, 0)

  const professores = useMemo(
    () => new Map(usuarios.map((usuario) => [usuario.id, usuario])),
    [usuarios],
  )

  const disciplinasDoCurriculo = useMemo(() => {
    if (!curriculo) return []
    const termo = busca.trim().toLowerCase()
    return curriculo.disciplinaIds
      .map((id) => disciplinas.find((disciplina) => disciplina.id === id))
      .filter((disciplina): disciplina is Disciplina => Boolean(disciplina))
      .filter((disciplina) => {
        if (!termo) return true
        return (
          disciplina.nome.toLowerCase().includes(termo) ||
          disciplina.codigo.toLowerCase().includes(termo)
        )
      })
      .sort((a, b) => a.nome.localeCompare(b.nome))
  }, [curriculo, disciplinas, busca])

  useEffect(() => {
    let ativo = true

    async function carregarBase() {
      setCarregando(true)
      try {
        const [listaCurriculos, listaDisciplinas, listaUsuarios] = await Promise.all([
          listarCurriculos(),
          listarDisciplinas(),
          listarUsuarios(),
        ])
        if (!ativo) return
        setCurriculos(listaCurriculos)
        setDisciplinas(listaDisciplinas)
        setUsuarios(listaUsuarios)
        const inicial =
          listaCurriculos.find((item) => item.periodoMatriculaAberto)?.id ?? listaCurriculos[0]?.id ?? ""
        setCurriculoId((atual) => atual || inicial)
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
  }, [])

  useEffect(() => {
    let ativo = true
    if (!curriculoId) {
      setMatriculas([])
      return
    }

    async function carregarMatriculas() {
      try {
        const lista = await listarMatriculasPorCurriculo(curriculoId)
        if (ativo) setMatriculas(lista)
      } catch (error) {
        if (ativo) setErro(error instanceof ApiError ? error.message : "Erro ao carregar matrículas.")
      }
    }

    void carregarMatriculas()
    return () => {
      ativo = false
    }
  }, [curriculoId])

  async function recarregarMatriculas() {
    if (!curriculoId) return
    setMatriculas(await listarMatriculasPorCurriculo(curriculoId))
  }

  async function handleMatricular(disciplina: Disciplina, obrigatoria: boolean) {
    if (!curriculo) return
    setErro("")
    setSucesso("")
    setAcaoEmAndamento(`${disciplina.id}-${obrigatoria ? "obrigatoria" : "optativa"}`)
    try {
      await matricular({
        alunoId: user.id,
        disciplinaId: disciplina.id,
        curriculoId: curriculo.id,
        obrigatoria,
      })
      await recarregarMatriculas()
      setSucesso(`${disciplina.nome} matriculada como ${obrigatoria ? "obrigatória" : "optativa"}.`)
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível concluir a matrícula.")
    } finally {
      setAcaoEmAndamento("")
    }
  }

  async function handleCancelar(matricula: Matricula, disciplina?: Disciplina) {
    if (!curriculo) return
    if (!window.confirm(`Cancelar a matrícula em ${disciplina?.nome ?? "esta disciplina"}?`)) return

    setErro("")
    setSucesso("")
    setAcaoEmAndamento(matricula.id)
    try {
      await cancelarMatricula(matricula.id, curriculo.id)
      await recarregarMatriculas()
      setSucesso("Matrícula cancelada.")
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível cancelar a matrícula.")
    } finally {
      setAcaoEmAndamento("")
    }
  }

  async function handleFinalizar() {
    if (!curriculo) return
    setErro("")
    setSucesso("")
    setAcaoEmAndamento("finalizar")
    try {
      setSucesso(await finalizarMatriculas(user.id, curriculo.id))
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível notificar a cobrança.")
    } finally {
      setAcaoEmAndamento("")
    }
  }

  function trocarCurriculo(id: string) {
    setCurriculoId(id)
    setErro("")
    setSucesso("")
    setBusca("")
  }

  function ocupacao(disciplinaId: string) {
    return matriculas.filter((matricula) => matricula.disciplinaId === disciplinaId).length
  }

  return (
    <Layout user={user} navItems={navItems} active={secao} onNavigate={setSecao} onLogout={onLogout}>
      <div className="page">
        <PageHeader
          title="Minha matrícula"
          subtitle={`${user.nome}${user.ra ? ` · RA ${user.ra}` : ""}`}
          actions={
            <>
              <span className="topbar-role">{roleLabel(user.tipo)}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => void recarregarMatriculas()}>
                <Icon name="refresh" size={14} />
                Atualizar
              </button>
            </>
          }
        />

        {erro && <Alert kind="error" onClose={() => setErro("")}>{erro}</Alert>}
        {sucesso && <Alert kind="success" onClose={() => setSucesso("")}>{sucesso}</Alert>}

        <div className="semester-bar">
          <div className="semester-bar__info">
            <div>
              <strong>Semestre</strong>
              <span>{curriculo ? `${curriculo.disciplinaIds.length} disciplinas ofertadas` : "Nenhum currículo"}</span>
            </div>
          </div>
          <div className="semester-bar__control">
            <select
              className="select"
              value={curriculoId}
              onChange={(event) => trocarCurriculo(event.target.value)}
              aria-label="Selecionar currículo"
            >
              {curriculos.length === 0 && <option value="">Nenhum currículo</option>}
              {curriculos.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.semestre} {item.periodoMatriculaAberto ? "· aberto" : "· fechado"}
                </option>
              ))}
            </select>
            <span className={`badge ${periodoAberto ? "badge-success" : "badge-warning"}`}>
              {periodoAberto ? "Período aberto" : "Período fechado"}
            </span>
          </div>
        </div>

        <div className="summary">
          <div className="summary-item">
            <span>Obrigatórias</span>
            <strong>{obrigatorias} / {MAX_OBRIGATORIAS}</strong>
          </div>
          <div className="summary-item">
            <span>Optativas</span>
            <strong>{optativas} / {MAX_OPTATIVAS}</strong>
          </div>
          <div className="summary-item">
            <span>Créditos</span>
            <strong>{creditos}</strong>
          </div>
          <div className="summary-item">
            <span>Disciplinas</span>
            <strong>{minhasMatriculas.length}</strong>
          </div>
        </div>

        {carregando ? (
          <div className="loading-bar" aria-label="Carregando">
            <span />
          </div>
        ) : secao === "matricula" ? (
          <div className="card">
            <div className="card-head">
              <div>
                <h2>Disciplinas de {curriculo?.semestre ?? "—"}</h2>
                <p>
                  {periodoAberto
                    ? `Até ${MAX_OBRIGATORIAS} obrigatórias e ${MAX_OPTATIVAS} optativas.`
                    : "O período está fechado para novas matrículas."}
                </p>
              </div>
              <input
                className="input"
                style={{ maxWidth: 220 }}
                placeholder="Buscar disciplina"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
              />
            </div>
            <div className="card-body flush" style={{ paddingTop: 14 }}>
              {!curriculo ? (
                <EmptyState
                  icon="calendar"
                  title="Nenhum currículo disponível"
                  description="A secretaria ainda não gerou um currículo."
                />
              ) : disciplinasDoCurriculo.length === 0 ? (
                <EmptyState
                  icon="book"
                  title="Nenhuma disciplina encontrada"
                  description="Ajuste a busca ou aguarde a secretaria vincular disciplinas."
                />
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Código</th>
                        <th>Disciplina</th>
                        <th>Créditos</th>
                        <th>Professor</th>
                        <th>Vagas</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {disciplinasDoCurriculo.map((disciplina) => {
                        const inscritos = ocupacao(disciplina.id)
                        const matriculado = minhasMatriculas.find(
                          (matricula) => matricula.disciplinaId === disciplina.id,
                        )
                        const lotada = inscritos >= MAX_ALUNOS
                        const professor = disciplina.professorId
                          ? professores.get(disciplina.professorId)
                          : undefined
                        const bloqueado = !periodoAberto || Boolean(matriculado) || lotada

                        return (
                          <tr key={disciplina.id}>
                            <td className="mono">{disciplina.codigo}</td>
                            <td>
                              <div className="cell-title">{disciplina.nome}</div>
                              <div className="cell-sub">
                                {matriculado
                                  ? `Matriculada como ${matriculado.obrigatoria ? "obrigatória" : "optativa"}`
                                  : disciplina.ativa
                                    ? "Disciplina ativa"
                                    : "Aguardando ativação"}
                              </div>
                            </td>
                            <td>{disciplina.creditos}</td>
                            <td className="muted">{professor?.nome ?? "A definir"}</td>
                            <td>
                              <span className={`badge ${lotada ? "badge-danger" : "badge-info"}`}>
                                {inscritos}/{MAX_ALUNOS}
                              </span>
                            </td>
                            <td>
                              <div className="row-actions">
                                {matriculado ? (
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-sm"
                                    onClick={() => void handleCancelar(matriculado, disciplina)}
                                    disabled={!periodoAberto || acaoEmAndamento === matriculado.id}
                                  >
                                    {acaoEmAndamento === matriculado.id ? "Cancelando..." : "Cancelar"}
                                  </button>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      onClick={() => void handleMatricular(disciplina, true)}
                                      disabled={bloqueado || obrigatorias >= MAX_OBRIGATORIAS}
                                      title={
                                        obrigatorias >= MAX_OBRIGATORIAS
                                          ? "Limite de 4 obrigatórias atingido"
                                          : undefined
                                      }
                                    >
                                      Obrigatória
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-ghost btn-sm"
                                      onClick={() => void handleMatricular(disciplina, false)}
                                      disabled={bloqueado || optativas >= MAX_OPTATIVAS}
                                      title={
                                        optativas >= MAX_OPTATIVAS
                                          ? "Limite de 2 optativas atingido"
                                          : undefined
                                      }
                                    >
                                      Optativa
                                    </button>
                                  </>
                                )}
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
                <h2>Minhas matrículas</h2>
                <p>Você pode cancelar enquanto o período estiver aberto.</p>
              </div>
              <span className="badge badge-brand">{minhasMatriculas.length} disciplina(s)</span>
            </div>

            <div className="card-body flush" style={{ paddingTop: 14 }}>
              {minhasMatriculas.length === 0 ? (
                <EmptyState
                  icon="book"
                  title="Nenhuma matrícula realizada"
                  description="Escolha suas disciplinas na aba “Nova matrícula”."
                  action={
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setSecao("matricula")}>
                      Escolher disciplinas
                    </button>
                  }
                />
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Disciplina</th>
                        <th>Tipo</th>
                        <th>Professor</th>
                        <th>Data</th>
                        <th>Status</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {minhasMatriculas.map((matricula) => {
                        const disciplina = disciplinas.find((item) => item.id === matricula.disciplinaId)
                        const professor = disciplina?.professorId
                          ? professores.get(disciplina.professorId)
                          : undefined
                        return (
                          <tr key={matricula.id}>
                            <td>
                              <div className="cell-title">{disciplina?.nome ?? "Disciplina"}</div>
                              <div className="cell-sub">
                                {disciplina?.codigo ?? "—"} · {disciplina?.creditos ?? 0} créditos
                              </div>
                            </td>
                            <td>
                              <span className={`badge ${matricula.obrigatoria ? "badge-brand" : "badge-info"}`}>
                                {matricula.obrigatoria ? "Obrigatória" : "Optativa"}
                              </span>
                            </td>
                            <td className="muted">{professor?.nome ?? "A definir"}</td>
                            <td className="muted">{formatDateTime(matricula.data)}</td>
                            <td>
                              <span className={`badge ${disciplina?.ativa ? "badge-success" : "badge-warning"}`}>
                                {disciplina?.ativa ? "Ativa" : "Aguardando"}
                              </span>
                            </td>
                            <td>
                              <div className="row-actions">
                                <button
                                  type="button"
                                  className="btn btn-danger btn-sm"
                                  onClick={() => void handleCancelar(matricula, disciplina)}
                                  disabled={!periodoAberto || acaoEmAndamento === matricula.id}
                                >
                                  {acaoEmAndamento === matricula.id ? "Cancelando..." : "Cancelar"}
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

            <div className="card-footer" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
              <span className="muted small">
                A notificação de cobrança considera as disciplinas deste semestre.
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => void handleFinalizar()}
                disabled={minhasMatriculas.length === 0 || acaoEmAndamento === "finalizar"}
              >
                <Icon name="card" size={14} />
                {acaoEmAndamento === "finalizar" ? "Notificando..." : "Finalizar e notificar cobrança"}
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
