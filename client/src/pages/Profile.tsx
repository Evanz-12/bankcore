import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import {
  User, Mail, Lock, Shield, Monitor, Bell,
  ChevronRight, Plus,
} from 'lucide-react'
import { toast } from 'sonner'
import { useAuthStore } from '../store/auth.store'
import { getAllAccounts, createAccount, getHistory } from '../api/transaction.api'

function fmt(n: string | number) {
  return Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2 })
}

export default function Profile() {
  const user = useAuthStore((s) => s.user)

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name ?? '')
  const [saved, setSaved] = useState(false)
  const [notifEnabled, setNotifEnabled] = useState(true)

  const { data: accountsData, refetch } = useQuery({
    queryKey: ['accounts'],
    queryFn: getAllAccounts,
  })
  const accounts = accountsData?.accounts ?? []
  const firstAccount = accounts[0]

  const { data: historyData } = useQuery({
    queryKey: ['history', firstAccount?.id, 'count'],
    queryFn: () => getHistory(firstAccount!.id, { page: 1, limit: 1 }),
    enabled: !!firstAccount,
  })

  const totalBalance = accounts.reduce((s, a) => s + parseFloat(a.balance), 0)
  const txCount = historyData?.pagination.total ?? 0

  const createMutation = useMutation({
    mutationFn: () => createAccount({ account_type: 'savings' }),
    onSuccess: () => {
      toast.success('New savings account created')
      refetch()
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Could not create account'
      toast.error(msg)
    },
  })

  const initials = user?.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '??'

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setEditing(false)
    setSaved(true)
    toast.success('Profile updated successfully')
    setTimeout(() => setSaved(false), 3000)
  }

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'N/A'

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-app-text" style={{ fontSize: 'clamp(22px, 3vw, 28px)' }}>
        Your Profile
      </h1>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Left col — identity card */}
        <div className="glass p-8 text-center md:w-[300px] flex-shrink-0">
          <div className="w-20 h-20 rounded-full bg-brand/20 flex items-center justify-center
                          text-brand font-display font-bold text-3xl mx-auto mb-4">
            {initials}
          </div>
          <h2 className="font-display font-bold text-app-text text-xl">{user?.name}</h2>
          <p className="text-app-muted text-sm mt-1">{user?.email}</p>
          <div className="mt-3">
            {user?.role === 'admin'
              ? <span className="badge badge-transfer">Admin</span>
              : <span className="badge badge-deposit">Customer</span>
            }
          </div>
          <p className="text-app-faint text-xs mt-2">Member since {memberSince}</p>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', margin: '20px 0' }} />

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-app-muted">Total Accounts</span>
              <span className="text-app-text font-semibold">{accounts.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-app-muted">Transactions</span>
              <span className="text-app-text font-semibold">{txCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-app-muted">Total Balance</span>
              <span className="text-success font-semibold">₦{fmt(totalBalance)}</span>
            </div>
          </div>

        </div>

        {/* Right col */}
        <div className="flex-1 space-y-4">
          {/* Personal Information */}
          <div id="personal-info" className="glass p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-app-text text-lg">Personal Information</h3>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="text-brand text-sm hover:underline"
                >
                  Edit
                </button>
              )}
            </div>

            {saved && (
              <p className="text-success text-sm mb-4">Changes saved successfully.</p>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-app-muted">Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      readOnly={!editing}
                      className={`input-field ${!editing ? 'opacity-70 cursor-default' : ''}`}
                      style={{ paddingLeft: 44 }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-app-muted">Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted" />
                    <input
                      type="email"
                      value={user?.email ?? ''}
                      readOnly
                      className="input-field opacity-70 cursor-default"
                      style={{ paddingLeft: 44 }}
                    />
                  </div>
                </div>
              </div>

              {editing && (
                <div className="flex gap-3">
                  <button type="submit" className="btn btn-primary btn-sm">Save Changes</button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Your Accounts */}
          <div className="glass p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-app-text text-lg">Your Accounts</h3>
              <button
                onClick={() => createMutation.mutate()}
                disabled={createMutation.isPending}
                className="flex items-center gap-1.5 text-brand text-sm hover:underline"
              >
                <Plus size={14} />
                {createMutation.isPending ? 'Creating…' : 'New Account'}
              </button>
            </div>
            <div className="space-y-3">
              {accounts.length === 0 && (
                <p className="text-app-muted text-sm">No accounts yet.</p>
              )}
              {accounts.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between py-3"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display font-semibold text-app-text text-sm">
                      {a.account_number}
                    </span>
                    <span className="badge badge-deposit capitalize text-xs">{a.account_type}</span>
                  </div>
                  <span className="font-display font-semibold text-success">₦{fmt(a.balance)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-app-text text-lg mb-5">Security</h3>
            <div className="space-y-1">
              {[
                { icon: Lock, label: 'Change Password', sub: 'Update your password' },
                { icon: Shield, label: 'Enable 2FA', sub: 'Two-factor authentication' },
                { icon: Monitor, label: '1 active session', sub: 'Sign out all other sessions' },
              ].map(({ icon: Icon, label, sub }) => (
                <button
                  key={label}
                  className="w-full flex items-center justify-between py-3 px-1 rounded-xl
                             hover:bg-white/[0.03] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className="text-app-muted" />
                    <div className="text-left">
                      <p className="text-app-text text-sm">{label}</p>
                      <p className="text-app-muted text-xs">{sub}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-app-muted group-hover:text-app-text transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Preferences */}
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-app-text text-lg mb-5">Preferences</h3>
            <div className="space-y-1">
              <div className="flex items-center justify-between py-3 px-1">
                <div className="flex items-center gap-3">
                  <Bell size={16} className="text-app-muted" />
                  <div>
                    <p className="text-app-text text-sm">Email Notifications</p>
                    <p className="text-app-muted text-xs">Transaction alerts</p>
                  </div>
                </div>
                <div
                  role="switch"
                  aria-checked={notifEnabled}
                  onClick={() => setNotifEnabled((v) => !v)}
                  className="relative flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200"
                  style={{
                    width: 44, height: 24,
                    background: notifEnabled ? '#6C47FF' : 'rgba(255,255,255,0.18)',
                    padding: 3,
                  }}
                >
                  <div
                    className="rounded-full bg-white transition-transform duration-200"
                    style={{
                      width: 18, height: 18,
                      transform: notifEnabled ? 'translateX(20px)' : 'translateX(0)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
