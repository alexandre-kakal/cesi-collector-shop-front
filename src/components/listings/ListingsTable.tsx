import { Link } from 'react-router-dom'
import { Listing, ListingStatus } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice, formatDate } from '@/lib/utils'
import { Edit, Trash2, Eye, AlertCircle } from 'lucide-react'

type ListingsTableProps = {
  listings: Listing[]
  onDelete: (listing: Listing) => void
}

export function ListingsTable({ listings, onDelete }: ListingsTableProps) {
  const getStatusBadge = (status: ListingStatus) => {
    switch (status) {
      case ListingStatus.APPROVED:
        return <Badge variant="success">Approuvée</Badge>
      case ListingStatus.PENDING:
        return <Badge variant="warning">En attente</Badge>
      case ListingStatus.REJECTED:
        return <Badge variant="destructive">Rejetée</Badge>
    }
  }

  const canEdit = (listing: Listing) => listing.status === ListingStatus.PENDING
  const canDelete = (listing: Listing) => listing.status === ListingStatus.PENDING

  if (listings.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Aucune annonce dans cette catégorie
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
              <th className="text-left p-4 font-semibold">Prix</th>
              <th className="text-left p-4 font-semibold">Statut</th>
              <th className="text-left p-4 font-semibold">Date</th>
              <th className="text-right p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((listing) => {
              const thumbnailUrl =
                listing.photos[0]?.media?.variants?.find((v) => v.variantType === 'THUMB')
                  ?.storageKey ||
                listing.photos[0]?.media?.storageKey ||
                'https://placehold.co/100x100?text=No+Image'

              return (
                <tr key={listing.id} className="border-t hover:bg-muted/30">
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
                    <span className="font-semibold">{formatPrice(listing.price)}</span>
                  </td>
                  <td className="p-4">{getStatusBadge(listing.status)}</td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {formatDate(listing.createdAt)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/listings/${listing.id}`}>
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      {canEdit(listing) && (
                        <Link to={`/seller/listings/${listing.id}/edit`}>
                          <Button size="sm" variant="ghost">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                      {canDelete(listing) && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => onDelete(listing)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Rejection Reasons */}
      {listings.some((l) => l.status === ListingStatus.REJECTED && l.rejectionReason) && (
        <div className="border-t p-4 bg-destructive/5">
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Motifs de rejet
          </h4>
          <ul className="space-y-2">
            {listings
              .filter((l) => l.status === ListingStatus.REJECTED && l.rejectionReason)
              .map((listing) => (
                <li key={listing.id} className="text-sm">
                  <span className="font-medium">{listing.title}:</span>{' '}
                  <span className="text-destructive">{listing.rejectionReason}</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  )
}
