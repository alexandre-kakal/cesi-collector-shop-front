import { useModerationStore } from '@/stores/moderationStore'

export function useModerationLogs() {
  const logs = useModerationStore((state) => state.logs)
  const getLogsByListingId = useModerationStore((state) => state.getLogsByListingId)
  const getLogsByAction = useModerationStore((state) => state.getLogsByAction)

  return {
    logs,
    getLogsByListingId,
    getLogsByAction,
  }
}
