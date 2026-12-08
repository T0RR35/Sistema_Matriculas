import type { ReactNode } from "react"
import type { Usuario } from "../types"
import { Icon, type IconName } from "./Icons"
import { initials, roleLabel } from "./Ui"

export type NavItem = {
  key: string
  label: string
  icon: IconName
}

type Props = {
  user: Usuario
  navItems: NavItem[]
  active: string
  onNavigate: (key: string) => void
  onLogout: () => void
  children: ReactNode
}

export function Layout({ user, navItems, active, onNavigate, onLogout, children }: Props) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">
            <Icon name="cap" size={23} />
          </div>
          <div>
            <strong>SGM</strong>
            <span>Matrículas universitárias</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`nav-item ${active === item.key ? "active" : ""}`}
              onClick={() => onNavigate(item.key)}
            >
              <Icon name={item.icon} size={16} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="avatar">{initials(user.nome)}</div>
          <div className="sidebar-user__info">
            <strong>{user.nome}</strong>
            <span>{roleLabel(user.tipo)}</span>
          </div>
          <button type="button" className="icon-button" onClick={onLogout} title="Sair" aria-label="Sair">
            <Icon name="logout" size={17} />
          </button>
        </div>
      </aside>

      <main className="main">{children}</main>
    </div>
  )
}
