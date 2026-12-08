import type { ReactNode } from "react"
import { Icon, type IconName } from "./Icons"

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle?: string
  actions?: ReactNode
}) {
  return (
    <header className="page-header">
      <div className="page-header__text">
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  )
}

export type AlertKind = "success" | "error" | "info" | "warning"

export function Alert({
  kind = "info",
  children,
  onClose,
}: {
  kind?: AlertKind
  children: ReactNode
  onClose?: () => void
}) {
  const icon: IconName = kind === "success" ? "check" : kind === "error" ? "alert" : "info"
  return (
    <div className={`alert alert-${kind}`} role={kind === "error" ? "alert" : "status"}>
      <Icon name={icon} size={15} />
      <div style={{ flex: 1 }}>{children}</div>
      {onClose && (
        <button
          type="button"
          className="icon-button"
          onClick={onClose}
          aria-label="Fechar"
          style={{ color: "inherit", width: 22, height: 22 }}
        >
          <Icon name="close" size={13} />
        </button>
      )}
    </div>
  )
}

export function EmptyState({
  icon = "book",
  title,
  description,
  action,
}: {
  icon?: IconName
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <Icon name={icon} size={20} />
      </div>
      <strong>{title}</strong>
      {description && <p>{description}</p>}
      {action}
    </div>
  )
}

export function initials(name?: string) {
  if (!name) return "?"
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

export function roleLabel(tipo?: string) {
  if (tipo === "ALUNO") return "Aluno"
  if (tipo === "PROFESSOR") return "Professor"
  if (tipo === "SECRETARIA") return "Secretaria"
  return tipo ?? "Usuário"
}

export function formatDateTime(value?: string) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}
