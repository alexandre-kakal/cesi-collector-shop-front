import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ListingForm } from '@/components/listings/ListingForm'
import { useListingsStore } from '@/stores/listingsStore'
import { useAuthStore } from '@/stores/authStore'
import type { ListingFormData } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function CreateListingPage() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const createListing = useListingsStore((state) => state.createListing)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (data: ListingFormData) => {
    if (!user) return

    setIsSubmitting(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      createListing(user.id, data)
      toast.success('Annonce créée avec succès ! Elle est maintenant en attente de modération.')
      navigate('/seller/listings')
    } catch (error) {
      toast.error('Une erreur est survenue lors de la création de l\'annonce')
    } finally {
      setIsSubmitting(false)
    }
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
            isSubmitting={isSubmitting}
            submitLabel="Publier l'annonce"
          />
        </CardContent>
      </Card>
    </div>
  )
}
