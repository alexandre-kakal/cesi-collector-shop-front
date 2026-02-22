import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { categoryService } from '@/services/category.service'
import type { CategoryFormData } from '@/lib/types'

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  details: () => [...categoryKeys.all, 'detail'] as const,
  detail: (id: string) => [...categoryKeys.details(), id] as const,
}

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.lists(),
    queryFn: categoryService.findAll,
  })
}

export function useCategory(id: string) {
  return useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => categoryService.findOne(id),
    enabled: !!id,
  })
}

export function useCreateCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: categoryService.create,
    onSuccess: () => {
      toast.success('Catégorie créée avec succès')
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
    },
    onError: () => {
      toast.error('Erreur lors de la création')
    },
  })
}

export function useUpdateCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CategoryFormData }) =>
      categoryService.update(id, data),
    onSuccess: (_, { id }) => {
      toast.success('Catégorie modifiée avec succès')
      queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
    },
    onError: () => {
      toast.error('Erreur lors de la modification')
    },
  })
}

export function useDeleteCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: categoryService.delete,
    onSuccess: () => {
      toast.success('Catégorie supprimée avec succès')
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
    },
    onError: () => {
      toast.error('Erreur lors de la suppression')
    },
  })
}
