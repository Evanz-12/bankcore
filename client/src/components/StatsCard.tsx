import type { LucideIcon } from 'lucide-react'

type Color = 'brand' | 'success' | 'danger'

interface StatsCardProps {
  title: string
  value: string
  icon: LucideIcon
  color: Color
}

const colorMap: Record<Color, { text: string; bg: string }> = {
  brand:   { text: 'text-brand',   bg: 'bg-brand/10'   },
  success: { text: 'text-success', bg: 'bg-success/10' },
  danger:  { text: 'text-danger',  bg: 'bg-danger/10'  },
}

export default function StatsCard({ title, value, icon: Icon, color }: StatsCardProps) {
  const { text, bg } = colorMap[color]

  return (
    <div className="glass p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-app-muted text-sm mb-2">{title}</p>
          <p className={`font-display font-semibold text-2xl ${text}`}>{value}</p>
        </div>
        <div className={`${bg} ${text} p-2.5 rounded-xl`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  )
}
