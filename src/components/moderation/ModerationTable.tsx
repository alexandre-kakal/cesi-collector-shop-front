import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice, formatDateTime } from '@/lib/utils'
import { Check, X as XIcon, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ModerationQueueItemWithListing } from '@/services/moderation.service'

type ModerationTableProps = {
  items: ModerationQueueItemWithListing[]
  onApprove: (item: ModerationQueueItemWithListing) => void
  onReject: (item: ModerationQueueItemWithListing) => void
}

export function ModerationTable({ items, onApprove, onReject }: ModerationTableProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Aucune annonce en attente de modération
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 font-semibold">Photo</th>
              <th className="text-left p-4 font-semibold">Titre</th>
              <th className="text-left p-4 font-semibold">Vendeur</th>
              <th className="text-left p-4 font-semibold">Catégorie</th>
              <th className="text-left p-4 font-semibold">Prix</th>
              <th className="text-left p-4 font-semibold">Date création</th>
              <th className="text-right p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const listing = item.listing
              const photos = listing.photos ?? []
              const thumbnailUrl =
                photos[0]?.media?.variants?.find((v) => v.variantType === 'THUMB')?.url ||
                photos[0]?.media?.originalUrl ||
                'https://placehold.co/100x100?text=No+Image'

              return (
                <tr key={item.id} className="border-t hover:bg-muted/30">
                  <td className="p-4">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-muted">
                      <img
                        src={thumbnailUrl}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium">{listing.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {listing.description || 'Pas de description'}
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      <p className="font-medium">{listing.seller?.name || 'Anonyme'}</p>
                      <p className="text-muted-foreground">{listing.seller?.email}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant="outline">{listing.category?.name || 'Non catégorisé'}</Badge>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold">{formatPrice(listing.price)}</span>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {formatDateTime(listing.createdAt)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/listings/${listing.id}`} target="_blank">
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        onClick={() => onApprove(item)}
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Approuver
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => onReject(item)}
                      >
                        <XIcon className="h-4 w-4 mr-1" />
                        Rejeter
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
