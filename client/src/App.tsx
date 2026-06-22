import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import ThemeToggle from './components/ThemeToggle'
import ProtectedRoute from './guards/ProtectedRoute'
import AdminRoute from './guards/AdminRoute'
import AppLayout from './components/layout/AppLayout'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Deposit from './pages/Deposit'
import Withdraw from './pages/Withdraw'
import Transfer from './pages/Transfer'
import History from './pages/History'
import Profile from './pages/Profile'
import Admin from './pages/Admin'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
})

export default function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ThemeToggle />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(15, 13, 31, 0.95)',
              border: '1px solid rgba(255,255,255,0.10)',
              color: '#F2EFFF',
              borderRadius: 14,
              backdropFilter: 'blur(20px)',
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
            },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/"         element={<LandingPage />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected — inside AppLayout */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/deposit"   element={<Deposit />} />
              <Route path="/withdraw"  element={<Withdraw />} />
              <Route path="/transfer"  element={<Transfer />} />
              <Route path="/history"   element={<History />} />
              <Route path="/profile"   element={<Profile />} />
            </Route>
          </Route>

          {/* Admin — protected + role check */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/admin" element={<Admin />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  )
}
