import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { moderationService } from '@/services/moderation.service'

export const moderationKeys = {
  all: ['moderation'] as const,
  queue: () => [...moderationKeys.all, 'queue'] as const,
  logs: () => [...moderationKeys.all, 'logs'] as const,
}

export function useModerationQueue() {
  return useQuery({
    queryKey: moderationKeys.queue(),
    queryFn: moderationService.getQueue,
  })
}

export function useModerationLogs() {
  return useQuery({
    queryKey: moderationKeys.logs(),
    queryFn: moderationService.getLogs,
  })
}

export function useApproveListing() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: moderationService.approve,
    onSuccess: () => {
      toast.success('Annonce approuvée avec succès')
      queryClient.invalidateQueries({ queryKey: moderationKeys.queue() })
      queryClient.invalidateQueries({ queryKey: moderationKeys.logs() })
    },
    onError: () => {
      toast.error('Erreur lors de l\'approbation')
    },
  })
}

export function useRejectListing() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      moderationService.reject(id, reason),
    onSuccess: () => {
      toast.success('Annonce rejetée avec succès')
      queryClient.invalidateQueries({ queryKey: moderationKeys.queue() })
      queryClient.invalidateQueries({ queryKey: moderationKeys.logs() })
    },
    onError: () => {
      toast.error('Erreur lors du rejet')
    },
  })
}
