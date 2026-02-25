import { useNavigate } from 'react-router-dom'
import { ListingForm } from '@/components/listings/ListingForm'
import { useCreateListing } from '@/hooks/use-listings'
import { mediaService } from '@/services/media.service'
import type { ListingFormData } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function CreateListingPage() {
  const navigate = useNavigate()
  const createMutation = useCreateListing()

  const handleSubmit = async (data: ListingFormData) => {
    const listing = await createMutation.mutateAsync({
      title: data.title,
      description: data.description,
      price: data.price,
      categoryId: data.categoryId,
    })

    const filesToUpload = data.photos.filter((p): p is File => p instanceof File)
    for (const file of filesToUpload) {
      await mediaService.upload(file, listing.id)
    }

    navigate('/seller/listings')
  }

  return (
    <div className="max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Créer une annonce</CardTitle>
          <CardDescription>
            Remplissez les informations ci-dessous pour publier votre objet de collection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ListingForm
            onSubmit={handleSubmit}
            isSubmitting={createMutation.isPending}
            submitLabel="Publier l'annonce"
          />
        </CardContent>
      </Card>
    </div>
  )
}
