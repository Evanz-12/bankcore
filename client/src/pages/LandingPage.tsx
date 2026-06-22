import { Link } from 'react-router-dom'
import {
  Landmark, Zap, Shield, BarChart2, Layers, Clock, Smartphone,
  ArrowRight,
} from 'lucide-react'

const features = [
  { icon: Zap,       title: 'Instant Transfers',       desc: 'Send money to any account in seconds, no delays.' },
  { icon: Shield,    title: 'Bank-Grade Security',      desc: '256-bit encryption and secure JWT authentication.' },
  { icon: BarChart2, title: 'Real-Time Analytics',      desc: 'Track your spending and balance history visually.' },
  { icon: Layers,    title: 'Multi-Account Support',    desc: 'Manage savings and current accounts in one place.' },
  { icon: Clock,     title: 'Transaction History',      desc: 'Full paginated history with type filters.' },
  { icon: Smartphone,title: 'Mobile Ready',             desc: 'Fully responsive — works great on any device.' },
]

const stats = [
  { value: '900K+', label: 'Customers' },
  { value: '97%',   label: 'Satisfaction' },
  { value: '85%',   label: 'YoY Growth' },
  { value: '₦300B', label: 'Managed' },
]

const testimonials = [
  { quote: 'BankCore changed how I manage money. Everything is instant and clear.', name: 'Amara Okonkwo', role: 'Small Business Owner' },
  { quote: 'The best digital banking UI I have ever used. Clean, fast, reliable.', name: 'Emeka Nwosu',   role: 'Software Engineer' },
  { quote: 'I can see all my transactions at a glance. My finances have never been this organised.', name: 'Fatima Bello', role: 'Finance Analyst' },
]

const steps = [
  { n: '01', title: 'Create an Account', desc: 'Register in seconds — just your name, email, and password.' },
  { n: '02', title: 'Fund Your Account',  desc: 'Make your first deposit and watch your balance update in real time.' },
  { n: '03', title: 'Start Transacting',  desc: 'Deposit, withdraw, and transfer funds instantly.' },
]

export default function LandingPage() {
  return (
    <div className="landing-page min-h-screen font-body">
      {/* ── Navbar ── */}
      <nav
        className="sticky top-0 z-50 px-6 py-4"
        style={{ background: 'rgba(245,243,255,0.80)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(108,71,255,0.08)' }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Landmark size={22} className="text-brand" />
            <span className="font-display font-bold text-xl text-brand">BankCore</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features"  className="text-land-secondary text-sm hover:text-land-text transition-colors">Features</a>
            <a href="#how"       className="text-land-secondary text-sm hover:text-land-text transition-colors">How It Works</a>
            <a href="#security"  className="text-land-secondary text-sm hover:text-land-text transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="btn btn-sm"
              style={{ background: 'transparent', color: '#0A0814', border: '1px solid rgba(10,8,20,0.20)' }}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn btn-sm"
              style={{ background: '#C8FF57', color: '#0A0814', border: 'none' }}
            >
              Get Started →
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="landing-page min-h-screen flex items-center px-6 pt-8 pb-20 relative overflow-hidden">
        {/* Soft bg glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(108,71,255,0.08) 0%, transparent 65%)' }}
        />

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left */}
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 bg-brand/10 text-brand border border-brand/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              🏦 The Future of Banking
            </div>

            <h1
              className="font-display leading-[1.05] text-land-text mb-6"
              style={{ fontWeight: 800, fontSize: 'clamp(48px, 7vw, 84px)' }}
            >
              Banking that<br />
              works for{' '}
              <span className="text-brand">you.</span>
            </h1>

            <p className="text-land-secondary text-lg mb-8 max-w-md leading-relaxed">
              Secure, fast, and modern. Manage your money, track transactions,
              and transfer funds with confidence.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                to="/register"
                className="btn btn-lg rounded-full font-bold"
                style={{ background: '#C8FF57', color: '#0A0814' }}
              >
                Get Started →
              </Link>
              <button
                className="btn btn-lg"
                style={{ background: 'transparent', color: '#0A0814', border: '1px solid rgba(10,8,20,0.15)' }}
              >
                Watch Demo
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-land-muted text-sm">
              <span>✓ 900K+ customers</span>
              <span>✓ 97% satisfaction</span>
              <span>✓ ₦300B+ managed</span>
            </div>
          </div>

          {/* Right — mockup */}
          <div className="relative flex justify-center">
            <div className="relative" style={{ transform: 'rotate(-3deg)' }}>
              {/* Dashboard card mockup */}
              <div
                className="rounded-3xl p-6 shadow-glow-brand"
                style={{
                  background: '#0F0D1F',
                  border: '1px solid rgba(108,71,255,0.3)',
                  width: 300,
                  minHeight: 180,
                }}
              >
                <p className="text-app-muted text-xs mb-1">Total Balance</p>
                <p className="font-display font-bold text-brand text-4xl mb-4">₦584,320.00</p>
                <p className="font-display text-app-muted text-sm tracking-widest">2034 5678 90</p>
                <div className="flex justify-between mt-4">
                  <span className="badge badge-deposit">Savings</span>
                  <span className="text-app-muted text-xs">BankCore</span>
                </div>
              </div>

              {/* Floating notification */}
              <div
                className="absolute -top-12 -right-8 glass px-4 py-3 rounded-2xl text-sm"
                style={{ minWidth: 180, transform: 'rotate(3deg)' }}
              >
                <p className="text-success font-semibold text-xs">+₦50,000.00</p>
                <p className="text-app-muted text-xs">Deposit received</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section style={{ background: '#0A0814' }} className="py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p
                className="font-display font-bold text-brand"
                style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}
              >
                {s.value}
              </p>
              <p className="text-app-muted text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="landing-page py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="font-display font-bold text-land-text mb-4"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
            >
              Everything you need, nothing you don't
            </h2>
            <p className="text-land-secondary text-lg max-w-xl mx-auto">
              Purpose-built tools for modern personal banking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-2xl"
                style={{ background: '#FFFFFF', border: '1px solid rgba(108,71,255,0.10)' }}
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-land-text text-lg mb-2">{title}</h3>
                <p className="text-land-secondary text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how" className="py-24 px-6" style={{ background: '#F0EEFF' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="font-display font-bold text-land-text"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
            >
              Up and running in minutes
            </h2>
          </div>

          <div className="space-y-12">
            {steps.map(({ n, title, desc }, i) => (
              <div
                key={n}
                className={`flex flex-col md:flex-row gap-10 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <span className="font-display font-bold text-brand text-sm mb-3 block">{n}</span>
                  <h3
                    className="font-display font-bold text-land-text mb-3"
                    style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}
                  >
                    {title}
                  </h3>
                  <p className="text-land-secondary leading-relaxed">{desc}</p>
                </div>
                <div
                  className="flex-1 rounded-3xl flex items-center justify-center py-12 px-8"
                  style={{ background: '#0F0D1F', border: '1px solid rgba(108,71,255,0.2)' }}
                >
                  <div className="text-center">
                    <p className="font-display font-bold text-brand text-5xl">{n}</p>
                    <p className="text-app-muted text-sm mt-3">{title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="landing-page py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="font-display font-bold text-land-text"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
            >
              Loved by thousands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ quote, name, role }) => (
              <div
                key={name}
                className="p-6 rounded-2xl"
                style={{ background: '#FFFFFF', border: '1px solid rgba(108,71,255,0.10)' }}
              >
                <p className="text-land-secondary leading-relaxed mb-6">"{quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand/15 flex items-center justify-center
                                  text-brand font-display font-bold text-sm">
                    {name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-land-text text-sm">{name}</p>
                    <p className="text-land-muted text-xs">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        id="security"
        className="py-24 px-6 relative overflow-hidden"
        style={{ background: '#0A0814' }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(108,71,255,0.25) 0%, transparent 65%)', filter: 'blur(60px)' }}
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2
            className="font-display font-bold text-app-text mb-6"
            style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
          >
            Ready to experience modern banking?
          </h2>
          <p className="text-app-muted text-lg mb-10">
            Join thousands of Nigerians who trust BankCore for their daily financial needs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="btn btn-ghost btn-lg">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#06050D', borderTop: '1px solid rgba(255,255,255,0.06)' }} className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <Landmark size={20} className="text-brand" />
                <span className="font-display font-bold text-lg text-brand">BankCore</span>
              </div>
              <p className="text-app-muted text-sm max-w-xs">
                Modern core banking for the next generation.
              </p>
            </div>
            <div className="flex gap-12">
              {[
                { title: 'Product',  links: ['Features', 'Pricing', 'Security'] },
                { title: 'Company',  links: ['About', 'Blog', 'Careers'] },
                { title: 'Legal',    links: ['Privacy', 'Terms', 'Cookies'] },
              ].map(({ title, links }) => (
                <div key={title}>
                  <p className="font-semibold text-app-text text-sm mb-4">{title}</p>
                  <ul className="space-y-2">
                    {links.map((l) => (
                      <li key={l}>
                        <a href="#" className="text-app-muted text-sm hover:text-app-text transition-colors">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-app-muted text-xs">© 2026 BankCore. All rights reserved.</p>
            <p className="text-app-muted text-xs">Built with React, Node.js, PostgreSQL & Docker.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
