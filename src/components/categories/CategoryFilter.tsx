import { Category } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type CategoryFilterProps = {
  categories: Category[]
  selectedCategoryId: string | null
  onSelectCategory: (categoryId: string | null) => void
  getListingsCount: (categoryId: string) => number
}

export function CategoryFilter({
  categories,
  selectedCategoryId,
  onSelectCategory,
  getListingsCount,
}: CategoryFilterProps) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold mb-4">Catégories</h3>
      <Button
        variant={selectedCategoryId === null ? 'default' : 'ghost'}
        className="w-full justify-start"
        onClick={() => onSelectCategory(null)}
      >
        Toutes les catégories
      </Button>
      {categories.map((category) => {
        const count = getListingsCount(category.id)
        return (
          <Button
            key={category.id}
            variant={selectedCategoryId === category.id ? 'default' : 'ghost'}
            className={cn('w-full justify-between')}
            onClick={() => onSelectCategory(category.id)}
          >
            <span>{category.name}</span>
            <Badge variant="secondary">{count}</Badge>
          </Button>
        )
      })}
    </div>
  )
}
