import { useEffect, useState } from "react"
import { listarDisciplinas, listarMatriculasPorAluno } from "../service/api"

export default function Professor({ user }: { user: any }) {
  const [disciplinas, setDisciplinas] = useState<any[]>([])

  useEffect(() => {
    listarDisciplinas().then((todas: any[]) => {
      const minhas = todas.filter((d: any) => d.professorId === user?.id)
      setDisciplinas(minhas)
    })
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h2>Professor: {user?.nome}</h2>
      <h3>Minhas Disciplinas</h3>
      <ul>
        {disciplinas.map((d: any) => <li key={d.id}>{d.nome} (id: {d.id})</li>)}
      </ul>
    </div>
  )
}
