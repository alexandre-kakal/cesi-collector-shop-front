import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ListingForm } from '@/components/listings/ListingForm'
import { useListingsStore } from '@/stores/listingsStore'
import { useAuthStore } from '@/stores/authStore'
import type { ListingFormData } from '@/lib/types'
import { ListingStatus } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export function EditListingPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const listings = useListingsStore((state) => state.listings)
  const updateListing = useListingsStore((state) => state.updateListing)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const listing = listings.find((l) => l.id === id)

  useEffect(() => {
    // Redirect if listing doesn't exist, doesn't belong to user, or is not PENDING
    if (!listing || listing.sellerId !== user?.id || listing.status !== ListingStatus.PENDING) {
      toast.error('Cette annonce ne peut pas être modifiée')
      navigate('/seller/listings')
    }
  }, [listing, user, navigate])

  if (!listing) return null

  const handleSubmit = async (data: ListingFormData) => {
    setIsSubmitting(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      updateListing(listing.id, data)
      toast.success('Annonce modifiée avec succès !')
      navigate('/seller/listings')
    } catch (error) {
      toast.error('Une erreur est survenue lors de la modification')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Convert existing photos to File objects (mock for this demo)
  const defaultPhotos: File[] = []

  return (
    <div className="max-w-4xl">
      <Link
        to="/seller/listings"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour à mes annonces
      </Link>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Modifier l'annonce</CardTitle>
          <CardDescription>
            Modifiez les informations de votre annonce. Elle restera en attente de modération.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ListingForm
            defaultValues={{
              title: listing.title,
              description: listing.description || '',
              price: listing.price,
              categoryId: listing.categoryId,
              photos: defaultPhotos,
            }}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitLabel="Enregistrer les modifications"
          />
        </CardContent>
      </Card>
    </div>
  )
}
