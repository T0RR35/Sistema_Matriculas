import { useState } from "react"
import type { FormEvent } from "react"
import { ApiError, criarUsuario, deletarUsuario } from "../../service/api"
import type { NovoUsuario, TipoUsuario } from "../../types"
import { Icon } from "../../components/Icons"
import { Alert, EmptyState, initials, roleLabel } from "../../components/Ui"
import type { PainelProps } from "./types"

const formInicial = {
  nome: "",
  login: "",
  senha: "",
  tipo: "ALUNO" as TipoUsuario,
  ra: "",
  departamento: "",
}

export function UsuariosPanel({ dados, recarregar }: PainelProps) {
  const [form, setForm] = useState(formInicial)
  const [busca, setBusca] = useState("")
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [salvando, setSalvando] = useState(false)
  const [removendo, setRemovendo] = useState("")

  const usuariosFiltrados = dados.usuarios.filter((usuario) => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return true
    return (
      usuario.nome.toLowerCase().includes(termo) ||
      usuario.login.toLowerCase().includes(termo) ||
      (usuario.ra ?? "").toLowerCase().includes(termo) ||
      (usuario.departamento ?? "").toLowerCase().includes(termo)
    )
  })

  async function handleCriar(event: FormEvent) {
    event.preventDefault()
    setErro("")
    setSucesso("")

    if (!form.nome.trim() || !form.login.trim() || !form.senha.trim()) {
      setErro("Preencha nome, login e senha.")
      return
    }

    const payload: NovoUsuario = {
      nome: form.nome.trim(),
      login: form.login.trim(),
      senha: form.senha,
      tipo: form.tipo,
    }
    if (form.tipo === "ALUNO" && form.ra.trim()) payload.ra = form.ra.trim()
    if (form.tipo === "PROFESSOR" && form.departamento.trim()) payload.departamento = form.departamento.trim()

    setSalvando(true)
    try {
      await criarUsuario(payload)
      setForm(formInicial)
      setSucesso(`Usuário ${payload.nome} criado com sucesso.`)
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível criar o usuário.")
    } finally {
      setSalvando(false)
    }
  }

  async function handleRemover(id: string, nome: string) {
    if (!window.confirm(`Remover o usuário ${nome}? Essa ação não pode ser desfeita.`)) return
    setErro("")
    setSucesso("")
    setRemovendo(id)
    try {
      await deletarUsuario(id)
      setSucesso(`Usuário ${nome} removido.`)
      await recarregar()
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível remover o usuário.")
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
              <h2>Usuários do sistema</h2>
              <p>Alunos, professores e equipe da secretaria com acesso por login e senha.</p>
            </div>
            <div style={{ position: "relative" }}>
              <input
                className="input"
                style={{ paddingLeft: 34, width: 220 }}
                placeholder="Buscar usuário"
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
            {usuariosFiltrados.length === 0 ? (
              <EmptyState
                icon="users"
                title="Nenhum usuário encontrado"
                description="Cadastre um novo usuário pelo formulário ao lado."
              />
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Usuário</th>
                      <th>Perfil</th>
                      <th>Identificação</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {usuariosFiltrados.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div className="avatar" style={{ width: 34, height: 34, fontSize: 11 }}>
                              {initials(usuario.nome)}
                            </div>
                            <div>
                              <div className="cell-title">{usuario.nome}</div>
                              <div className="cell-sub">@{usuario.login}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              usuario.tipo === "SECRETARIA"
                                ? "badge-brand"
                                : usuario.tipo === "PROFESSOR"
                                  ? "badge-info"
                                  : "badge-success"
                            }`}
                          >
                            {roleLabel(usuario.tipo)}
                          </span>
                        </td>
                        <td className="muted">
                          {usuario.ra ? `RA ${usuario.ra}` : usuario.departamento ?? "—"}
                        </td>
                        <td>
                          <div className="row-actions">
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => void handleRemover(usuario.id, usuario.nome)}
                              disabled={removendo === usuario.id}
                            >
                              <Icon name="trash" size={13} />
                              {removendo === usuario.id ? "Removendo..." : "Remover"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="card card-soft">
          <div className="card-head">
            <div>
              <h2>Novo usuário</h2>
              <p>O login deve ser único e a senha é armazenada com hash seguro.</p>
            </div>
          </div>
          <form className="card-body" onSubmit={handleCriar}>
            <div className="form-grid">
              <div className="field span-2">
                <label htmlFor="usuario-nome">Nome completo</label>
                <input
                  id="usuario-nome"
                  className="input"
                  value={form.nome}
                  onChange={(event) => setForm({ ...form, nome: event.target.value })}
                  placeholder="Ex.: Maria Oliveira"
                />
              </div>
              <div className="field">
                <label htmlFor="usuario-login">Login</label>
                <input
                  id="usuario-login"
                  className="input"
                  value={form.login}
                  onChange={(event) => setForm({ ...form, login: event.target.value })}
                  placeholder="maria.oliveira"
                  autoComplete="off"
                />
              </div>
              <div className="field">
                <label htmlFor="usuario-senha">Senha inicial</label>
                <input
                  id="usuario-senha"
                  className="input"
                  type="password"
                  value={form.senha}
                  onChange={(event) => setForm({ ...form, senha: event.target.value })}
                  placeholder="Mínimo de 3 caracteres"
                  autoComplete="new-password"
                />
              </div>
              <div className="field span-2">
                <label htmlFor="usuario-tipo">Perfil de acesso</label>
                <select
                  id="usuario-tipo"
                  className="select"
                  value={form.tipo}
                  onChange={(event) => setForm({ ...form, tipo: event.target.value as TipoUsuario })}
                >
                  <option value="ALUNO">Aluno</option>
                  <option value="PROFESSOR">Professor</option>
                  <option value="SECRETARIA">Secretaria</option>
                </select>
              </div>

              {form.tipo === "ALUNO" && (
                <div className="field span-2">
                  <label htmlFor="usuario-ra">Registro Acadêmico (RA)</label>
                  <input
                    id="usuario-ra"
                    className="input"
                    value={form.ra}
                    onChange={(event) => setForm({ ...form, ra: event.target.value })}
                    placeholder="Ex.: 2026010"
                  />
                </div>
              )}

              {form.tipo === "PROFESSOR" && (
                <div className="field span-2">
                  <label htmlFor="usuario-departamento">Departamento</label>
                  <input
                    id="usuario-departamento"
                    className="input"
                    value={form.departamento}
                    onChange={(event) => setForm({ ...form, departamento: event.target.value })}
                    placeholder="Ex.: Computação"
                  />
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={salvando}>
              <Icon name="plus" size={15} />
              {salvando ? "Criando usuário..." : "Criar usuário"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
