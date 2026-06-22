import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ArrowDownCircle, ArrowUpCircle, ArrowLeftRight, Clock } from 'lucide-react'

const tabs = [
  { path: '/dashboard', icon: LayoutDashboard },
  { path: '/deposit',   icon: ArrowDownCircle },
  { path: '/withdraw',  icon: ArrowUpCircle },
  { path: '/transfer',  icon: ArrowLeftRight },
  { path: '/history',   icon: Clock },
]

export default function BottomTabBar() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex justify-around items-center py-3 px-2"
      style={{
        background: 'rgba(15, 13, 31, 0.90)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {tabs.map(({ path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `flex flex-col items-center p-2 rounded-xl transition-colors ${
              isActive ? 'text-brand' : 'text-app-muted'
            }`
          }
        >
          <Icon size={22} />
        </NavLink>
      ))}
    </nav>
  )
}
