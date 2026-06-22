import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, Landmark } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import Input from '../components/ui/Input'
import { register } from '../api/auth.api'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer' as 'customer' | 'admin',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: () => navigate('/login'),
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Registration failed'
      setError(msg)
    },
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    mutation.mutate(form)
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
            Join<br />BankCore.
          </h1>
          <p className="text-app-muted text-lg">Banking reimagined for Nigeria.</p>
        </div>

        {/* Right col — form */}
        <div>
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <Landmark size={24} className="text-brand" />
            <span className="font-display font-bold text-2xl text-brand">BankCore</span>
          </div>

          <div className="glass-strong p-8 md:p-10 max-w-[440px] mx-auto md:mx-0">
            <h2 className="font-display font-bold text-2xl text-app-text mb-1">Create Account</h2>
            <p className="text-app-muted text-sm mb-6">Get started for free</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Full Name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                icon={<User size={15} />}
                required
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                icon={<Mail size={15} />}
                required
              />
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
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

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-app-muted">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value as 'customer' | 'admin' })}
                  className="input-field"
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {error && <p className="text-danger text-sm">{error}</p>}

              <button
                type="submit"
                disabled={mutation.isPending}
                className="btn btn-primary btn-full btn-lg"
              >
                {mutation.isPending ? 'Creating…' : 'Create Account'}
              </button>

              <p className="text-app-muted text-sm text-center">
                Already have an account?{' '}
                <Link to="/login" className="text-brand hover:underline font-medium">
                  Sign In
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
