import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authService, type LoginDto, type RegisterDto } from '@/services/auth.service'

export const authKeys = {
  session: ['auth', 'session'] as const,
}

export function useSession() {
  return useQuery({
    queryKey: authKeys.session,
    queryFn: authService.getSession,
    retry: false,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.session, data.user)
      toast.success('Connexion réussie')

      // Redirect based on role
      if (data.user.role === 'ADMIN') {
        navigate('/admin/moderation')
      } else if (data.user.role === 'SELLER') {
        navigate('/seller/listings')
      } else {
        navigate('/')
      }
    },
    onError: () => {
      toast.error('Email ou mot de passe incorrect')
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.session, null)
      queryClient.clear()
      toast.success('Déconnexion réussie')
      navigate('/login')
    },
  })
}

export function useRegister() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.session, data.user)
      toast.success('Inscription réussie')

      // Redirect based on role
      if (data.user.role === 'ADMIN') {
        navigate('/admin/moderation')
      } else if (data.user.role === 'SELLER') {
        navigate('/seller/listings')
      } else {
        navigate('/')
      }
    },
    onError: () => {
      toast.error('Erreur lors de l\'inscription')
    },
  })
}
