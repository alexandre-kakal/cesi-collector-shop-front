import { create } from 'zustand'
import type { Listing, ListingFormData, ListingPhoto } from '@/lib/types'
import { ListingStatus, MediaStatus, VariantType } from '@/lib/types'
import { mockListings } from '@/lib/mock-data'

type ListingsState = {
  listings: Listing[]
  getListingById: (id: string) => Listing | undefined
  getListingsBySellerId: (sellerId: string) => Listing[]
  getListingsByStatus: (status: ListingStatus) => Listing[]
  getApprovedListings: () => Listing[]
  createListing: (sellerId: string, data: ListingFormData) => Listing
  updateListing: (id: string, data: Partial<ListingFormData>) => void
  deleteListing: (id: string) => void
  updateListingStatus: (id: string, status: ListingStatus, rejectionReason?: string) => void
}

export const useListingsStore = create<ListingsState>()((set, get) => ({
  listings: [...mockListings],

  getListingById: (id: string) => {
    return get().listings.find((l) => l.id === id)
  },

  getListingsBySellerId: (sellerId: string) => {
    return get().listings.filter((l) => l.sellerId === sellerId)
  },

  getListingsByStatus: (status: ListingStatus) => {
    return get().listings.filter((l) => l.status === status)
  },

  getApprovedListings: () => {
    return get().listings.filter((l) => l.status === ListingStatus.APPROVED)
  },

  createListing: (sellerId: string, data: ListingFormData) => {
    const newId = `listing-${Date.now()}`

    // Mock photo upload
    const photos: ListingPhoto[] = data.photos.map((file, index) => {
      const mediaId = `media-${Date.now()}-${index}`
      const photoId = `photo-${newId}-${index}`

      // Create mock media file
      const mockMedia = {
        id: mediaId,
        uploadedBy: sellerId,
        listingId: newId,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        storageKey: `https://picsum.photos/seed/${mediaId}/800/600`,
        status: MediaStatus.READY,
        variants: [
          {
            id: `variant-${mediaId}`,
            mediaFileId: mediaId,
            variantType: VariantType.THUMB,
            storageKey: `https://picsum.photos/seed/${mediaId}/200/200`,
            width: 200,
            height: 200,
            size: 50000,
            createdAt: new Date(),
          },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      return {
        id: photoId,
        listingId: newId,
        mediaId,
        order: index,
        createdAt: new Date(),
        media: mockMedia,
      }
    })

    const newListing: Listing = {
      id: newId,
      title: data.title,
      description: data.description,
      price: data.price,
      categoryId: data.categoryId,
      sellerId,
      status: ListingStatus.PENDING,
      photos,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    set((state) => ({
      listings: [...state.listings, newListing],
    }))

    return newListing
  },

  updateListing: (id: string, data: Partial<ListingFormData>) => {
    const { photos, ...updateData } = data
    set((state) => ({
      listings: state.listings.map((listing) =>
        listing.id === id
          ? {
              ...listing,
              ...updateData,
              updatedAt: new Date(),
            }
          : listing
      ),
    }))
  },

  deleteListing: (id: string) => {
    set((state) => ({
      listings: state.listings.filter((l) => l.id !== id),
    }))
  },

  updateListingStatus: (id: string, status: ListingStatus, rejectionReason?: string) => {
    set((state) => ({
      listings: state.listings.map((listing) =>
        listing.id === id
          ? {
              ...listing,
              status,
              rejectionReason: status === ListingStatus.REJECTED ? rejectionReason : undefined,
              updatedAt: new Date(),
            }
          : listing
      ),
    }))
  },
}))
