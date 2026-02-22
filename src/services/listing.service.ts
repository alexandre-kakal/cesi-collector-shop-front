import { apiClient } from '@/lib/config/api.config'
import type { Listing, ListingStatus } from '@/lib/types'

export interface ListingFilters {
  status?: ListingStatus
  categoryId?: string
  sellerId?: string
  search?: string
}

export const listingService = {
  findAll: async (filters?: ListingFilters): Promise<Listing[]> => {
    const { data } = await apiClient.get('/api/v1/listings', { params: filters })
    return data
  },

  findOne: async (id: string): Promise<Listing> => {
    const { data } = await apiClient.get(`/api/v1/listings/${id}`)
    return data
  },

  create: async (dto: FormData): Promise<Listing> => {
    const { data } = await apiClient.post('/api/v1/listings', dto, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  update: async (id: string, dto: FormData): Promise<Listing> => {
    const { data } = await apiClient.patch(`/api/v1/listings/${id}`, dto, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/v1/listings/${id}`)
  },
}
