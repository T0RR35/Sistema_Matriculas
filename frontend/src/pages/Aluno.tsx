import { useEffect, useState } from "react"
import { listarCurriculos, listarDisciplinas, matricular, listarMatriculasPorAluno, finalizarMatriculas } from "../service/api"

export default function Aluno({ user }: { user: any }) {
  const [curriculos, setCurriculos] = useState<any[]>([])
  const [disciplinas, setDisciplinas] = useState<any[]>([])
  const [matriculas, setMatriculas] = useState<any[]>([])
  const [curriculoId, setCurriculoId] = useState("")
  const [disciplinaId, setDisciplinaId] = useState("")
  const [obrigatoria, setObrigatoria] = useState(true)
  const [msg, setMsg] = useState("")

  useEffect(() => {
    listarCurriculos().then(setCurriculos)
    listarDisciplinas().then(setDisciplinas)
    if (user?.id) listarMatriculasPorAluno(user.id).then(setMatriculas)
  }, [])

  async function fazerMatricula() {
    const res = await matricular({ alunoId: user.id, disciplinaId, curriculoId, obrigatoria })
    if (res && res.id) {
      setMsg("Matriculado")
      listarMatriculasPorAluno(user.id).then(setMatriculas)
    } else {
      setMsg("Erro ao matricular")
    }
  }

  async function finalizar() {
    await finalizarMatriculas(user.id, curriculoId)
    setMsg("Finalizado (notificacao enviada no log do backend)")
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Aluno: {user?.nome}</h2>
      <div>
        <h3>Matricular</h3>
        <div>
          <label>Curriculo: </label>
          <select value={curriculoId} onChange={(e) => setCurriculoId(e.target.value)}>
            <option value="">Selecione</option>
            {curriculos.map((c: any) => <option key={c.id} value={c.id}>{c.semestre}</option>)}
          </select>
        </div>
        <div>
          <label>Disciplina: </label>
          <select value={disciplinaId} onChange={(e) => setDisciplinaId(e.target.value)}>
            <option value="">Selecione</option>
            {disciplinas.map((d: any) => <option key={d.id} value={d.id}>{d.nome}</option>)}
          </select>
        </div>
        <div>
          <label>Obrigatoria: </label>
          <input type="checkbox" checked={obrigatoria} onChange={(e) => setObrigatoria(e.target.checked)} />
        </div>
        <button onClick={fazerMatricula}>Matricular</button>
        <button onClick={finalizar}>Finalizar Matriculas (notificar cobranca)</button>
      </div>
      <div>
        <h3>Minhas Matriculas</h3>
        <ul>
          {matriculas.map((m: any) => <li key={m.id}>{m.disciplinaId} - {m.obrigatoria ? "Obrigatoria" : "Optativa"}</li>)}
        </ul>
      </div>
      <p>{msg}</p>
    </div>
  )
}
