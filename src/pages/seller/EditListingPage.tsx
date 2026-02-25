import { useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ListingForm } from '@/components/listings/ListingForm'
import { useListing, useUpdateListing } from '@/hooks/use-listings'
import { mediaService } from '@/services/media.service'
import { useSession } from '@/hooks/use-auth'
import type { ListingFormData } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export function EditListingPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: user } = useSession()
  const { data: listing, isLoading } = useListing(id || '')
  const updateMutation = useUpdateListing()

  useEffect(() => {
    if (!isLoading && (!listing || listing.sellerId !== user?.id)) {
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
    await updateMutation.mutateAsync({
      id: listing.id,
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        categoryId: data.categoryId,
      },
    })

    const filesToUpload = data.photos.filter((p): p is File => p instanceof File)
    for (const file of filesToUpload) {
      await mediaService.upload(file, listing.id)
    }

    navigate('/seller/listings')
  }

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
              photos: (listing.photos ?? [])
                .sort((a, b) => a.order - b.order)
                .map((p) => {
                  const url =
                    p.media?.variants?.find((v) => v.variantType === 'OPTIMIZED')?.url ||
                    p.media?.originalUrl ||
                    ''
                  return url ? { id: p.mediaId, url } : null
                })
                .filter((x): x is { id: string; url: string } => x !== null),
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
