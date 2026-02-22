import { useState, useMemo } from 'react'
import { useListingsStore } from '@/stores/listingsStore'
import { useModerationStore } from '@/stores/moderationStore'
import { useAuthStore } from '@/stores/authStore'
import { enrichListings } from '@/lib/mock-data'
import type { Listing } from '@/lib/types'
import { ListingStatus } from '@/lib/types'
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
  const user = useAuthStore((state) => state.user)
  const allListings = useListingsStore((state) => state.listings)
  const approveListing = useModerationStore((state) => state.approveListing)
  const rejectListing = useModerationStore((state) => state.rejectListing)

  const [listingToReject, setListingToReject] = useState<Listing | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')

  const enrichedListings = useMemo(
    () =>
      enrichListings(allListings.filter((l) => l.status === ListingStatus.PENDING)).sort(
        (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
      ),
    [allListings]
  )

  const handleApprove = (listing: Listing) => {
    if (!user) return

    approveListing(user.id, listing.id)
    toast.success(`Annonce "${listing.title}" approuvée avec succès !`)
  }

  const handleRejectClick = (listing: Listing) => {
    setListingToReject(listing)
    setRejectionReason('')
  }

  const confirmReject = () => {
    if (!user || !listingToReject) return

    if (!rejectionReason.trim()) {
      toast.error('Veuillez indiquer un motif de rejet')
      return
    }

    rejectListing(user.id, listingToReject.id, rejectionReason)
    toast.success(`Annonce "${listingToReject.title}" rejetée`)
    setListingToReject(null)
    setRejectionReason('')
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
          {enrichedListings.length} en attente
        </Badge>
      </div>

      {enrichedListings.length > 0 && (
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
        listings={enrichedListings}
        onApprove={handleApprove}
        onReject={handleRejectClick}
      />

      {/* Reject Dialog */}
      <Dialog open={!!listingToReject} onOpenChange={() => setListingToReject(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rejeter l'annonce</DialogTitle>
            <DialogDescription>
              Indiquez le motif de rejet pour l'annonce "{listingToReject?.title}".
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
            <Button variant="outline" onClick={() => setListingToReject(null)}>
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
