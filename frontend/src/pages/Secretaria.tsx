import { useEffect, useState } from "react"
import { listarUsuarios, criarUsuario, listarCursos, criarCurso, listarDisciplinas, criarDisciplina, listarCurriculos, criarCurriculo, abrirPeriodoCurriculo, fecharPeriodoCurriculo, encerrarEChecarCurriculo } from "../service/api"

export default function Secretaria({ user }: { user: any }) {
  const [usuarios, setUsuarios] = useState<any[]>([])
  const [cursos, setCursos] = useState<any[]>([])
  const [disciplinas, setDisciplinas] = useState<any[]>([])
  const [curriculos, setCurriculos] = useState<any[]>([])
  const [msg, setMsg] = useState("")

  const [nomeUser, setNomeUser] = useState("")
  const [loginUser, setLoginUser] = useState("")
  const [senhaUser, setSenhaUser] = useState("")
  const [tipoUser, setTipoUser] = useState("ALUNO")

  useEffect(() => {
    carregar()
  }, [])

  async function carregar() {
    setUsuarios(await listarUsuarios())
    setCursos(await listarCursos())
    setDisciplinas(await listarDisciplinas())
    setCurriculos(await listarCurriculos())
  }

  async function addUsuario() {
    await criarUsuario({ nome: nomeUser, login: loginUser, senha: senhaUser, tipo: tipoUser })
    setMsg("Usuario criado")
    carregar()
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Secretaria: {user?.nome}</h2>
      <div>
        <h3>Criar Usuario</h3>
        <input placeholder="nome" value={nomeUser} onChange={(e) => setNomeUser(e.target.value)} />
        <input placeholder="login" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} />
        <input placeholder="senha" value={senhaUser} onChange={(e) => setSenhaUser(e.target.value)} />
        <select value={tipoUser} onChange={(e) => setTipoUser(e.target.value)}>
          <option value="ALUNO">ALUNO</option>
          <option value="PROFESSOR">PROFESSOR</option>
          <option value="SECRETARIA">SECRETARIA</option>
        </select>
        <button onClick={addUsuario}>Criar</button>
      </div>
      <div>
        <h3>Curriculos</h3>
        {curriculos.map((c: any) => (
          <div key={c.id}>
            {c.semestre} - aberto: {String(c.periodoMatriculaAberto)}
            <button onClick={async () => { await abrirPeriodoCurriculo(c.id); carregar() }}>Abrir</button>
            <button onClick={async () => { await fecharPeriodoCurriculo(c.id); carregar() }}>Fechar</button>
            <button onClick={async () => { await encerrarEChecarCurriculo(c.id); setMsg("Encerrado e checado"); carregar() }}>Encerrar e Checar</button>
          </div>
        ))}
      </div>
      <p>{msg}</p>
    </div>
  )
}
