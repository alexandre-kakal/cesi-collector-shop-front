import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useListings, useDeleteListing } from '@/hooks/use-listings'
import { useSession } from '@/hooks/use-auth'
import type { Listing } from '@/lib/types'
import { ListingStatus } from '@/lib/types'
import { ListingsTable } from '@/components/listings/ListingsTable'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'

export function MyListingsPage() {
  const { data: user } = useSession()
  const { data: allListings = [], isLoading } = useListings({ sellerId: user?.id })
  const deleteMutation = useDeleteListing()

  const [activeTab, setActiveTab] = useState<'all' | ListingStatus>('all')
  const [listingToDelete, setListingToDelete] = useState<Listing | null>(null)

  const myListings = useMemo(() => allListings, [allListings])

  const filteredListings = useMemo(
    () =>
      activeTab === 'all'
        ? myListings
        : myListings.filter((l) => l.status === activeTab),
    [myListings, activeTab]
  )

  const pendingCount = useMemo(
    () => myListings.filter((l) => l.status === ListingStatus.PENDING).length,
    [myListings]
  )
  const approvedCount = useMemo(
    () => myListings.filter((l) => l.status === ListingStatus.APPROVED).length,
    [myListings]
  )
  const rejectedCount = useMemo(
    () => myListings.filter((l) => l.status === ListingStatus.REJECTED).length,
    [myListings]
  )

  const handleDelete = (listing: Listing) => {
    setListingToDelete(listing)
  }

  const confirmDelete = async () => {
    if (listingToDelete) {
      await deleteMutation.mutateAsync(listingToDelete.id)
      setListingToDelete(null)
    }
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
          <h1 className="text-3xl font-bold mb-2">Mes annonces</h1>
          <p className="text-muted-foreground">
            Gérez vos annonces et suivez leur statut de modération
          </p>
        </div>
        <Link to="/seller/listings/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Créer une annonce
          </Button>
        </Link>
      </div>

      <Tabs className="mb-6">
        <TabsList>
          <TabsTrigger
            active={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
          >
            Toutes ({myListings.length})
          </TabsTrigger>
          <TabsTrigger
            active={activeTab === ListingStatus.PENDING}
            onClick={() => setActiveTab(ListingStatus.PENDING)}
          >
            En attente ({pendingCount})
          </TabsTrigger>
          <TabsTrigger
            active={activeTab === ListingStatus.APPROVED}
            onClick={() => setActiveTab(ListingStatus.APPROVED)}
          >
            Approuvées ({approvedCount})
          </TabsTrigger>
          <TabsTrigger
            active={activeTab === ListingStatus.REJECTED}
            onClick={() => setActiveTab(ListingStatus.REJECTED)}
          >
            Rejetées ({rejectedCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent>
          <ListingsTable listings={filteredListings} onDelete={handleDelete} />
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!listingToDelete} onOpenChange={() => setListingToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer l'annonce "{listingToDelete?.title}" ?
              Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setListingToDelete(null)}>
              Annuler
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
