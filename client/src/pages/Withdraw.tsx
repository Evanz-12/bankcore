import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAccount } from '../hooks/useAccount'
import { withdraw } from '../api/transaction.api'
import type { Account } from '../types'

interface SuccessState { newBalance: string; amount: string }

function fmt(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

export default function Withdraw() {
  const navigate = useNavigate()
  const { accounts, isLoading, refetch } = useAccount()
  const [selectedId, setSelectedId] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState<SuccessState | null>(null)

  const selectedAccount: Account | undefined = accounts.find((a) => a.id === selectedId)

  const mutation = useMutation({
    mutationFn: withdraw,
    onSuccess: (data) => {
      const tx = data.transaction as { balance_after?: string }
      setSuccess({ newBalance: tx.balance_after ?? '0', amount })
      toast.success(`₦${fmt(amount)} withdrawn successfully`)
      refetch()
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Withdrawal failed'
      setError(msg)
      toast.error(msg)
    },
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!selectedId) { setError('Select an account'); return }
    mutation.mutate({ account_id: selectedId, amount: parseFloat(amount) })
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto pt-10">
        <div className="glass-strong p-10 flex flex-col items-center text-center gap-4">
          <CheckCircle size={52} className="text-success" />
          <h2 className="font-display font-semibold text-2xl text-app-text">Withdrawal Successful</h2>
          <p className="text-app-muted text-sm">
            ₦{fmt(success.amount)} debited from your account.
          </p>
          <div>
            <p className="text-app-muted text-sm">New Balance:</p>
            <p className="font-display font-semibold text-brand text-2xl mt-1">
              ₦{fmt(success.newBalance)}
            </p>
          </div>
          <button
            className="btn btn-ghost btn-full"
            onClick={() => { setSuccess(null); setAmount('') }}
          >
            Make another withdrawal
          </button>
          <button className="btn btn-primary btn-full" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-app-text" style={{ fontSize: 'clamp(22px, 3vw, 28px)' }}>
        Withdraw Funds
      </h1>

      <div className="flex flex-col md:flex-row gap-6 max-w-3xl">
        {/* Form */}
        <div className="glass p-7 flex-1">
          <h3 className="font-display font-semibold text-app-text mb-5">Withdrawal Details</h3>
          {isLoading && <p className="text-app-muted text-sm">Loading accounts…</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-app-muted">Account</label>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="input-field"
                required
              >
                <option value="">Select account</option>
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.account_number} — ₦{fmt(a.balance)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-app-muted">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">₦</span>
                <input
                  type="number"
                  className="input-field"
                  style={{ paddingLeft: 36 }}
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="1"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {error && <p className="text-danger text-sm">{error}</p>}

            <button
              type="submit"
              disabled={mutation.isPending}
              className="btn btn-danger btn-full btn-lg"
              style={{ marginTop: 8 }}
            >
              {mutation.isPending ? 'Processing…' : 'Withdraw Funds'}
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="glass p-7 flex-1">
          <h3 className="font-display font-semibold text-app-text mb-5">Summary</h3>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-app-muted">Account</span>
              <span className="text-app-text font-display font-semibold">
                {selectedAccount?.account_number ?? '—'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-app-muted">Current Balance</span>
              <span className="text-app-text">
                {selectedAccount ? `₦${fmt(selectedAccount.balance)}` : '—'}
              </span>
            </div>
            <div
              className="flex justify-between pt-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-app-muted">You are withdrawing</span>
              <span className="font-display font-bold text-danger" style={{ fontSize: 28 }}>
                {amount ? `₦${fmt(amount)}` : '₦0.00'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
