import { useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ListingForm } from '@/components/listings/ListingForm'
import { useListing, useUpdateListing } from '@/hooks/use-listings'
import { useSession } from '@/hooks/use-auth'
import type { ListingFormData } from '@/lib/types'
import { ListingStatus } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export function EditListingPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: user } = useSession()
  const { data: listing, isLoading } = useListing(id || '')
  const updateMutation = useUpdateListing()

  useEffect(() => {
    // Redirect if listing doesn't exist, doesn't belong to user, or is not PENDING
    if (!isLoading && (!listing || listing.sellerId !== user?.id || listing.status !== ListingStatus.PENDING)) {
      toast.error('Cette annonce ne peut pas être modifiée')
      navigate('/seller/listings')
    }
  }, [listing, user, navigate, isLoading])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  if (!listing) return null

  const handleSubmit = async (data: ListingFormData) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('description', data.description)
    formData.append('price', data.price.toString())
    formData.append('categoryId', data.categoryId)

    data.photos.forEach((file) => {
      formData.append('photos', file)
    })

    await updateMutation.mutateAsync({ id: listing.id, data: formData })
    navigate('/seller/listings')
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
              photos: [],
            }}
            onSubmit={handleSubmit}
            isSubmitting={updateMutation.isPending}
            submitLabel="Enregistrer les modifications"
          />
        </CardContent>
      </Card>
    </div>
  )
}
