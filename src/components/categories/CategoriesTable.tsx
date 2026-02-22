import { Category } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Edit, Trash2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'

type CategoriesTableProps = {
  categories: Category[]
  getListingsCount: (categoryId: string) => number
  onEdit: (category: Category) => void
  onDelete: (category: Category) => void
}

export function CategoriesTable({
  categories,
  getListingsCount,
  onEdit,
  onDelete,
}: CategoriesTableProps) {
  if (categories.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Aucune catégorie créée
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 font-semibold">Nom</th>
              <th className="text-left p-4 font-semibold">Description</th>
              <th className="text-left p-4 font-semibold">Annonces</th>
              <th className="text-left p-4 font-semibold">Date création</th>
              <th className="text-right p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => {
              const listingsCount = getListingsCount(category.id)
              const canDelete = listingsCount === 0

              return (
                <tr key={category.id} className="border-t hover:bg-muted/30">
                  <td className="p-4">
                    <span className="font-medium">{category.name}</span>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-muted-foreground max-w-md">
                      {category.description || 'Pas de description'}
                    </p>
                  </td>
                  <td className="p-4">
                    <Badge variant={listingsCount > 0 ? 'default' : 'secondary'}>
                      {listingsCount} annonce{listingsCount > 1 ? 's' : ''}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {formatDate(category.createdAt)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="ghost" onClick={() => onEdit(category)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className={
                          canDelete
                            ? 'text-destructive hover:text-destructive'
                            : 'opacity-50 cursor-not-allowed'
                        }
                        onClick={() => canDelete && onDelete(category)}
                        disabled={!canDelete}
                        title={
                          !canDelete
                            ? 'Impossible de supprimer une catégorie avec des annonces'
                            : 'Supprimer'
                        }
                      >
                        <Trash2 className="h-4 w-4" />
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
