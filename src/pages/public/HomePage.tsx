import { useState, useMemo } from 'react'
import { ListingGrid } from '@/components/listings/ListingGrid'
import { SearchBar } from '@/components/listings/SearchBar'
import { CategoryFilter } from '@/components/categories/CategoryFilter'
import { useListings } from '@/hooks/use-listings'
import { useCategories } from '@/hooks/use-categories'
import { ListingStatus } from '@/lib/types'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ArrowUpDown } from 'lucide-react'

type SortOption = 'date-desc' | 'date-asc' | 'price-asc' | 'price-desc'

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<SortOption>('date-desc')

  const { data: rawListings, isLoading: isLoadingListings } = useListings({ status: ListingStatus.APPROVED })
  const { data: rawCategories, isLoading: isLoadingCategories } = useCategories()

  const listings = useMemo(() => (Array.isArray(rawListings) ? rawListings : []), [rawListings])
  const categories = useMemo(() => (Array.isArray(rawCategories) ? rawCategories : []), [rawCategories])

  const getListingsCount = (categoryId: string) => {
    return listings.filter((l) => l.categoryId === categoryId).length
  }

  const filteredAndSortedListings = useMemo(() => {
    let result = [...listings]

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (listing) =>
          listing.title.toLowerCase().includes(query) ||
          listing.description?.toLowerCase().includes(query) ||
          listing.category?.name.toLowerCase().includes(query)
      )
    }

    // Filter by category
    if (selectedCategoryId) {
      result = result.filter((listing) => listing.categoryId === selectedCategoryId)
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        default:
          return 0
      }
    })

    return result
  }, [listings, searchQuery, selectedCategoryId, sortBy])

  const getSortLabel = (option: SortOption) => {
    switch (option) {
      case 'date-desc':
        return 'Plus récentes'
      case 'date-asc':
        return 'Plus anciennes'
      case 'price-asc':
        return 'Prix croissant'
      case 'price-desc':
        return 'Prix décroissant'
    }
  }

  if (isLoadingListings || isLoadingCategories) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Catalogue d'objets de collection</h1>
        <p className="text-muted-foreground">
          Découvrez notre sélection d'objets rares et uniques
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <CategoryFilter
              categories={categories}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              getListingsCount={getListingsCount}
            />
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  {getSortLabel(sortBy)}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortBy('date-desc')}>
                  Plus récentes
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('date-asc')}>
                  Plus anciennes
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-asc')}>
                  Prix croissant
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-desc')}>
                  Prix décroissant
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Results Count */}
          <div className="mb-4 text-sm text-muted-foreground">
            {filteredAndSortedListings.length} annonce(s) trouvée(s)
          </div>

          {/* Listings Grid */}
          <ListingGrid listings={filteredAndSortedListings} />
        </div>
      </div>
    </div>
  )
}
