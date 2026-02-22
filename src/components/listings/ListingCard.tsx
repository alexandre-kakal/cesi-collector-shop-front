import { Link } from 'react-router-dom'
import { Listing } from '@/lib/types'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'

type ListingCardProps = {
  listing: Listing
}

export function ListingCard({ listing }: ListingCardProps) {
  const thumbnailUrl =
    listing.photos[0]?.media?.variants?.find((v) => v.variantType === 'THUMB')?.storageKey ||
    listing.photos[0]?.media?.storageKey ||
    'https://placehold.co/400x300?text=No+Image'

  return (
    <Link to={`/listings/${listing.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={thumbnailUrl}
            alt={listing.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg line-clamp-1 mb-2">{listing.title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-2">
            {listing.description || 'Pas de description'}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{formatPrice(listing.price)}</span>
          <Badge variant="default">{listing.category?.name || 'Non catégorisé'}</Badge>
        </CardFooter>
      </Card>
    </Link>
  )
}
