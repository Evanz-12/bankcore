import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '../store/auth.store'
import { adminGetAll, getAllAccounts } from '../api/transaction.api'

type Tab = 'accounts' | 'transactions'

function fmt(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

export default function Admin() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const [tab, setTab] = useState<Tab>('transactions')
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (user && user.role !== 'admin') navigate('/dashboard')
  }, [user, navigate])

  const { data: txData, isLoading: txLoading } = useQuery({
    queryKey: ['admin-transactions', page],
    queryFn: () => adminGetAll({ page, limit: 20 }),
    enabled: tab === 'transactions',
  })

  const { data: accountsData } = useQuery({
    queryKey: ['accounts'],
    queryFn: getAllAccounts,
    enabled: tab === 'accounts',
  })

  const totalPages = Math.ceil((txData?.pagination.total ?? 0) / 20)

  const tabClass = (active: boolean) =>
    active
      ? 'bg-brand/20 text-brand border border-brand/30 rounded-full py-2 px-5 text-sm font-semibold'
      : 'glass py-2 px-5 rounded-full text-app-muted text-sm cursor-pointer hover:text-app-text transition-colors'

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-app-text" style={{ fontSize: 'clamp(22px, 3vw, 28px)' }}>
        Admin Panel
      </h1>

      <div className="flex flex-wrap gap-2">
        {(['accounts', 'transactions'] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={tabClass(tab === t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Accounts tab */}
      {tab === 'accounts' && (
        <div className="glass overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.10)', background: 'rgba(255,255,255,0.03)' }}>
                {['Account Number', 'Type', 'Balance', 'Created'].map((h) => (
                  <th key={h} className="text-left text-app-muted font-semibold text-xs uppercase tracking-wider px-5 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(accountsData?.accounts ?? []).map((a) => (
                <tr
                  key={a.id}
                  className="transition-colors"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                >
                  <td className="px-5 py-4 font-display font-semibold text-app-text">{a.account_number}</td>
                  <td className="px-5 py-4 capitalize text-app-muted">{a.account_type}</td>
                  <td className="px-5 py-4 text-success font-semibold">₦{fmt(a.balance)}</td>
                  <td className="px-5 py-4 text-app-muted text-xs">
                    {new Date(a.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Transactions tab */}
      {tab === 'transactions' && (
        <>
          <div className="glass overflow-hidden">
            {txLoading && <p className="text-app-muted text-center py-8">Loading…</p>}
            {!txLoading && (
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.10)', background: 'rgba(255,255,255,0.03)' }}>
                    {['Date', 'Type', 'Amount', 'From', 'To'].map((h) => (
                      <th key={h} className="text-left text-app-muted font-semibold text-xs uppercase tracking-wider px-5 py-4 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(txData?.transactions ?? []).map((tx) => (
                    <tr
                      key={tx.id}
                      className="transition-colors"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                    >
                      <td className="px-5 py-4 text-app-muted text-xs whitespace-nowrap">
                        {new Date(tx.created_at).toLocaleDateString('en-US', {
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`badge badge-${tx.type}`}>{tx.type}</span>
                      </td>
                      <td className="px-5 py-4 text-app-text font-semibold">₦{fmt(tx.amount)}</td>
                      <td className="px-5 py-4 font-display text-xs text-app-muted">{tx.from_account_number ?? '—'}</td>
                      <td className="px-5 py-4 font-display text-xs text-app-muted">{tx.to_account_number ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 text-sm">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="btn btn-ghost btn-sm disabled:opacity-40"
              >
                Prev
              </button>
              <span className="text-app-muted">Page {page} of {totalPages}</span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="btn btn-ghost btn-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
