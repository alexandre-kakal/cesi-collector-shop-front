import { useState, useMemo } from 'react'
import { useModerationQueue, useApproveListing, useRejectListing } from '@/hooks/use-moderation'
import type { ModerationQueueItemWithListing } from '@/services/moderation.service'
import { ModerationTable } from '@/components/moderation/ModerationTable'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Shield } from 'lucide-react'

export function ModerationDashboard() {
  const { data: queueItems = [], isLoading } = useModerationQueue()
  const approveMutation = useApproveListing()
  const rejectMutation = useRejectListing()

  const [itemToReject, setItemToReject] = useState<ModerationQueueItemWithListing | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')

  const sortedItems = useMemo(
    () =>
      [...queueItems].sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      ),
    [queueItems]
  )

  const handleApprove = async (item: ModerationQueueItemWithListing) => {
    await approveMutation.mutateAsync(item.id)
  }

  const handleRejectClick = (item: ModerationQueueItemWithListing) => {
    setItemToReject(item)
    setRejectionReason('')
  }

  const confirmReject = async () => {
    if (!itemToReject) return

    if (!rejectionReason.trim()) {
      toast.error('Veuillez indiquer un motif de rejet')
      return
    }

    await rejectMutation.mutateAsync({ id: itemToReject.id, reason: rejectionReason })
    setItemToReject(null)
    setRejectionReason('')
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">File de modération</h1>
          </div>
          <p className="text-muted-foreground">
            Examinez et modérez les annonces en attente de publication
          </p>
        </div>
        <Badge variant="outline" className="text-lg px-4 py-2">
          {sortedItems.length} en attente
        </Badge>
      </div>

      {sortedItems.length > 0 && (
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
          <h3 className="font-semibold text-sm mb-2">ℹ️ Consignes de modération</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Vérifiez que les photos sont claires et correspondent à l'objet</li>
            <li>• Assurez-vous que la description est suffisamment détaillée</li>
            <li>• Validez que le prix est cohérent avec le marché</li>
            <li>• Rejetez toute annonce inappropriée ou non conforme</li>
          </ul>
        </div>
      )}

      <ModerationTable
        items={sortedItems}
        onApprove={handleApprove}
        onReject={handleRejectClick}
      />

      {/* Reject Dialog */}
      <Dialog open={!!itemToReject} onOpenChange={() => setItemToReject(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rejeter l'annonce</DialogTitle>
            <DialogDescription>
              Indiquez le motif de rejet pour l'annonce "{itemToReject?.listing?.title}".
              Le vendeur recevra ce message.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="reason">Motif de rejet *</Label>
            <Textarea
              id="reason"
              placeholder="Expliquez pourquoi cette annonce est rejetée..."
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setItemToReject(null)}>
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={confirmReject}
              disabled={!rejectionReason.trim()}
            >
              Confirmer le rejet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
