import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAccount } from '../hooks/useAccount'
import { transfer } from '../api/transaction.api'
import type { Account } from '../types'

interface SuccessState { amount: string; toAccount: string; newBalance: string }

function fmt(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

export default function Transfer() {
  const navigate = useNavigate()
  const { accounts, isLoading, refetch } = useAccount()
  const [fromId, setFromId] = useState('')
  const [toAccountNumber, setToAccountNumber] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState<SuccessState | null>(null)

  const fromAccount: Account | undefined = accounts.find((a) => a.id === fromId)

  const mutation = useMutation({
    mutationFn: transfer,
    onSuccess: (data) => {
      const tx = data.transaction as { balance_after?: string }
      setSuccess({ amount, toAccount: toAccountNumber, newBalance: tx.balance_after ?? '0' })
      toast.success(`₦${fmt(amount)} transferred to ${toAccountNumber}`)
      refetch()
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Transfer failed'
      setError(msg)
      toast.error(msg)
    },
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!fromId) { setError('Select a source account'); return }
    mutation.mutate({ from_account_id: fromId, to_account_number: toAccountNumber, amount: parseFloat(amount) })
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto pt-10">
        <div className="glass-strong p-10 flex flex-col items-center text-center gap-4">
          <CheckCircle size={52} className="text-success" />
          <h2 className="font-display font-semibold text-2xl text-app-text">Transfer Successful</h2>
          <p className="text-app-muted text-sm">
            ₦{fmt(success.amount)} sent to {success.toAccount}.
          </p>
          <div>
            <p className="text-app-muted text-sm">New Balance:</p>
            <p className="font-display font-semibold text-brand text-2xl mt-1">
              ₦{fmt(success.newBalance)}
            </p>
          </div>
          <button
            className="btn btn-ghost btn-full"
            onClick={() => { setSuccess(null); setAmount(''); setToAccountNumber('') }}
          >
            Make another transfer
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
        Transfer Funds
      </h1>

      <div className="flex flex-col md:flex-row gap-6 max-w-3xl">
        {/* Form */}
        <div className="glass p-7 flex-1">
          <h3 className="font-display font-semibold text-app-text mb-5">Transfer Details</h3>
          {isLoading && <p className="text-app-muted text-sm">Loading accounts…</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-app-muted">From Account</label>
              <select
                value={fromId}
                onChange={(e) => setFromId(e.target.value)}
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
              <label className="text-sm font-medium text-app-muted">Destination Account Number</label>
              <input
                type="text"
                className="input-field"
                placeholder="10-digit account number"
                value={toAccountNumber}
                onChange={(e) => setToAccountNumber(e.target.value)}
                maxLength={10}
                required
              />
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
              className="btn btn-primary btn-full btn-lg"
              style={{ marginTop: 8 }}
            >
              {mutation.isPending ? 'Processing…' : 'Transfer Funds'}
            </button>
          </form>
        </div>

        {/* Preview */}
        <div className="glass p-7 flex-1">
          <h3 className="font-display font-semibold text-app-text mb-5">Transfer Preview</h3>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-app-muted">From</span>
              <span className="text-app-text font-display font-semibold">
                {fromAccount?.account_number ?? '—'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-app-muted">Available</span>
              <span className="text-app-text">
                {fromAccount ? `₦${fmt(fromAccount.balance)}` : '—'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-app-muted">To</span>
              <span className="text-app-text font-display font-semibold">
                {toAccountNumber || '—'}
              </span>
            </div>
            <div
              className="flex justify-between pt-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-app-muted">Amount</span>
              <span className="font-display font-bold text-brand" style={{ fontSize: 28 }}>
                {amount ? `₦${fmt(amount)}` : '₦0.00'}
              </span>
            </div>
          </div>
          <p className="text-app-muted text-xs mt-6">
            ⓘ Transfers are instant and cannot be reversed.
          </p>
        </div>
      </div>
    </div>
  )
}
