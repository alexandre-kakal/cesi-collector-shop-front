import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useListing } from '@/hooks/use-listings'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { formatPrice, formatDate } from '@/lib/utils'
import { ArrowLeft, Mail, ChevronLeft, ChevronRight } from 'lucide-react'

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: listing, isLoading, isError } = useListing(id || '')

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  if (isError || !listing) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Annonce non trouvée</h1>
          <p className="text-muted-foreground mb-8">
            Cette annonce n'existe pas ou a été supprimée.
          </p>
          <Link to="/">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour au catalogue
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const photos = listing.photos.map((photo) => {
    const optimizedUrl =
      photo.media?.variants?.find((v) => v.variantType === 'OPTIMIZED')?.storageKey ||
      photo.media?.storageKey ||
      'https://placehold.co/800x600?text=No+Image'
    return optimizedUrl
  })

  const hasMultiplePhotos = photos.length > 1

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % photos.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour au catalogue
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Photo Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
            {photos.length > 0 ? (
              <>
                <img
                  src={photos[currentImageIndex]}
                  alt={`${listing.title} - Photo ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                {hasMultiplePhotos && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                      aria-label="Photo précédente"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                      aria-label="Photo suivante"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {photos.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentImageIndex
                              ? 'bg-white'
                              : 'bg-white/50 hover:bg-white/75'
                          }`}
                          aria-label={`Aller à la photo ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                Aucune photo disponible
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {hasMultiplePhotos && (
            <div className="grid grid-cols-4 gap-2">
              {photos.map((photo, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    index === currentImageIndex
                      ? 'border-primary'
                      : 'border-transparent hover:border-muted-foreground'
                  }`}
                >
                  <img
                    src={photo}
                    alt={`Miniature ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Listing Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-3xl font-bold">{listing.title}</h1>
              <Badge variant="default">{listing.category?.name || 'Non catégorisé'}</Badge>
            </div>
            <p className="text-4xl font-bold text-primary">{formatPrice(listing.price)}</p>
          </div>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {listing.description || 'Aucune description fournie'}
                </p>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2">Informations</h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Catégorie</dt>
                    <dd className="font-medium">{listing.category?.name}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Publiée le</dt>
                    <dd className="font-medium">{formatDate(listing.createdAt)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Vendeur</dt>
                    <dd className="font-medium">{listing.seller?.name || 'Anonyme'}</dd>
                  </div>
                </dl>
              </div>
            </CardContent>
          </Card>

          <Button size="lg" className="w-full">
            <Mail className="mr-2 h-5 w-5" />
            Contacter le vendeur
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Cette fonctionnalité sera bientôt disponible
          </p>
        </div>
      </div>
    </div>
  )
}
