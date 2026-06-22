import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomTabBar from './BottomTabBar'
import ThemeToggle from '../ThemeToggle'
import { useAuth } from '../../hooks/useAuth'

export default function AppLayout() {
  useAuth() // rehydrates user from token on page refresh
  return (
    <div className="relative min-h-screen bg-app-bg">
      {/* Orbs must be first — real divs, not pseudo-elements */}
      <div className="orb orb-purple-tl" />
      <div className="orb orb-green-br" />
      <div className="orb orb-purple-mid" />

      {/* Sidebar — desktop only */}
      <aside className="sidebar fixed left-0 top-0 h-full w-[260px] hidden md:flex flex-col z-40">
        <Sidebar />
      </aside>

      {/* Theme toggle */}
      <ThemeToggle />

      {/* Main content */}
      <main className="relative z-10 ml-0 md:ml-[260px] min-h-screen p-5 md:p-8 pb-24 md:pb-8">
        <Outlet />
      </main>

      {/* Bottom tab bar — mobile only */}
      <BottomTabBar />
    </div>
  )
}
