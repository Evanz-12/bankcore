import { transactionApi } from './axiosInstances'
import type { Account, PaginatedTransactions } from '../types'

interface AccountsResponse { accounts: Account[] }
interface AccountResponse { account: Account }
interface TransactionResponse { message: string; transaction: Record<string, unknown> }

export const createAccount = (data: { account_type: 'savings' | 'current' }): Promise<AccountResponse> =>
  transactionApi.post('/accounts', data).then((r) => r.data)

export const getAllAccounts = (): Promise<AccountsResponse> =>
  transactionApi.get('/accounts').then((r) => r.data)

export const getAccountById = (id: string): Promise<Account> =>
  transactionApi.get(`/accounts/${id}`).then((r) => r.data)

export const deposit = (data: { account_id: string; amount: number }): Promise<TransactionResponse> =>
  transactionApi.post('/transactions/deposit', data).then((r) => r.data)

export const withdraw = (data: { account_id: string; amount: number }): Promise<TransactionResponse> =>
  transactionApi.post('/transactions/withdraw', data).then((r) => r.data)

export const transfer = (data: {
  from_account_id: string
  to_account_number: string
  amount: number
}): Promise<TransactionResponse> =>
  transactionApi.post('/transactions/transfer', data).then((r) => r.data)

export const getHistory = (
  accountId: string,
  params: { page: number; limit: number; type?: string }
): Promise<PaginatedTransactions> =>
  transactionApi
    .get(`/transactions/history/${accountId}`, { params })
    .then((r) => r.data)

export const adminGetAll = (params: { page: number; limit: number }): Promise<PaginatedTransactions> =>
  transactionApi.get('/transactions/admin/all', { params }).then((r) => r.data)
