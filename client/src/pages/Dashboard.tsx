import { useMutation, useQuery } from '@tanstack/react-query'
import { Wallet, ArrowDownCircle, ArrowUpCircle, ArrowLeftRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth.store'
import { getAllAccounts, createAccount, getHistory } from '../api/transaction.api'
import BalanceCard from '../components/BalanceCard'
import StatsCard from '../components/StatsCard'
import BalanceChart from '../components/BalanceChart'
import TransactionTable from '../components/TransactionTable'

function getGreeting(name: string) {
  const h = new Date().getHours()
  const first = name.split(' ')[0]
  if (h < 12) return `Good morning, ${first} 👋`
  if (h < 18) return `Good afternoon, ${first} 👋`
  return `Good evening, ${first} 👋`
}

function fmt(n: number) {
  return `₦${n.toLocaleString('en-NG', { minimumFractionDigits: 2 })}`
}

export default function Dashboard() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)

  const { data: accountsData, refetch: refetchAccounts } = useQuery({
    queryKey: ['accounts'],
    queryFn: getAllAccounts,
  })

  const accounts = accountsData?.accounts ?? []
  const firstAccount = accounts[0]

  const { data: historyData } = useQuery({
    queryKey: ['history', firstAccount?.id],
    queryFn: () => getHistory(firstAccount!.id, { page: 1, limit: 100 }),
    enabled: !!firstAccount,
  })

  const transactions = historyData?.transactions ?? []

  const totalDeposits = transactions
    .filter((t) => t.type === 'deposit')
    .reduce((s, t) => s + parseFloat(t.amount), 0)

  const totalWithdrawals = transactions
    .filter((t) => t.type === 'withdrawal')
    .reduce((s, t) => s + parseFloat(t.amount), 0)

  const totalTransfers = transactions
    .filter((t) => t.type === 'transfer')
    .reduce((s, t) => s + parseFloat(t.amount), 0)

  const chartData = transactions
    .slice()
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    .map((t) => ({
      date: new Date(t.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: parseFloat(t.balance_after),
    }))

  const createMutation = useMutation({
    mutationFn: () => createAccount({ account_type: 'savings' }),
    onSuccess: () => refetchAccounts(),
  })

  return (
    <div className="space-y-6">
      {/* Greeting */}
      {accounts.length > 0 && (
        <div>
          <h1
            className="font-display font-bold text-app-text"
            style={{ fontSize: 'clamp(22px, 3vw, 28px)' }}
          >
            {user ? getGreeting(user.name) : 'Dashboard'}
          </h1>
          <p className="text-app-muted text-sm mt-1">
            Here's what's happening with your account.
          </p>
        </div>
      )}

      {/* No accounts */}
      {accounts.length === 0 && (
        <div className="min-h-[65vh] flex items-center justify-center">
          <div className="glass p-10 flex flex-col items-center text-center gap-4 max-w-sm w-full">
            <Wallet size={52} className="text-brand" />
            <div>
              <h3 className="font-display font-semibold text-app-text text-2xl mb-2">
                No account yet
              </h3>
              <p className="text-app-muted text-sm">
                Open a savings account to start banking with BankCore.
              </p>
            </div>
            <button
              className="btn btn-primary btn-full"
              disabled={createMutation.isPending}
              onClick={() => createMutation.mutate()}
            >
              {createMutation.isPending ? 'Creating…' : 'Create Account'}
            </button>
          </div>
        </div>
      )}

      {accounts.length > 0 && (
        <>
          {/* Balance card */}
          <BalanceCard account={firstAccount} />

          {/* Stats row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatsCard
              title="Total Deposits"
              value={fmt(totalDeposits)}
              icon={ArrowDownCircle}
              color="success"
            />
            <StatsCard
              title="Total Withdrawals"
              value={fmt(totalWithdrawals)}
              icon={ArrowUpCircle}
              color="danger"
            />
            <StatsCard
              title="Total Transfers"
              value={fmt(totalTransfers)}
              icon={ArrowLeftRight}
              color="brand"
            />
          </div>

          {/* Chart + Recent transactions */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="glass p-6 md:col-span-3">
              <h3 className="font-display font-semibold text-app-text mb-4">Balance History</h3>
              <BalanceChart data={chartData} />
            </div>
            <div className="glass p-6 md:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-app-text">Recent Transactions</h3>
                <button
                  onClick={() => navigate('/history')}
                  className="text-brand text-sm hover:underline"
                >
                  View all
                </button>
              </div>
              <TransactionTable transactions={transactions} compact />
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: 'Deposit', sub: 'Add funds to your account',
                icon: ArrowDownCircle, color: 'text-success', border: 'hover:border-success/30',
                shadow: 'rgba(0,200,150,0.15)', to: '/deposit',
              },
              {
                label: 'Withdraw', sub: 'Move money out',
                icon: ArrowUpCircle, color: 'text-danger', border: 'hover:border-danger/30',
                shadow: 'rgba(255,77,106,0.15)', to: '/withdraw',
              },
              {
                label: 'Transfer', sub: 'Send to another account',
                icon: ArrowLeftRight, color: 'text-brand', border: 'hover:border-brand/30',
                shadow: 'rgba(108,71,255,0.15)', to: '/transfer',
              },
            ].map(({ label, sub, icon: Icon, color, shadow, to }) => (
              <button
                key={to}
                onClick={() => navigate(to)}
                className="glass p-6 flex flex-col items-center gap-3 cursor-pointer
                           hover:scale-[1.02] transition-all text-center"
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 40px ${shadow}`)}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '')}
              >
                <Icon size={32} className={color} />
                <div>
                  <p className="font-display font-semibold text-app-text text-base">{label}</p>
                  <p className="text-app-muted text-sm mt-0.5">{sub}</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
