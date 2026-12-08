import { useState } from "react"
import { login } from "../service/api"

type Props = {
  onLogin: (user: any) => void
}

export default function Login({ onLogin }: Props) {
  const [loginValue, setLoginValue] = useState("")
  const [senha, setSenha] = useState("")
  const [msg, setMsg] = useState("")

  async function handleSubmit(e: any) {
    e.preventDefault()
    const user = await login(loginValue, senha)
    if (user && user.id) {
      onLogin(user)
    } else {
      setMsg("Login invalido")
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Login: </label>
          <input value={loginValue} onChange={(e) => setLoginValue(e.target.value)} />
        </div>
        <div>
          <label>Senha: </label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        <button type="submit">Entrar</button>
      </form>
      <p>{msg}</p>
    </div>
  )
}
