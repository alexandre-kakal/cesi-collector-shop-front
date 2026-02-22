import { apiClient } from '@/lib/config/api.config'
import type { Category, CategoryFormData } from '@/lib/types'

export const categoryService = {
  findAll: async (): Promise<Category[]> => {
    const { data } = await apiClient.get('/api/v1/categories')
    return data
  },

  findOne: async (id: string): Promise<Category> => {
    const { data } = await apiClient.get(`/api/v1/categories/${id}`)
    return data
  },

  create: async (dto: CategoryFormData): Promise<Category> => {
    const { data } = await apiClient.post('/api/v1/categories', dto)
    return data
  },

  update: async (id: string, dto: CategoryFormData): Promise<Category> => {
    const { data } = await apiClient.patch(`/api/v1/categories/${id}`, dto)
    return data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/v1/categories/${id}`)
  },
}
