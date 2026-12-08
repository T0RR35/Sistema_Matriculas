import { useState } from "react"
import Login from "./pages/Login"
import Aluno from "./pages/Aluno"
import Professor from "./pages/Professor"
import Secretaria from "./pages/Secretaria"

export default function App() {
  const [user, setUser] = useState<any>(null)

  if (!user) {
    return <Login onLogin={setUser} />
  }

  if (user.tipo === "ALUNO") return <Aluno user={user} />
  if (user.tipo === "PROFESSOR") return <Professor user={user} />
  if (user.tipo === "SECRETARIA") return <Secretaria user={user} />

  return <div style={{ padding: 20 }}>Tipo de usuario desconhecido</div>
}
