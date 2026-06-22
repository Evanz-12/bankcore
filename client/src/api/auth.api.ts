import { authApi } from './axiosInstances'
import type { User } from '../types'

export interface RegisterPayload {
  name: string
  email: string
  password: string
  role: 'customer' | 'admin'
}

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
  message: string
}

export const register = (data: RegisterPayload) =>
  authApi.post('/register', data).then((r) => r.data)

export const login = (data: LoginPayload): Promise<LoginResponse> =>
  authApi.post<LoginResponse>('/login', data).then((r) => r.data)

export const getMe = (): Promise<User> =>
  authApi.get<User>('/me').then((r) => r.data)
