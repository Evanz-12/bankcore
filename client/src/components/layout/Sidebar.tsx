import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Landmark, LayoutDashboard, ArrowDownCircle, ArrowUpCircle,
  ArrowLeftRight, Clock, User, ShieldCheck, LogOut,
} from 'lucide-react'
import { toast } from 'sonner'
import { useAuthStore } from '../../store/auth.store'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/deposit',   label: 'Deposit',   icon: ArrowDownCircle },
  { path: '/withdraw',  label: 'Withdraw',  icon: ArrowUpCircle },
  { path: '/transfer',  label: 'Transfer',  icon: ArrowLeftRight },
  { path: '/history',   label: 'History',   icon: Clock },
  { path: '/profile',   label: 'Profile',   icon: User },
]

export default function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)

  const initials = user?.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '??'

  function handleLogout() {
    toast.success('Signed out successfully')
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Landmark size={22} className="text-brand" />
        <span className="font-display font-bold text-xl text-brand">BankCore</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}

        {user?.role === 'admin' && (
          <NavLink
            to="/admin"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <ShieldCheck size={18} />
            Admin Panel
          </NavLink>
        )}
      </nav>

      {/* User footer */}
      <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        {confirming ? (
          <div className="space-y-3">
            <p className="text-app-text text-sm font-semibold text-center">Sign out?</p>
            <p className="text-app-muted text-xs text-center">You'll need to log back in to access your account.</p>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirming(false)}
                className="btn btn-ghost btn-sm flex-1"
                style={{ fontSize: 12 }}
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 btn btn-sm"
                style={{ background: '#FF4D6A', color: '#fff', fontSize: 12 }}
              >
                Sign out
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand/20 flex items-center justify-center
                            text-brand font-display font-semibold text-sm flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-app-text text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-app-muted text-xs truncate">{user?.email}</p>
            </div>
            <button
              onClick={() => setConfirming(true)}
              className="text-app-muted hover:text-danger transition-colors"
              aria-label="Log out"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  )
}
