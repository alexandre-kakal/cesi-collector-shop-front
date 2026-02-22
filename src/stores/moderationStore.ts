import { create } from 'zustand'
import type { ModerationLog } from '@/lib/types'
import { ModerationAction, ListingStatus } from '@/lib/types'
import { mockModerationLogs } from '@/lib/mock-data'
import { useListingsStore } from './listingsStore'

type ModerationState = {
  logs: ModerationLog[]
  approveListing: (adminId: string, listingId: string) => void
  rejectListing: (adminId: string, listingId: string, reason: string) => void
  getLogsByListingId: (listingId: string) => ModerationLog[]
  getLogsByAction: (action: ModerationAction) => ModerationLog[]
}

export const useModerationStore = create<ModerationState>()((set, get) => ({
  logs: [...mockModerationLogs],

  approveListing: (adminId: string, listingId: string) => {
    // Update listing status
    useListingsStore.getState().updateListingStatus(listingId, ListingStatus.APPROVED)

    // Create moderation log
    const newLog: ModerationLog = {
      id: `log-${Date.now()}`,
      adminId,
      listingId,
      action: ModerationAction.APPROVE,
      reason: null,
      createdAt: new Date(),
    }

    set((state) => ({
      logs: [...state.logs, newLog],
    }))
  },

  rejectListing: (adminId: string, listingId: string, reason: string) => {
    // Update listing status with rejection reason
    useListingsStore.getState().updateListingStatus(listingId, ListingStatus.REJECTED, reason)

    // Create moderation log
    const newLog: ModerationLog = {
      id: `log-${Date.now()}`,
      adminId,
      listingId,
      action: ModerationAction.REJECT,
      reason,
      createdAt: new Date(),
    }

    set((state) => ({
      logs: [...state.logs, newLog],
    }))
  },

  getLogsByListingId: (listingId: string) => {
    return get().logs.filter((log) => log.listingId === listingId)
  },

  getLogsByAction: (action: ModerationAction) => {
    return get().logs.filter((log) => log.action === action)
  },
}))
