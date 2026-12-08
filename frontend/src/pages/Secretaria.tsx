import { useEffect, useState } from "react"
import {
  ApiError,
  listarCursos,
  listarCurriculos,
  listarDisciplinas,
  listarMatriculasPorCurriculo,
  listarUsuarios,
} from "../service/api"
import type { Curriculo, Matricula, Usuario } from "../types"
import { Layout } from "../components/Layout"
import type { NavItem } from "../components/Layout"
import { Icon } from "../components/Icons"
import { Alert, PageHeader, roleLabel } from "../components/Ui"
import { Overview } from "./secretaria/Overview"
import { UsuariosPanel } from "./secretaria/UsuariosPanel"
import { CursosPanel } from "./secretaria/CursosPanel"
import { DisciplinasPanel } from "./secretaria/DisciplinasPanel"
import { CurriculosPanel } from "./secretaria/CurriculosPanel"
import type { DadosSecretaria } from "./secretaria/types"

type Props = {
  user: Usuario
  onLogout: () => void
}

const navItems: NavItem[] = [
  { key: "visao", label: "Visão geral", icon: "grid" },
  { key: "usuarios", label: "Usuários", icon: "users" },
  { key: "cursos", label: "Cursos", icon: "layers" },
  { key: "disciplinas", label: "Disciplinas", icon: "book" },
  { key: "curriculos", label: "Currículos", icon: "calendar" },
]

const dadosIniciais: DadosSecretaria = {
  usuarios: [],
  cursos: [],
  disciplinas: [],
  curriculos: [],
  matriculasPorCurriculo: {},
}

const titulos: Record<string, { titulo: string; subtitulo: string }> = {
  visao: {
    titulo: "Visão geral",
    subtitulo: "Acompanhe usuários, cursos, disciplinas e o andamento das matrículas.",
  },
  usuarios: {
    titulo: "Usuários",
    subtitulo: "Cadastre alunos, professores e acessos da secretaria.",
  },
  cursos: {
    titulo: "Cursos",
    subtitulo: "Mantenha os cursos e a carga de créditos de cada um.",
  },
  disciplinas: {
    titulo: "Disciplinas",
    subtitulo: "Vincule disciplinas aos cursos e defina os professores responsáveis.",
  },
  curriculos: {
    titulo: "Currículos",
    subtitulo: "Gere o currículo de cada semestre e controle o período de matrículas.",
  },
}

export default function Secretaria({ user, onLogout }: Props) {
  const [secao, setSecao] = useState("visao")
  const [dados, setDados] = useState<DadosSecretaria>(dadosIniciais)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  async function recarregar() {
    setCarregando(true)
    try {
      const [usuarios, cursos, disciplinas, curriculos] = await Promise.all([
        listarUsuarios(),
        listarCursos(),
        listarDisciplinas(),
        listarCurriculos(),
      ])

      const entradas = await Promise.all(
        curriculos.map(async (curriculo: Curriculo) => {
          const matriculas = await listarMatriculasPorCurriculo(curriculo.id)
          return [curriculo.id, matriculas] as const
        }),
      )

      setDados({
        usuarios,
        cursos,
        disciplinas,
        curriculos,
        matriculasPorCurriculo: Object.fromEntries(entradas) as Record<string, Matricula[]>,
      })
      setErro("")
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Erro ao carregar os dados.")
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    void recarregar()
  }, [])

  const info = titulos[secao] ?? titulos.visao

  return (
    <Layout user={user} navItems={navItems} active={secao} onNavigate={setSecao} onLogout={onLogout}>
      <div className="page">
        <PageHeader
          title={info.titulo}
          subtitle={info.subtitulo}
          actions={
            <>
              <span className="topbar-role">
                <Icon name="user" size={13} />
                {roleLabel(user.tipo)}
              </span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => void recarregar()}>
                <Icon name="refresh" size={14} />
                Atualizar
              </button>
            </>
          }
        />

        {erro && <Alert kind="error" onClose={() => setErro("")}>{erro}</Alert>}
        {carregando && (
          <div className="loading-bar" aria-label="Carregando">
            <span />
          </div>
        )}

        {secao === "visao" && <Overview dados={dados} onNavigate={setSecao} />}
        {secao === "usuarios" && <UsuariosPanel dados={dados} user={user} recarregar={recarregar} onNavigate={setSecao} />}
        {secao === "cursos" && <CursosPanel dados={dados} user={user} recarregar={recarregar} onNavigate={setSecao} />}
        {secao === "disciplinas" && (
          <DisciplinasPanel dados={dados} user={user} recarregar={recarregar} onNavigate={setSecao} />
        )}
        {secao === "curriculos" && (
          <CurriculosPanel dados={dados} user={user} recarregar={recarregar} onNavigate={setSecao} />
        )}
      </div>
    </Layout>
  )
}
