import { useState } from "react"
import type { FormEvent } from "react"
import { ApiError, login } from "../service/api"
import { Icon } from "../components/Icons"
import { Alert } from "../components/Ui"
import type { Usuario } from "../types"

type Props = {
  onLogin: (user: Usuario) => void
}

const contasDemo = [
  { perfil: "Secretaria", login: "admin", senha: "123" },
  { perfil: "Aluno", login: "aluno", senha: "123" },
  { perfil: "Professor", login: "prof", senha: "123" },
]

export default function Login({ onLogin }: Props) {
  const [loginValue, setLoginValue] = useState("")
  const [senha, setSenha] = useState("")
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [erro, setErro] = useState("")
  const [carregando, setCarregando] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setErro("")

    if (!loginValue.trim() || !senha) {
      setErro("Informe o login e a senha.")
      return
    }

    setCarregando(true)
    try {
      onLogin(await login(loginValue.trim(), senha))
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível entrar.")
    } finally {
      setCarregando(false)
    }
  }

  function preencherDemo(conta: (typeof contasDemo)[number]) {
    setLoginValue(conta.login)
    setSenha(conta.senha)
    setErro("")
  }

  return (
    <div className="login-page">
      <div className="login-panel">
        <div className="login-card">
          <div className="login-brand">
            <div className="brand-mark">
              <Icon name="cap" size={22} />
            </div>
            <div>
              <strong>SGM</strong>
              <span>Sistema de Matrículas</span>
            </div>
          </div>

          <div className="login-card__header">
            <h2>Entrar</h2>
            <p>Use seu login e senha institucionais.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {erro && <Alert kind="error">{erro}</Alert>}

            <div className="field">
              <label htmlFor="login">Login</label>
              <input
                id="login"
                className="input"
                value={loginValue}
                onChange={(event) => setLoginValue(event.target.value)}
                autoComplete="username"
                autoFocus
              />
            </div>

            <div className="field">
              <label htmlFor="senha">Senha</label>
              <div className="password-row">
                <input
                  id="senha"
                  className="input"
                  type={mostrarSenha ? "text" : "password"}
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setMostrarSenha((valor) => !valor)}
                  aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                >
                  <Icon name={mostrarSenha ? "eyeOff" : "eye"} size={17} />
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={carregando}>
              {carregando ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <div className="login-demo">
            <div className="login-demo__title">Contas de demonstração</div>
            <div className="demo-chips">
              {contasDemo.map((conta) => (
                <button
                  key={conta.login}
                  type="button"
                  className="demo-chip"
                  onClick={() => preencherDemo(conta)}
                >
                  {conta.perfil}
                  <span>{conta.login} / {conta.senha}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
