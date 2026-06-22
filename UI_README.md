# BankCore — UI Design System & Implementation Guide

This document defines the complete visual design system, component specs, and
implementation instructions for the BankCore frontend. Claude Code must read
this entire document before writing a single line of code.

---

## Design Philosophy

BankCore has two distinct visual contexts:

1. **Marketing / Landing pages** — Light, editorial, high contrast. Cream/off-white
   background, oversized black typography, product mockups floating in hero sections.
   Inspired by Atom Bank and One Bank references.

2. **App / Dashboard** — Dark, atmospheric, glass. Deep navy background with glowing
   purple and green orbs creating depth. Glass cards float above the background.
   Inspired by Dwall and Atom Bank app UI references.

The transition between contexts happens at login — clicking Sign In moves the user
from the light marketing world into the dark app world.

---

## Color System

### App colors (dark context — all authenticated pages)
```
Background:       #08070F   /* near black deep navy */
Surface:          #0F0D1F   /* slightly lighter surface */
Card glass:       rgba(255, 255, 255, 0.07)
Card border:      rgba(255, 255, 255, 0.10)
Brand purple:     #6C47FF
Brand purple dim: rgba(108, 71, 255, 0.15)
Success green:    #00C896
Success dim:      rgba(0, 200, 150, 0.15)
Danger red:       #FF4D6A
Danger dim:       rgba(255, 77, 106, 0.15)
Text primary:     #F2EFFF
Text muted:       #7B7A8E
Text faint:       rgba(242, 239, 255, 0.35)
Sidebar bg:       rgba(15, 13, 31, 0.90)
Sidebar border:   rgba(255, 255, 255, 0.06)
Input bg:         rgba(255, 255, 255, 0.05)
Input border:     rgba(255, 255, 255, 0.10)
Input focus:      #6C47FF
```

### Landing page colors (light context)
```
Background:       #F5F3FF   /* soft lavender cream */
Surface:          #FFFFFF
Text primary:     #0A0814
Text secondary:   #4A4668
Text muted:       #8B88A8
Brand purple:     #6C47FF
Accent lime:      #C8FF57   /* for CTA buttons on landing */
Border:           rgba(108, 71, 255, 0.12)
Card bg:          rgba(255, 255, 255, 0.80)
Card border:      rgba(108, 71, 255, 0.10)
```

---

## Typography

### Fonts
Load both from Google Fonts in index.html:
```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Scale
```
Display XL:  Space Grotesk 800  clamp(56px, 8vw, 96px)  /* hero headlines */
Display L:   Space Grotesk 700  clamp(36px, 5vw, 56px)   /* section headings */
Display M:   Space Grotesk 700  28px–32px                 /* page titles */
Display S:   Space Grotesk 600  20px–24px                 /* card titles */
Body L:      Inter 400          18px                      /* lead text */
Body M:      Inter 400          15px–16px                 /* body copy */
Body S:      Inter 400          13px–14px                 /* captions, labels */
Label:       Inter 500/600      12px–13px                 /* form labels, badges */
Mono:        Space Grotesk 600  14px–16px                 /* account numbers, amounts */
```

---

## Tailwind Config

Replace tailwind.config.ts entirely with:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6C47FF',
          dim: 'rgba(108, 71, 255, 0.15)',
          glow: 'rgba(108, 71, 255, 0.25)',
        },
        success: {
          DEFAULT: '#00C896',
          dim: 'rgba(0, 200, 150, 0.15)',
        },
        danger: {
          DEFAULT: '#FF4D6A',
          dim: 'rgba(255, 77, 106, 0.15)',
        },
        app: {
          bg: '#08070F',
          surface: '#0F0D1F',
          muted: '#7B7A8E',
          text: '#F2EFFF',
          faint: 'rgba(242, 239, 255, 0.35)',
        },
        land: {
          bg: '#F5F3FF',
          text: '#0A0814',
          secondary: '#4A4668',
          muted: '#8B88A8',
          lime: '#C8FF57',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-brand': '0 0 60px rgba(108, 71, 255, 0.20)',
        'glow-success': '0 0 40px rgba(0, 200, 150, 0.15)',
        'glow-danger': '0 0 40px rgba(255, 77, 106, 0.15)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.25)',
      },
      backdropBlur: {
        glass: '20px',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
      },
    },
  },
  plugins: [],
}

export default config
```

---

## Global CSS (index.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ── Fonts ─────────────────────────────────────── */
body {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* ── Background Orbs ───────────────────────────── */
/* These are REAL DIV ELEMENTS rendered in AppLayout and Login.
   They must be position:fixed so they cover the full viewport
   and give the glass cards something colorful to blur against. */

.orb {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.orb-purple-tl {
  top: -180px;
  left: -180px;
  width: 650px;
  height: 650px;
  background: radial-gradient(circle, rgba(108, 71, 255, 0.55) 0%, transparent 65%);
  filter: blur(80px);
  opacity: 0.7;
}

.orb-green-br {
  bottom: -120px;
  right: -120px;
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, rgba(0, 200, 150, 0.45) 0%, transparent 65%);
  filter: blur(70px);
  opacity: 0.6;
}

.orb-purple-mid {
  top: 35%;
  right: 15%;
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(108, 71, 255, 0.30) 0%, transparent 65%);
  filter: blur(60px);
  opacity: 0.5;
}

/* ── Glass Card ─────────────────────────────────── */
.glass {
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 20px;
}

.glass:hover {
  border-color: rgba(255, 255, 255, 0.16);
}

.glass-strong {
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 20px;
}

/* ── Sidebar ────────────────────────────────────── */
.sidebar {
  background: rgba(15, 13, 31, 0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

/* ── Inputs ─────────────────────────────────────── */
.input-field {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 12px;
  padding: 12px 16px;
  color: #F2EFFF;
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  outline: none;
  transition: border-color 150ms ease;
  appearance: none;
}

.input-field:focus {
  border-color: #6C47FF;
  box-shadow: 0 0 0 3px rgba(108, 71, 255, 0.15);
}

.input-field::placeholder {
  color: rgba(242, 239, 255, 0.30);
}

select.input-field {
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237B7A8E' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}

select.input-field option {
  background: #0F0D1F;
  color: #F2EFFF;
}

/* ── Buttons ────────────────────────────────────── */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 999px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 150ms ease;
  text-decoration: none;
}

.btn:hover { transform: scale(1.02); }
.btn:active { transform: scale(0.98); }

.btn-primary {
  background: #6C47FF;
  color: #ffffff;
  padding: 12px 28px;
  font-size: 15px;
}

.btn-primary:hover { background: #7B57FF; }

.btn-success {
  background: #00C896;
  color: #08070F;
  padding: 12px 28px;
  font-size: 15px;
}

.btn-danger {
  background: #FF4D6A;
  color: #ffffff;
  padding: 12px 28px;
  font-size: 15px;
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.06);
  color: #F2EFFF;
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 12px 28px;
  font-size: 15px;
}

.btn-ghost:hover { background: rgba(255, 255, 255, 0.10); }

.btn-sm { padding: 8px 18px; font-size: 13px; }
.btn-lg { padding: 16px 36px; font-size: 16px; }
.btn-full { width: 100%; }

/* ── Badges ─────────────────────────────────────── */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
}

.badge-deposit {
  background: rgba(0, 200, 150, 0.15);
  color: #00C896;
  border: 1px solid rgba(0, 200, 150, 0.25);
}

.badge-withdrawal {
  background: rgba(255, 77, 106, 0.15);
  color: #FF4D6A;
  border: 1px solid rgba(255, 77, 106, 0.25);
}

.badge-transfer {
  background: rgba(108, 71, 255, 0.15);
  color: #6C47FF;
  border: 1px solid rgba(108, 71, 255, 0.25);
}

/* ── Nav Link Active State ───────────────────────── */
.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  margin: 2px 8px;
  border-radius: 12px;
  color: #7B7A8E;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: all 150ms ease;
  border-left: 3px solid transparent;
}

.nav-link:hover {
  color: #F2EFFF;
  background: rgba(255, 255, 255, 0.05);
}

.nav-link.active {
  color: #6C47FF;
  background: rgba(108, 71, 255, 0.12);
  border-left-color: #6C47FF;
  font-weight: 600;
}

/* ── Scrollbar ──────────────────────────────────── */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: rgba(108, 71, 255, 0.35);
  border-radius: 3px;
}

/* ── Landing page overrides ─────────────────────── */
.landing-page {
  background: #F5F3FF;
  color: #0A0814;
}

/* ── Animations ─────────────────────────────────── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

.fade-up {
  animation: fadeUp 0.4s ease forwards;
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(108, 71, 255, 0.2); }
  50%       { box-shadow: 0 0 40px rgba(108, 71, 255, 0.4); }
}
```

---

## Component Implementations

### Orbs (CRITICAL — must be real DOM divs)

In AppLayout.tsx, the very first children inside the root div:

```tsx
<div className="relative min-h-screen bg-app-bg">
  {/* Orbs must be first children — real divs, not CSS pseudo elements */}
  <div className="orb orb-purple-tl" />
  <div className="orb orb-green-br" />
  <div className="orb orb-purple-mid" />

  {/* Sidebar */}
  <aside className="sidebar fixed left-0 top-0 h-full w-[260px] hidden md:flex flex-col z-40">
    ...
  </aside>

  {/* Content — z-10 ensures it sits above orbs */}
  <main className="relative z-10 md:ml-[260px] min-h-screen p-6 md:p-8">
    <Outlet />
  </main>

  {/* Mobile bottom tabs */}
  <BottomTabBar />
</div>
```

Same pattern in Login.tsx and Register.tsx (they don't use AppLayout):

```tsx
<div className="relative min-h-screen bg-app-bg flex items-center justify-center">
  <div className="orb orb-purple-tl" />
  <div className="orb orb-green-br" />
  <div className="orb orb-purple-mid" />
  <div className="relative z-10 w-full ...">
    {/* form content */}
  </div>
</div>
```

---

## Pages

### Landing Page (/)

Public marketing page. Light background. Separate from AppLayout.

Structure:
```
Navbar
Hero Section
Stats Bar
Features Section
How It Works Section
Testimonials Section
CTA Section
Footer
```

**Navbar:**
- `bg-land-bg/80 backdrop-blur-sm` sticky top
- Left: BankCore logo (Landmark icon + Space Grotesk bold text-brand)
- Center: nav links — Features, How It Works, Security, About
- Right: "Sign In" ghost button + "Get Started" button with lime bg (#C8FF57) dark text

**Hero Section:**
- Background: `#F5F3FF` with a large soft purple radial gradient centered behind text
- Left side (60%):
  - Eyebrow tag: small pill — "🏦 The Future of Banking"
  - H1: clamp(56px, 7vw, 88px) Space Grotesk 800 `#0A0814`
    Text: "Banking that works for **you.**" — "you." in brand purple
  - Subtext: Inter 18px `#4A4668` — "Secure, fast, and modern. Manage your money with confidence."
  - CTA row: "Get Started →" (lime bg, dark text, rounded-full, btn-lg) + "Watch Demo" (ghost)
  - Trust bar: "900K+ customers · 97% satisfaction · ₦300B+ managed"
- Right side (40%):
  - Floating dark glass card mockup showing a dashboard balance card
  - Card: `#0F0D1F` bg, `#6C47FF` accent, balance in Space Grotesk, slight rotation (-3deg)
  - Small floating transaction notification above it

**Stats Bar:**
- Full width `#0A0814` dark section
- 4 stats in a row: 900K+ Customers · 97% Satisfaction · 85% Growth · ₦300B Managed
- Space Grotesk 700 large numbers, Inter muted labels

**Features Section:**
- Light bg
- Section header centered: "Everything you need, nothing you don't"
- 3-column grid of feature cards (glass-style on light: white bg, brand border)
- Each card: Lucide icon in brand purple circle + title + description
- Features: Instant Transfers, Bank-Grade Security, Real-time Analytics,
  Multi-Account Support, Transaction History, Mobile Ready

**How It Works:**
- Alternating layout (image left/text right, then flip)
- 3 steps: Create Account → Fund Your Account → Start Transacting
- Each: step number in brand purple, large heading, description, screenshot mockup

**Testimonials:**
- Light gray bg section
- 3 cards in a row
- Each: quote text, avatar circle with initials, name, role
- "BankCore changed how I manage money" style quotes

**CTA Section:**
- Dark section: `#0A0814` bg with purple orb behind
- Large heading: "Ready to experience modern banking?"
- Two buttons: Get Started (brand), Sign In (ghost)

**Footer:**
- Dark bg
- Logo + tagline left
- Links: Product, Company, Legal
- Bottom bar: copyright + social icons

---

### Login Page (/login)

Dark context. Own orbs. No AppLayout.

```
Full viewport dark bg (#08070F) + orbs

Desktop: two-column grid max-w-6xl mx-auto
  Left col:
    - BankCore logo (Landmark + wordmark) top
    - H1: clamp(48px, 6vw, 80px) Space Grotesk 800 text-app-text
      "Welcome back." on two lines
    - Subtext: text-app-muted Inter 17px
      "Sign in to access your account."
    - 3 trust badges row:
      ✓ 256-bit encryption  ✓ Instant transfers  ✓ 24/7 support
      Each: small icon + text in text-app-muted font-size 13px

  Right col:
    glass-strong card p-8 md:p-10 max-w-[440px]
    - "Sign In" heading Space Grotesk 700 24px
    - "Welcome back" muted subtitle
    - Gap 24px
    - Email field: label "Email" + input-field with Mail icon left
    - Password field: label "Password" + input-field with Lock icon + Eye toggle
    - "Forgot password?" link right-aligned text-brand text-sm
    - "Sign In" button: btn btn-primary btn-full btn-lg
    - Divider: "or"
    - "Don't have an account? Register" centered link

Mobile: single column, form card full width, logo above
```

---

### Register Page (/register)

Same dark context and layout as Login.

Left side heading: "Join BankCore." + "Banking reimagined for Nigeria."

Form fields:
- Full Name (User icon)
- Email (Mail icon)
- Password (Lock icon + visibility toggle)
- Role: select dropdown — Customer / Admin

Button: "Create Account" btn-primary btn-full btn-lg

---

### Dashboard (/dashboard)

**No account state:**
```
Centered in available height (min-h-[65vh] flex items-center justify-center)
glass card max-w-sm p-10 text-center
  Wallet icon 52px text-brand mx-auto mb-5
  "No account yet" Space Grotesk 700 24px
  "Open a savings account to start banking with BankCore." text-app-muted mb-6
  "Create Account" btn btn-primary btn-full
```

**With account:**

Row 1 — Greeting + Theme Toggle:
```
"Good [morning/afternoon/evening], {firstName} 👋"
Space Grotesk 700 28px text-app-text
Subtext: "Here's what's happening with your account."
text-app-muted 14px
```

Row 2 — Balance Card (full width):
```
glass card p-7 with animation: pulse-glow on brand shadow
Layout:
  Left: 
    "Total Balance" label text-app-muted text-sm
    Balance: Space Grotesk 700 clamp(32px, 5vw, 48px) text-brand
    Account number: Space Grotesk 600 14px text-app-muted
      formatted as "XXXX XXXX XX"
  Right:
    Account type pill badge (Savings/Current)
    "Last updated: just now" text-app-faint text-xs
Top border: border-t-2 border-brand rounded-t-2xl
Box shadow: 0 0 80px rgba(108, 71, 255, 0.15)
```

Row 3 — Stats (3 cards):
```
Grid 3 columns (1 on mobile, 3 on desktop)
Each glass card p-5:
  Icon circle top-right: 36px circle, colored bg, Lucide icon
  Label: text-app-muted text-sm mt-1
  Value: Space Grotesk 600 text-2xl colored

Card 1: Total Deposits — ArrowDownCircle — text-success bg-success/10
Card 2: Total Withdrawals — ArrowUpCircle — text-danger bg-danger/10
Card 3: Total Transfers — ArrowLeftRight — text-brand bg-brand/10
```

Row 4 — Chart + Recent Transactions (2 columns desktop, 1 mobile):
```
Left 60%: glass card "Balance History"
  Recharts AreaChart height=220
  Data: last 10 transactions mapped to [{date, balance}]
  Stroke: #6C47FF width 2
  Fill: linearGradient id="brandGrad"
    stop 0%: rgba(108,71,255,0.35)
    stop 100%: rgba(108,71,255,0.00)
  CartesianGrid: stroke="rgba(255,255,255,0.05)"
  XAxis: tick color #7B7A8E, no axis line, no tick line
  YAxis: hidden
  Tooltip: glass card styled (bg rgba(15,13,31,0.9) border rgba(255,255,255,0.1) text #F2EFFF)
  ResponsiveContainer width="100%" height={220}

Right 40%: glass card "Recent Transactions"
  Last 5 transactions in TransactionTable compact mode
  "View all" link bottom-right text-brand text-sm
```

Row 5 — Quick Actions (3 cards):
```
Grid 3 columns
Each glass card p-6 cursor-pointer text-center
hover: border-[color]/30 shadow-glow-[color] scale-[1.02] transition-all

Deposit card:
  ArrowDownCircle size=32 text-success mx-auto mb-3
  "Deposit" Space Grotesk 600 16px
  "Add funds to your account" text-app-muted text-sm
  hover border: success/30

Withdraw card:
  ArrowUpCircle size=32 text-danger mx-auto mb-3
  "Withdraw" Space Grotesk 600 16px
  "Move money out" text-app-muted text-sm
  hover border: danger/30

Transfer card:
  ArrowLeftRight size=32 text-brand mx-auto mb-3
  "Transfer" Space Grotesk 600 16px
  "Send to another account" text-app-muted text-sm
  hover border: brand/30
```

---

### Profile Page (/profile)

New page not in original README. Add route /profile.

```
Header: "Your Profile" Space Grotesk 700 28px

Two columns desktop, stacked mobile:

Left col (35%):
  glass card p-8 text-center
    Avatar circle 80px: initials, bg-brand/20 text-brand text-3xl font-display
    Name: Space Grotesk 700 22px mt-4
    Email: text-app-muted 14px
    Role badge: brand pill (Admin) or success pill (Customer)
    "Member since" date text-app-faint text-xs mt-2
    
    Divider
    
    Stats mini:
      3 rows with icon + label + value
      Total Accounts | Transactions | Balance
    
    "Edit Profile" btn btn-ghost btn-full mt-4

Right col (65%):
  Card 1 — "Personal Information" glass p-6
    Editable form (read-only by default, edit button toggles editable)
    Fields: Full Name, Email (read-only), Phone (optional), Location (optional)
    "Save Changes" btn btn-primary (appears when editing)
  
  Card 2 — "Your Accounts" glass p-6 mt-4
    List of accounts:
      Each row: account number + type badge + balance (Space Grotesk text-success)
      "+" button to create new account
  
  Card 3 — "Security" glass p-6 mt-4
    Change Password row: Lock icon + "Change Password" + ChevronRight
    Two-Factor Auth row: Shield icon + "Enable 2FA" + toggle (UI only)
    Active Sessions row: Monitor icon + "1 active session" + "Sign out all"
  
  Card 4 — "Preferences" glass p-6 mt-4
    Theme row: Sun/Moon icon + "Appearance" + theme toggle
    Notifications row: Bell icon + "Email notifications" + toggle (UI only)
```

---

### Deposit Page (/deposit)

```
Page title: "Deposit Funds" Space Grotesk 700 28px

Desktop: two columns, stacked mobile

Left: glass card "Deposit Details" p-7
  "Account" label
  select.input-field — populated from getAllAccounts()
    options: "{account_number} — ₦{balance}"
  
  "Amount" label
  div.relative
    span.absolute left-4 top-3.5 text-app-muted "₦"
    input.input-field type=number pl-8 placeholder="0.00" min="1"
  
  btn btn-success btn-full btn-lg mt-6 "Deposit Funds"
  
  Loading state: Loader2 icon spinning inside button

Right: glass card "Summary" p-7
  "Account" label + account number or "—"
  "Current Balance" label + balance or "—"
  Divider
  "You are depositing" label
  Amount value: Space Grotesk 700 28px text-success or "₦0.00"
  
  After success — replace right card with:
    glass-strong card p-8 text-center
    CheckCircle size=52 text-success mx-auto mb-4
    "Deposit Successful" Space Grotesk 700 22px
    "₦{amount} added to your account" text-app-muted
    "New Balance:" + balance in text-success Space Grotesk 600 24px mt-2
    "Make another deposit" btn btn-ghost mt-4 (resets form)
    "Go to Dashboard" btn btn-primary mt-2
```

---

### Withdraw Page (/withdraw)

Identical layout to Deposit.

- Button: btn-danger "Withdraw Funds"
- Summary says "You are withdrawing" in text-danger
- Success: same card but CheckCircle text-success still, text says "Withdrawal Successful"

---

### Transfer Page (/transfer)

```
Page title: "Transfer Funds" Space Grotesk 700 28px

Left: glass card "Transfer Details" p-7
  "From Account" select.input-field
  
  "Destination Account Number" label
  input.input-field type=text placeholder="10-digit account number" maxLength=10
  
  "Amount" label
  input with ₦ prefix same as deposit
  
  btn btn-primary btn-full btn-lg "Transfer Funds"

Right: glass card "Transfer Preview" p-7
  "From" label + account number or "—"
  "Available" label + balance or "—"
  "To" label + destination as typed or "—"
  Divider
  "Amount" label
  Value: Space Grotesk 700 28px text-brand or "₦0.00"
  
  Note below: "ⓘ Transfers are instant and cannot be reversed."
  text-app-muted text-xs
```

---

### History Page (/history)

```
Page title: "Transaction History" Space Grotesk 700 28px

If multiple accounts: account selector at top
  select.input-field max-w-xs "Select account"

Filter tabs row (pill buttons, not real tabs):
  ["All", "Deposits", "Withdrawals", "Transfers"]
  
  Inactive: glass py-2 px-5 rounded-full text-app-muted text-sm cursor-pointer
  Active: bg-brand/20 text-brand border border-brand/30 rounded-full py-2 px-5 text-sm font-semibold

Table: glass card overflow-hidden
  thead: border-b border-white/10 bg-white/3
    th cells: text-app-muted text-xs font-semibold uppercase tracking-wider px-5 py-4
    Columns: Date | Type | Amount | Balance After

  tbody:
    tr: border-b border-white/5 hover:bg-white/3 transition-colors
    td: px-5 py-4

    Date: text-app-text text-sm "Jun 9, 10:23 AM"
    Type: badge (badge-deposit / badge-withdrawal / badge-transfer)
    Amount: 
      deposit: "+₦10,000" text-success font-semibold
      withdrawal: "-₦5,000" text-danger font-semibold
      transfer: "↔ ₦2,000" text-brand font-semibold
    Balance After: Space Grotesk text-app-text

  Empty state (no transactions):
    py-16 text-center
    Clock size=40 text-app-muted mx-auto mb-3
    "No transactions yet" text-app-muted

Pagination: flex justify-between items-center mt-4 px-2
  Left: "Showing X–Y of Z transactions" text-app-muted text-sm
  Right: prev/next buttons (btn btn-ghost btn-sm disabled:opacity-40)
  Center: "Page X of Y" text-app-muted text-sm
```

---

### Admin Page (/admin)

```
Guard: if user.role !== 'admin' navigate('/dashboard')

Page title: "Admin Panel" Space Grotesk 700 28px

Three tab buttons row:
  Users | Accounts | Transactions
  Same pill tab style as History filter

Users tab:
  glass card table
  Columns: Name | Email | Role | Joined
  Role shown as badge (brand for admin, success for customer)
  Note: requires GET /auth/admin/users endpoint — if not built, show placeholder

Accounts tab:
  glass card table  
  Columns: Account Number | Type | Balance | Owner ID | Created
  Balance: text-success font-semibold

Transactions tab:
  Same as History table but all accounts
  Columns: Date | Type | Amount | From | To
```

---

## Sidebar Implementation

```tsx
// Sidebar.tsx

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/deposit',   label: 'Deposit',   icon: ArrowDownCircle },
  { path: '/withdraw',  label: 'Withdraw',  icon: ArrowUpCircle },
  { path: '/transfer',  label: 'Transfer',  icon: ArrowLeftRight },
  { path: '/history',   label: 'History',   icon: Clock },
  { path: '/profile',   label: 'Profile',   icon: User },
]

// Admin only:
{ path: '/admin', label: 'Admin Panel', icon: ShieldCheck }

// Logo section (top):
<div className="flex items-center gap-3 px-6 py-6 border-b border-white/6">
  <Landmark size={22} className="text-brand" />
  <span className="font-display font-bold text-xl text-brand">BankCore</span>
</div>

// Nav links (middle, flex-1 overflow-y-auto):
Use NavLink from react-router-dom:
<NavLink
  to={item.path}
  className={({ isActive }) =>
    `nav-link ${isActive ? 'active' : ''}`
  }
>
  <item.icon size={18} />
  {item.label}
</NavLink>

// User section (bottom):
<div className="p-4 border-t border-white/6">
  <div className="flex items-center gap-3 mb-3">
    <div className="w-9 h-9 rounded-full bg-brand/20 flex items-center justify-center
                    text-brand font-display font-semibold text-sm">
      {initials}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-app-text text-sm font-semibold truncate">{user.name}</p>
      <p className="text-app-muted text-xs truncate">{user.email}</p>
    </div>
    <button onClick={handleLogout} className="text-app-muted hover:text-danger transition-colors">
      <LogOut size={16} />
    </button>
  </div>
</div>
```

---

## Bottom Tab Bar (Mobile)

```tsx
// BottomTabBar.tsx — shown only on mobile (md:hidden)

const tabs = [
  { path: '/dashboard', icon: LayoutDashboard },
  { path: '/deposit',   icon: ArrowDownCircle },
  { path: '/withdraw',  icon: ArrowUpCircle },
  { path: '/transfer',  icon: ArrowLeftRight },
  { path: '/history',   icon: Clock },
]

<nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden
                bg-app-surface/90 backdrop-blur-xl
                border-t border-white/8 flex justify-around items-center
                py-3 px-2">
  {tabs.map(tab => (
    <NavLink to={tab.path} className={({ isActive }) =>
      `flex flex-col items-center p-2 rounded-xl transition-colors
       ${isActive ? 'text-brand' : 'text-app-muted'}`
    }>
      <tab.icon size={22} />
    </NavLink>
  ))}
</nav>
```

---

## Theme Toggle

```tsx
// ThemeToggle.tsx

const { theme, toggleTheme } = useTheme()

<button
  onClick={toggleTheme}
  className="fixed top-4 right-4 z-50 glass p-2.5 rounded-full
             text-app-muted hover:text-app-text transition-colors"
>
  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
</button>
```

useTheme.ts:
- Default: dark
- Toggle: add/remove class 'light' on document.body
- On mount: read from localStorage key 'bankcore-theme'
- On toggle: save to localStorage

---

## TransactionTable Component

```tsx
// TransactionTable.tsx
// Props: transactions: Transaction[], compact?: boolean, showPagination?: boolean

Format amount:
  deposit:    `+₦${formatNumber(amount)}` className="text-success font-semibold"
  withdrawal: `-₦${formatNumber(amount)}` className="text-danger font-semibold"
  transfer:   `↔ ₦${formatNumber(amount)}` className="text-brand font-semibold"

Format date:
  new Date(created_at).toLocaleDateString('en-NG', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  })

formatNumber helper:
  Number(amount).toLocaleString('en-NG', { minimumFractionDigits: 2 })
```

---

## BalanceCard Component

```tsx
// BalanceCard.tsx
// Props: account: Account

<div className="glass p-7 border-t-2 border-brand"
     style={{ boxShadow: '0 0 80px rgba(108, 71, 255, 0.15)' }}>
  <div className="flex items-start justify-between mb-6">
    <div>
      <p className="text-app-muted text-sm mb-1">Total Balance</p>
      <p className="font-display font-bold text-brand"
         style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>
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

formatAccountNumber: split 10 digits as "XXXX XXXX XX"
```

---

## Routing (App.tsx)

```tsx
<BrowserRouter>
  <QueryClientProvider client={queryClient}>
    <ThemeToggle />
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected — wrapped in AppLayout */}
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

      {/* Admin */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </QueryClientProvider>
</BrowserRouter>
```

---

## Landing Page Sections Detail

### Navbar
```tsx
<nav className="sticky top-0 z-50 bg-land-bg/80 backdrop-blur-md
                border-b border-brand/8 px-6 py-4">
  <div className="max-w-6xl mx-auto flex items-center justify-between">
    <div className="flex items-center gap-2.5">
      <Landmark size={22} className="text-brand" />
      <span className="font-display font-bold text-xl text-brand">BankCore</span>
    </div>
    <div className="hidden md:flex items-center gap-8">
      <a href="#features"  className="text-land-secondary text-sm hover:text-land-text">Features</a>
      <a href="#how"       className="text-land-secondary text-sm hover:text-land-text">How It Works</a>
      <a href="#security"  className="text-land-secondary text-sm hover:text-land-text">Security</a>
    </div>
    <div className="flex items-center gap-3">
      <Link to="/login"    className="btn btn-ghost btn-sm" style={{color:'#0A0814', borderColor:'rgba(10,8,20,0.2)'}}>Sign In</Link>
      <Link to="/register" className="btn btn-sm rounded-full font-semibold px-5 py-2"
            style={{background:'#C8FF57', color:'#0A0814'}}>Get Started →</Link>
    </div>
  </div>
</nav>
```

### Hero Section
```tsx
<section className="landing-page min-h-screen flex items-center px-6 pt-8 pb-20 relative overflow-hidden">
  {/* Soft bg glow */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                  w-[800px] h-[800px] rounded-full pointer-events-none"
       style={{background:'radial-gradient(circle, rgba(108,71,255,0.08) 0%, transparent 65%)'}} />

  <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
    <div className="fade-up">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-2 bg-brand/10 text-brand
                      border border-brand/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
        🏦 The Future of Banking
      </div>

      <h1 className="font-display leading-[1.05] text-land-text mb-6"
          style={{fontWeight:800, fontSize:'clamp(48px, 7vw, 84px)'}}>
        Banking that<br />
        works for <span className="text-brand">you.</span>
      </h1>

      <p className="text-land-secondary text-lg mb-8 max-w-md leading-relaxed">
        Secure, fast, and modern. Manage your money, track transactions,
        and transfer funds with confidence.
      </p>

      <div className="flex items-center gap-4 mb-10">
        <Link to="/register"
              className="btn btn-lg rounded-full font-bold"
              style={{background:'#C8FF57', color:'#0A0814'}}>
          Get Started →
        </Link>
        <button className="btn btn-ghost btn-lg"
                style={{color:'#0A0814', borderColor:'rgba(10,8,20,0.15)'}}>
          Watch Demo
        </button>
      </div>

      <div className="flex items-center gap-6 text-land-muted text-sm">
        <span>✓ 900K+ customers</span>
        <span>✓ 97% satisfaction</span>
        <span>✓ ₦300B+ managed</span>
      </div>
    </div>

    {/* Right: mockup card */}
    <div className="relative flex justify-center">
      {/* Floating dashboard mockup */}
      <div className="relative" style={{transform:'rotate(-3deg)'}}>
        <div className="rounded-3xl p-6 shadow-glow-brand"
             style={{background:'#0F0D1F', border:'1px solid rgba(108,71,255,0.3)',
                     width:300, minHeight:180}}>
          <p className="text-app-muted text-xs mb-1">Total Balance</p>
          <p className="font-display font-bold text-brand text-4xl mb-4">₦584,320.00</p>
          <p className="font-display text-app-muted text-sm tracking-widest">2034 5678 90</p>
          <div className="flex justify-between mt-4">
            <span className="badge badge-deposit">Savings</span>
            <span className="text-app-muted text-xs">BankCore</span>
          </div>
        </div>

        {/* Floating notification */}
        <div className="absolute -top-12 -right-8 glass px-4 py-3 rounded-2xl text-sm"
             style={{minWidth:180, transform:'rotate(3deg)'}}>
          <p className="text-success font-semibold text-xs">+₦50,000.00</p>
          <p className="text-app-muted text-xs">Deposit received</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Stats Bar
```tsx
<section style={{background:'#0A0814'}} className="py-12 px-6">
  <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
    {[
      { value: '900K+', label: 'Customers' },
      { value: '97%',   label: 'Satisfaction' },
      { value: '85%',   label: 'YoY Growth' },
      { value: '₦300B', label: 'Managed' },
    ].map(stat => (
      <div key={stat.label}>
        <p className="font-display font-bold text-brand"
           style={{fontSize:'clamp(28px, 4vw, 40px)'}}>{stat.value}</p>
        <p className="text-app-muted text-sm mt-1">{stat.label}</p>
      </div>
    ))}
  </div>
</section>
```

---

## File Checklist

```
client/src/
  api/
    axiosInstances.ts       ✓
    auth.api.ts             ✓
    transaction.api.ts      ✓
  components/
    ui/
      Button.tsx            ✓
      Input.tsx             ✓
      Card.tsx              ✓
    layout/
      AppLayout.tsx         ✓
      Sidebar.tsx           ✓
      BottomTabBar.tsx      ✓
    TransactionTable.tsx    ✓
    BalanceCard.tsx         ✓
    StatsCard.tsx           ✓
    BalanceChart.tsx        ✓
    ThemeToggle.tsx         ✓
  pages/
    LandingPage.tsx         ✓  (NEW)
    Login.tsx               ✓
    Register.tsx            ✓
    Dashboard.tsx           ✓
    Deposit.tsx             ✓
    Withdraw.tsx            ✓
    Transfer.tsx            ✓
    History.tsx             ✓
    Profile.tsx             ✓  (NEW)
    Admin.tsx               ✓
  hooks/
    useAuth.ts              ✓
    useAccount.ts           ✓
    useTheme.ts             ✓
  store/
    auth.store.ts           ✓
  types/
    index.ts                ✓
  guards/
    ProtectedRoute.tsx      ✓
    AdminRoute.tsx          ✓
  App.tsx                   ✓
  main.tsx                  ✓
  index.css                 ✓
```

---

## Critical Rules for Claude Code

1. **Orbs are real DOM divs** — never CSS pseudo elements. The divs must render
   before any content div. This is what makes glassmorphism work.

2. **Use CSS classes from index.css** — glass, glass-strong, sidebar, input-field,
   btn, btn-primary, nav-link active, badge — all defined in CSS.
   Use Tailwind for layout (flex, grid, gap, padding, margin, width).
   Use inline styles only for clamp() font sizes and exact box-shadow values.

3. **Never hardcode white backgrounds on cards** — glass cards get their
   lightness from the orbs showing through the blur.

4. **All z-index must be correct:**
   - Orbs: z-0
   - Sidebar: z-40
   - Content: z-10
   - Bottom tab bar: z-40
   - Theme toggle: z-50
   - Modals/overlays: z-50+

5. **NavLink active class** — use the className function form:
   `className={({ isActive }) => \`nav-link \${isActive ? 'active' : ''}\`}`

6. **Landing page** is NOT wrapped in AppLayout — it has its own navbar/footer
   and uses the light (#F5F3FF) background.

7. **Profile page** must be added to routing and sidebar nav.

8. **After building**, run `npm run dev` and verify:
   - Landing page loads at /
   - Login page shows orbs and glass card (not flat grey)
   - Dashboard shows sidebar with icons
   - All routes are accessible
