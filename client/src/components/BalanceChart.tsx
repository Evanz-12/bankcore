import {
  AreaChart, Area, XAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, type TooltipProps,
} from 'recharts'

interface ChartPoint { date: string; balance: number }
interface BalanceChartProps { data: ChartPoint[] }

function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'rgba(15,13,31,0.9)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 12,
      padding: '8px 12px',
    }}>
      <p className="text-app-text text-sm font-semibold">
        ₦{payload[0].value?.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
      </p>
      <p className="text-app-muted text-xs">{payload[0].payload.date}</p>
    </div>
  )
}

export default function BalanceChart({ data }: BalanceChartProps) {
  if (data.length === 0) {
    return (
      <div className="h-[220px] flex items-center justify-center text-app-muted text-sm">
        No transaction data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <defs>
          <linearGradient id="brandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="rgba(108,71,255,0.35)" />
            <stop offset="100%" stopColor="rgba(108,71,255,0.00)" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: '#7B7A8E' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="balance"
          stroke="#6C47FF"
          strokeWidth={2}
          fill="url(#brandGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
