import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Landmark } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import Input from '../components/ui/Input'
import { login } from '../api/auth.api'
import { useAuthStore } from '../store/auth.store'

export default function Login() {
  const navigate = useNavigate()
  const { setUser, setToken } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setToken(data.token)
      setUser(data.user)
      toast.success(`Welcome back, ${data.user.name.split(' ')[0]}!`)
      navigate('/dashboard')
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Invalid credentials'
      setError(msg)
    },
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    mutation.mutate({ email, password })
  }

  return (
    <div className="relative min-h-screen bg-app-bg flex items-center justify-center p-4">
      {/* Orbs */}
      <div className="orb orb-purple-tl" />
      <div className="orb orb-green-br" />
      <div className="orb orb-purple-mid" />

      <div className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left col */}
        <div className="hidden md:block">
          <div className="flex items-center gap-3 mb-8">
            <Landmark size={28} className="text-brand" />
            <span className="font-display font-bold text-2xl text-brand">BankCore</span>
          </div>
          <h1
            className="font-display text-app-text leading-[1.05] mb-4"
            style={{ fontWeight: 800, fontSize: 'clamp(48px, 6vw, 80px)' }}
          >
            Welcome<br />back.
          </h1>
          <p className="text-app-muted text-lg mb-8">Sign in to access your account.</p>
          <div className="flex flex-col gap-3 text-sm text-app-muted">
            <span>✓ 256-bit encryption</span>
            <span>✓ Instant transfers</span>
            <span>✓ 24/7 support</span>
          </div>
        </div>

        {/* Right col — form */}
        <div>
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <Landmark size={24} className="text-brand" />
            <span className="font-display font-bold text-2xl text-brand">BankCore</span>
          </div>

          <div className="glass-strong p-8 md:p-10 max-w-[440px] mx-auto md:mx-0">
            <h2 className="font-display font-bold text-2xl text-app-text mb-1">Sign In</h2>
            <p className="text-app-muted text-sm mb-6">Welcome back</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail size={15} />}
                required
              />

              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock size={15} />}
                suffix={
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-app-muted hover:text-app-text transition-colors"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                }
                required
              />

              <div className="text-right">
                <span className="text-brand text-sm cursor-pointer hover:underline">
                  Forgot password?
                </span>
              </div>

              {error && <p className="text-danger text-sm">{error}</p>}

              <button
                type="submit"
                disabled={mutation.isPending}
                className="btn btn-primary btn-full btn-lg"
              >
                {mutation.isPending ? 'Signing in…' : 'Sign In'}
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
                <span className="text-app-muted text-xs">or</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
              </div>

              <p className="text-app-muted text-sm text-center">
                Don't have an account?{' '}
                <Link to="/register" className="text-brand hover:underline font-medium">
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
