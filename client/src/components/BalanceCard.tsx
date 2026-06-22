import type { Account } from '../types'

interface BalanceCardProps {
  account: Account
}

function formatNumber(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

function formatAccountNumber(num: string) {
  return `${num.slice(0, 4)} ${num.slice(4, 8)} ${num.slice(8)}`
}

export default function BalanceCard({ account }: BalanceCardProps) {
  return (
    <div
      className="glass p-7 border-t-2 border-brand"
      style={{ boxShadow: '0 0 80px rgba(108, 71, 255, 0.15)' }}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-app-muted text-sm mb-1">Total Balance</p>
          <p
            className="font-display font-bold text-brand"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}
          >
            ₦{formatNumber(account.balance)}
          </p>
        </div>
        <span className="badge badge-deposit capitalize">{account.account_type}</span>
      </div>
      <div className="flex items-center justify-between">
        <p className="font-display text-app-muted text-sm tracking-widest">
          {formatAccountNumber(account.account_number)}
        </p>
        <p className="text-app-faint text-xs">Updated just now</p>
      </div>
    </div>
  )
}
