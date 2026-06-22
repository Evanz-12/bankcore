import type { Transaction } from '../types'

interface TransactionTableProps {
  transactions: Transaction[]
  compact?: boolean
}

function formatNumber(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-NG', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

function AmountCell({ tx }: { tx: Transaction }) {
  if (tx.type === 'deposit')
    return <span className="text-success font-semibold">+₦{formatNumber(tx.amount)}</span>
  if (tx.type === 'withdrawal')
    return <span className="text-danger font-semibold">−₦{formatNumber(tx.amount)}</span>
  return <span className="text-brand font-semibold">↔ ₦{formatNumber(tx.amount)}</span>
}

export default function TransactionTable({ transactions, compact = false }: TransactionTableProps) {
  const rows = compact ? transactions.slice(0, 5) : transactions

  if (rows.length === 0) {
    return (
      <p className="text-app-muted text-sm text-center py-8">No transactions yet</p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
            <th className="text-left text-app-muted font-semibold text-xs uppercase tracking-wider py-3 pr-4">Date</th>
            <th className="text-left text-app-muted font-semibold text-xs uppercase tracking-wider py-3 pr-4">Type</th>
            <th className="text-right text-app-muted font-semibold text-xs uppercase tracking-wider py-3 pr-4">Amount</th>
            {!compact && (
              <th className="text-right text-app-muted font-semibold text-xs uppercase tracking-wider py-3">Balance After</th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((tx) => (
            <tr
              key={tx.id}
              className="transition-colors"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '')}
            >
              <td className="py-3 pr-4 text-app-muted text-xs">{formatDate(tx.created_at)}</td>
              <td className="py-3 pr-4">
                <span className={`badge badge-${tx.type}`}>
                  {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                </span>
              </td>
              <td className="py-3 pr-4 text-right"><AmountCell tx={tx} /></td>
              {!compact && (
                <td className="py-3 text-right font-display text-app-text">
                  ₦{formatNumber(tx.balance_after)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
