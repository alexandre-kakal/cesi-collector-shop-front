import { useNavigate } from 'react-router-dom'
import { ListingForm } from '@/components/listings/ListingForm'
import { useCreateListing } from '@/hooks/use-listings'
import type { ListingFormData } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function CreateListingPage() {
  const navigate = useNavigate()
  const createMutation = useCreateListing()

  const handleSubmit = async (data: ListingFormData) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('description', data.description)
    formData.append('price', data.price.toString())
    formData.append('categoryId', data.categoryId)

    data.photos.forEach((file) => {
      formData.append('photos', file)
    })

    await createMutation.mutateAsync(formData)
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
