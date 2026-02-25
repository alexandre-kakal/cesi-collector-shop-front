import { apiClient } from "@/lib/config/api.config";
import type { Listing, ListingStatus } from "@/lib/types";

export interface ListingFilters {
  status?: ListingStatus;
  categoryId?: string;
  sellerId?: string;
  search?: string;
}

export interface CreateListingPayload {
  title: string;
  description?: string;
  price: number;
  categoryId: string;
}

export interface UpdateListingPayload {
  title?: string;
  description?: string;
  price?: number;
  categoryId?: string;
}

export const listingService = {
  findAll: async (filters?: ListingFilters): Promise<Listing[]> => {
    const { data } = await apiClient.get<{ items: Listing[] }>(
      "/api/v1/listings",
      { params: filters },
    );
    return Array.isArray(data?.items) ? data.items : [];
  },

  findOne: async (id: string): Promise<Listing> => {
    const { data } = await apiClient.get(`/api/v1/listings/${id}`);
    return data;
  },

  create: async (dto: CreateListingPayload): Promise<Listing> => {
    const { data } = await apiClient.post<Listing>("/api/v1/listings", dto);
    return data;
  },

  update: async (id: string, dto: UpdateListingPayload): Promise<Listing> => {
    const { data } = await apiClient.patch<Listing>(
      `/api/v1/listings/${id}`,
      dto,
    );
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/v1/listings/${id}`);
  },
};
