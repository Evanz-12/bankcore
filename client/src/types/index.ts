export interface User {
  id: string
  name: string
  email: string
  role: 'customer' | 'admin'
  created_at: string
}

export interface Account {
  id: string
  user_id: string
  account_number: string
  account_type: 'savings' | 'current'
  balance: string
  created_at: string
}

export interface Transaction {
  id: string
  account_id: string
  type: 'deposit' | 'withdrawal' | 'transfer'
  amount: string
  balance_after: string
  from_account_number?: string | null
  to_account_number?: string | null
  created_at: string
}

export interface PaginatedTransactions {
  transactions: Transaction[]
  pagination: {
    page: number
    limit: number
    total: number
  }
}
