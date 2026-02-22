import { apiClient } from '@/lib/config/api.config'
import type { User, Role } from '@/lib/types'

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  password: string
  name: string
  role: Role
}

export interface AuthResponse {
  user: User
  session: any
  tokens: {
    accessToken: string
    refreshToken: string
  }
}

export const authService = {
  login: async (dto: LoginDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/api/auth/sign-in/email', dto)

    // Stocker les tokens
    localStorage.setItem('accessToken', data.tokens.accessToken)
    localStorage.setItem('refreshToken', data.tokens.refreshToken)

    return data
  },

  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem('refreshToken')
    await apiClient.post('/api/auth/logout', { refreshToken })

    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  },

  getSession: async (): Promise<User | null> => {
    const { data } = await apiClient.get('/api/auth/get-session')
    return data.user || null
  },

  register: async (dto: RegisterDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/api/auth/sign-up/email', dto)

    // Stocker les tokens
    localStorage.setItem('accessToken', data.tokens.accessToken)
    localStorage.setItem('refreshToken', data.tokens.refreshToken)

    return data
  },
}
