import { apiClient } from '@/lib/config/api.config'
import type { Listing, ModerationLog } from '@/lib/types'

export const moderationService = {
  getQueue: async (): Promise<Listing[]> => {
    const { data } = await apiClient.get('/api/v1/moderation/queue')
    return data
  },

  getLogs: async (): Promise<ModerationLog[]> => {
    const { data } = await apiClient.get('/api/v1/moderation/logs')
    return data
  },

  approve: async (id: string): Promise<Listing> => {
    const { data } = await apiClient.post(`/api/v1/moderation/${id}/approve`)
    return data
  },

  reject: async (id: string, reason: string): Promise<Listing> => {
    const { data } = await apiClient.post(`/api/v1/moderation/${id}/reject`, { reason })
    return data
  },
}
