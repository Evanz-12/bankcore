/**
 * seed-test-data.js
 * Creates a test user + account + 23 backdated transactions (Jan–Jun 2026).
 * Run from the bankcore root: node seed-test-data.js
 * Requires Docker to be running with all containers up.
 */

const http = require('http')
const { execSync } = require('child_process')

function apiCall(method, port, path, body, token) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null
    const options = {
      hostname: 'localhost',
      port,
      path,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
      },
    }
    const req = http.request(options, (res) => {
      let raw = ''
      res.on('data', (c) => (raw += c))
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(raw) }) }
        catch { resolve({ status: res.statusCode, data: raw }) }
      })
    })
    req.on('error', reject)
    if (data) req.write(data)
    req.end()
  })
}

function psql(container, db, sql) {
  execSync(`docker exec -i ${container} psql -U postgres -d ${db}`, {
    input: sql,
    stdio: ['pipe', 'pipe', 'pipe'],
  })
}

async function main() {
  const NAME     = 'Alex Johnson'
  const EMAIL    = 'test@bankcore.com'
  const PASSWORD = 'BankCore2026!'

  console.log('\n── BankCore Test Data Seeder ─────────────────────\n')

  // ── 1. Register ──────────────────────────────────
  const reg = await apiCall('POST', 4001, '/register', { name: NAME, email: EMAIL, password: PASSWORD })
  if (reg.status === 201) {
    console.log('✅ User registered:', EMAIL)
  } else if (reg.status === 409 || JSON.stringify(reg.data).includes('already')) {
    console.log('ℹ️  User already exists — skipping registration')
  } else {
    console.error('❌ Register failed:', reg.data)
    process.exit(1)
  }

  // ── 2. Login ─────────────────────────────────────
  const login = await apiCall('POST', 4001, '/login', { email: EMAIL, password: PASSWORD })
  if (login.status !== 200) { console.error('❌ Login failed:', login.data); process.exit(1) }
  const token  = login.data.token
  const userId = login.data.user.id
  console.log('✅ Logged in  userId:', userId)

  // ── 3. Create / find account ──────────────────────
  let accountId, accountNumber
  const createAcc = await apiCall('POST', 4002, '/accounts', { account_type: 'savings' }, token)
  if (createAcc.status === 201) {
    accountId     = createAcc.data.account.id
    accountNumber = createAcc.data.account.account_number
    console.log('✅ Account created:', accountNumber)
  } else {
    const getAcc = await apiCall('GET', 4002, '/accounts', null, token)
    if (getAcc.data.accounts?.length) {
      accountId     = getAcc.data.accounts[0].id
      accountNumber = getAcc.data.accounts[0].account_number
      console.log('ℹ️  Using existing account:', accountNumber)
    } else {
      console.error('❌ Could not create or find account:', createAcc.data)
      process.exit(1)
    }
  }

  // ── 4. Seed transactions ──────────────────────────
  // Each row: [date, type, amount, from_id, to_id, balance_after]
  // deposit  → from=NULL, to=accountId
  // withdrawal → from=accountId, to=NULL
  // transfer out → from=accountId, to=NULL  (external payee — no FK required)
  // transfer in  → from=NULL, to=accountId  (external sender)

  const A = accountId
  const N = 'NULL'

  const txns = [
    ['2026-01-05 09:15:00', 'deposit',    500000,  N, A,  500000],
    ['2026-01-15 12:00:00', 'deposit',    200000,  N, A,  700000],
    ['2026-01-20 16:30:00', 'withdrawal',  85000,  A, N,  615000],
    ['2026-01-27 11:45:00', 'withdrawal',  32000,  A, N,  583000],
    ['2026-02-01 09:00:00', 'deposit',    200000,  N, A,  783000],
    ['2026-02-08 14:20:00', 'withdrawal',  45000,  A, N,  738000],
    ['2026-02-14 10:00:00', 'transfer',    30000,  A, N,  708000],
    ['2026-02-25 15:30:00', 'deposit',     60000,  N, A,  768000],
    ['2026-03-01 09:00:00', 'deposit',    200000,  N, A,  968000],
    ['2026-03-12 13:15:00', 'withdrawal',  55000,  A, N,  913000],
    ['2026-03-18 10:30:00', 'transfer',    25000,  N, A,  938000],
    ['2026-03-25 16:00:00', 'withdrawal',  40000,  A, N,  898000],
    ['2026-04-01 09:00:00', 'deposit',    200000,  N, A, 1098000],
    ['2026-04-07 14:45:00', 'withdrawal',  70000,  A, N, 1028000],
    ['2026-04-15 11:00:00', 'transfer',    50000,  A, N,  978000],
    ['2026-04-22 09:30:00', 'deposit',    150000,  N, A, 1128000],
    ['2026-05-01 09:00:00', 'deposit',    200000,  N, A, 1328000],
    ['2026-05-09 15:00:00', 'withdrawal',  65000,  A, N, 1263000],
    ['2026-05-16 10:15:00', 'transfer',    35000,  N, A, 1298000],
    ['2026-05-24 13:30:00', 'withdrawal',  48000,  A, N, 1250000],
    ['2026-06-01 09:00:00', 'deposit',    200000,  N, A, 1450000],
    ['2026-06-05 14:00:00', 'withdrawal',  55000,  A, N, 1395000],
    ['2026-06-10 11:30:00', 'transfer',    20000,  A, N, 1375000],
  ]

  const fromVal = (v) => v === N ? 'NULL' : `'${v}'`
  const inserts = txns.map(([dt, type, amt, from, to, bal]) =>
    `INSERT INTO transactions (from_account_id, to_account_id, type, amount, balance_after, created_at) ` +
    `VALUES (${fromVal(from)}, ${fromVal(to)}, '${type}', ${amt}, ${bal}, '${dt}');`
  ).join('\n')

  const sql = `
-- Clear existing seed data for this account
DELETE FROM transactions
  WHERE from_account_id = '${A}' OR to_account_id = '${A}';

-- Insert backdated transactions
${inserts}

-- Set final balance
UPDATE accounts SET balance = 1375000.00 WHERE id = '${A}';
  `.trim()

  try {
    psql('transaction_db', 'transaction_db', sql)
    console.log(`✅ Seeded ${txns.length} transactions (Jan – Jun 2026)`)
  } catch (err) {
    console.error('❌ SQL seed failed:', err.message)
    process.exit(1)
  }

  console.log('\n─────────────────────────────────────────────────')
  console.log('  TEST ACCOUNT CREDENTIALS')
  console.log('─────────────────────────────────────────────────')
  console.log(`  Name     : ${NAME}`)
  console.log(`  Email    : ${EMAIL}`)
  console.log(`  Password : ${PASSWORD}`)
  console.log(`  Account  : ${accountNumber}`)
  console.log(`  Balance  : ₦1,375,000.00`)
  console.log(`  Txns     : 23  (Jan 5 – Jun 10, 2026)`)
  console.log('─────────────────────────────────────────────────\n')
}

main().catch((err) => { console.error(err); process.exit(1) })
