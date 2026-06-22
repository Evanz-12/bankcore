import axios from 'axios'
import { useAuthStore } from '../store/auth.store'

export const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL ?? 'http://localhost:4001',
})

export const transactionApi = axios.create({
  baseURL: import.meta.env.VITE_TRANSACTION_API_URL ?? 'http://localhost:4002',
})

function attachAuthInterceptors(instance: typeof authApi) {
  instance.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        useAuthStore.getState().logout()
        window.location.href = '/login'
      }
      return Promise.reject(error)
    }
  )
}

attachAuthInterceptors(authApi)
attachAuthInterceptors(transactionApi)
