import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  strong?: boolean
}

export default function Card({ children, className = '', title, subtitle, strong = false }: CardProps) {
  return (
    <div className={`${strong ? 'glass-strong' : 'glass'} p-6 ${className}`}>
      {title && (
        <div className="mb-4">
          <h3 className="font-display font-semibold text-app-text text-lg">{title}</h3>
          {subtitle && <p className="text-sm text-app-muted mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  )
}
