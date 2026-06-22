import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAccount } from '../hooks/useAccount'
import { getHistory } from '../api/transaction.api'

type Filter = 'all' | 'deposit' | 'withdrawal' | 'transfer'

const filters: { label: string; value: Filter }[] = [
  { label: 'All',         value: 'all'        },
  { label: 'Deposits',    value: 'deposit'    },
  { label: 'Withdrawals', value: 'withdrawal' },
  { label: 'Transfers',   value: 'transfer'   },
]

function fmt(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-NG', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

const LIMIT = 20

export default function History() {
  const { accounts } = useAccount()
  const [selectedId, setSelectedId] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [page, setPage] = useState(1)

  const accountId = selectedId || accounts[0]?.id

  const { data, isLoading } = useQuery({
    queryKey: ['history', accountId, filter, page],
    queryFn: () =>
      getHistory(accountId!, {
        page,
        limit: LIMIT,
        type: filter === 'all' ? undefined : filter,
      }),
    enabled: !!accountId,
  })

  const transactions = data?.transactions ?? []
  const total = data?.pagination.total ?? 0
  const totalPages = Math.ceil(total / LIMIT)
  const from = total === 0 ? 0 : (page - 1) * LIMIT + 1
  const to = Math.min(page * LIMIT, total)

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-app-text" style={{ fontSize: 'clamp(22px, 3vw, 28px)' }}>
        Transaction History
      </h1>

      {/* Account selector */}
      {accounts.length > 1 && (
        <select
          value={selectedId}
          onChange={(e) => { setSelectedId(e.target.value); setPage(1) }}
          className="input-field max-w-xs"
        >
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>{a.account_number}</option>
          ))}
        </select>
      )}

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {filters.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => { setFilter(value); setPage(1) }}
            className={
              filter === value
                ? 'bg-brand/20 text-brand border border-brand/30 rounded-full py-2 px-5 text-sm font-semibold'
                : 'glass py-2 px-5 rounded-full text-app-muted text-sm cursor-pointer hover:text-app-text transition-colors'
            }
          >
            {label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="glass overflow-hidden">
        {isLoading && (
          <div className="py-12 text-center text-app-muted text-sm">Loading…</div>
        )}

        {!isLoading && transactions.length === 0 && (
          <div className="py-16 text-center">
            <Clock size={40} className="text-app-muted mx-auto mb-3" />
            <p className="text-app-muted">No transactions yet</p>
          </div>
        )}

        {!isLoading && transactions.length > 0 && (
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.10)', background: 'rgba(255,255,255,0.03)' }}>
                <th className="text-left text-app-muted font-semibold text-xs uppercase tracking-wider px-5 py-4">Date</th>
                <th className="text-left text-app-muted font-semibold text-xs uppercase tracking-wider px-5 py-4">Type</th>
                <th className="text-right text-app-muted font-semibold text-xs uppercase tracking-wider px-5 py-4">Amount</th>
                <th className="text-right text-app-muted font-semibold text-xs uppercase tracking-wider px-5 py-4 hidden md:table-cell">Balance After</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="transition-colors"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                >
                  <td className="px-5 py-4 text-app-text text-sm">{formatDate(tx.created_at)}</td>
                  <td className="px-5 py-4">
                    <span className={`badge badge-${tx.type}`}>
                      {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right font-semibold">
                    {tx.type === 'deposit' && <span className="text-success">+₦{fmt(tx.amount)}</span>}
                    {tx.type === 'withdrawal' && <span className="text-danger">−₦{fmt(tx.amount)}</span>}
                    {tx.type === 'transfer' && <span className="text-brand">↔ ₦{fmt(tx.amount)}</span>}
                  </td>
                  <td className="px-5 py-4 text-right font-display text-app-text hidden md:table-cell">
                    ₦{fmt(tx.balance_after)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-1">
          <p className="text-app-muted text-sm">Showing {from}–{to} of {total}</p>
          <div className="flex items-center gap-3">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="btn btn-ghost btn-sm disabled:opacity-40"
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="text-app-muted text-sm">Page {page} of {totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="btn btn-ghost btn-sm disabled:opacity-40"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
