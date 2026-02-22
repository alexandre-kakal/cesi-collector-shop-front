import { create } from 'zustand'
import type { Category, CategoryFormData } from '@/lib/types'
import { mockCategories } from '@/lib/mock-data'
import { useListingsStore } from './listingsStore'

type CategoriesState = {
  categories: Category[]
  getCategoryById: (id: string) => Category | undefined
  getCategoryListingsCount: (categoryId: string) => number
  createCategory: (data: CategoryFormData) => Category
  updateCategory: (id: string, data: CategoryFormData) => void
  deleteCategory: (id: string) => void
}

export const useCategoriesStore = create<CategoriesState>()((set, get) => ({
  categories: [...mockCategories],

  getCategoryById: (id: string) => {
    return get().categories.find((c) => c.id === id)
  },

  getCategoryListingsCount: (categoryId: string) => {
    const listings = useListingsStore.getState().listings
    return listings.filter((l) => l.categoryId === categoryId).length
  },

  createCategory: (data: CategoryFormData) => {
    const newCategory: Category = {
      id: `category-${Date.now()}`,
      name: data.name,
      description: data.description || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    set((state) => ({
      categories: [...state.categories, newCategory],
    }))

    return newCategory
  },

  updateCategory: (id: string, data: CategoryFormData) => {
    set((state) => ({
      categories: state.categories.map((category) =>
        category.id === id
          ? {
              ...category,
              ...data,
              updatedAt: new Date(),
            }
          : category
      ),
    }))
  },

  deleteCategory: (id: string) => {
    // Check if category has listings
    const listingsCount = get().getCategoryListingsCount(id)
    if (listingsCount > 0) {
      throw new Error('Cannot delete category with linked listings')
    }

    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    }))
  },
}))
