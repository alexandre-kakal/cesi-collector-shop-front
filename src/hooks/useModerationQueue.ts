import { useModerationStore } from '@/stores/moderationStore'
import { useListingsStore } from '@/stores/listingsStore'
import { ListingStatus } from '@/lib/types'

export function useModerationQueue() {
  const moderationStore = useModerationStore()
  const getPendingListings = useListingsStore((state) => () =>
    state.getListingsByStatus(ListingStatus.PENDING)
  )

  return {
    ...moderationStore,
    getPendingListings,
  }
}
