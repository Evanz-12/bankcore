import { useQuery } from '@tanstack/react-query'
import { getAllAccounts } from '../api/transaction.api'

export function useAccount() {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['accounts'],
    queryFn: getAllAccounts,
  })

  return { accounts: data?.accounts ?? [], isLoading, refetch }
}
