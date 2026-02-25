import { apiClient } from '@/lib/config/api.config'
import { authService } from '@/services/auth.service'
import type { Listing, ModerationLog, ModerationQueue } from '@/lib/types'

/** Queue item enrichi avec le listing complet (pour affichage) */
export type ModerationQueueItemWithListing = ModerationQueue & { listing: Listing }

export const moderationService = {
  getQueue: async (): Promise<ModerationQueueItemWithListing[]> => {
    const { data: queue } = await apiClient.get<ModerationQueue[]>('/api/v1/moderation/queue')
    const enriched = await Promise.all(
      queue.map(async (item) => {
        try {
          const { data: listing } = await apiClient.get<Listing>(
            `/api/v1/listings/${item.listingId}`
          )
          let seller = undefined
          if (listing.sellerId) {
            seller = await authService.getUser(listing.sellerId) ?? undefined
          }
          return { ...item, listing: { ...listing, seller } }
        } catch {
          return { ...item, listing: null as unknown as Listing }
        }
      })
    )
    return enriched.filter((item) => item.listing != null) as ModerationQueueItemWithListing[]
  },

  getLogs: async (): Promise<ModerationLog[]> => {
    const { data: logs } = await apiClient.get<ModerationLog[]>('/api/v1/moderation/logs')
    const enriched = await Promise.all(
      logs.map(async (log) => {
        const [listingRes, adminUser] = await Promise.all([
          apiClient.get<Listing>(`/api/v1/listings/${log.listingId}`).catch(() => null),
          authService.getUser(log.adminId),
        ])
        const listing = listingRes?.data
        let seller = undefined
        if (listing?.sellerId) {
          seller = (await authService.getUser(listing.sellerId)) ?? undefined
        }
        return {
          ...log,
          listing: listing ? { ...listing, seller } : undefined,
          admin: adminUser ?? undefined,
        }
      })
    )
    return enriched
  },

  approve: async (id: string): Promise<{ success: boolean; listingId: string }> => {
    const { data } = await apiClient.post(`/api/v1/moderation/${id}/approve`)
    return data
  },

  reject: async (id: string, reason: string): Promise<{ success: boolean; listingId: string }> => {
    const { data } = await apiClient.post(`/api/v1/moderation/${id}/reject`, { reason })
    return data
  },
}
