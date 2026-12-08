import { useState } from "react"
import Login from "./pages/Login"
import Aluno from "./pages/Aluno"
import Professor from "./pages/Professor"
import Secretaria from "./pages/Secretaria"
import type { Usuario } from "./types"

const STORAGE_KEY = "sgm.sessao"

function lerUsuarioSalvo(): Usuario | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Usuario) : null
  } catch {
    return null
  }
}

export default function App() {
  const [user, setUser] = useState<Usuario | null>(lerUsuarioSalvo)

  function entrar(usuario: Usuario) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(usuario))
    setUser(usuario)
  }

  function sair() {
    sessionStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  if (!user) {
    return <Login onLogin={entrar} />
  }

  if (user.tipo === "ALUNO") return <Aluno user={user} onLogout={sair} />
  if (user.tipo === "PROFESSOR") return <Professor user={user} onLogout={sair} />
  if (user.tipo === "SECRETARIA") return <Secretaria user={user} onLogout={sair} />

  return (
    <div className="login-page" style={{ gridTemplateColumns: "1fr" }}>
      <div className="login-panel">
        <div className="card" style={{ maxWidth: 420 }}>
          <div className="card-body" style={{ textAlign: "center" }}>
            <h2 style={{ marginBottom: 8 }}>Tipo de usuário desconhecido</h2>
            <p className="muted" style={{ marginBottom: 18 }}>
              O perfil <strong>{user.tipo}</strong> não está configurado no sistema.
            </p>
            <button type="button" className="btn btn-primary" onClick={sair}>
              Voltar ao login
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
