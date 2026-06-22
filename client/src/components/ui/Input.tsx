import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: ReactNode
  suffix?: ReactNode
}

export default function Input({ label, error, icon, suffix, className = '', ...rest }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-app-muted">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
            {icon}
          </span>
        )}
        <input
          className={['input-field', error ? 'border-danger' : '', className].filter(Boolean).join(' ')}
          style={{
            paddingLeft:  icon   ? 44  : undefined,
            paddingRight: suffix ? 44  : undefined,
          }}
          {...rest}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}
