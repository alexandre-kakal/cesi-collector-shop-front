import { apiClient } from '@/lib/config/api.config'
import type { MediaFile } from '@/lib/types'

export const mediaService = {
  upload: async (file: File, listingId?: string): Promise<MediaFile> => {
    const formData = new FormData()
    formData.append('file', file)
    const url = listingId
      ? `/api/v1/media/upload?listingId=${encodeURIComponent(listingId)}`
      : '/api/v1/media/upload'
    const { data } = await apiClient.post<MediaFile>(url, formData, {
      transformRequest: [(data, headers) => {
        if (data instanceof FormData) delete headers['Content-Type']
        return data
      }],
    })
    return data
  },
}
