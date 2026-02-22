import { useState } from 'react'
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '@/hooks/use-categories'
import type { Category, CategoryFormData } from '@/lib/types'
import { CategoriesTable } from '@/components/categories/CategoriesTable'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { FolderTree, Plus } from 'lucide-react'
import { toast } from 'sonner'

type CategoryDialogMode = 'create' | 'edit' | 'delete' | null

export function CategoriesManagementPage() {
  const { data: categories = [], isLoading } = useCategories()
  const createMutation = useCreateCategory()
  const updateMutation = useUpdateCategory()
  const deleteMutation = useDeleteCategory()

  const [dialogMode, setDialogMode] = useState<CategoryDialogMode>(null)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState<CategoryFormData>({ name: '', description: '' })

  const getCategoryListingsCount = (categoryId: string) => {
    const category = categories.find((c) => c.id === categoryId)
    return category?._count?.listings || 0
  }

  const openCreateDialog = () => {
    setFormData({ name: '', description: '' })
    setDialogMode('create')
  }

  const openEditDialog = (category: Category) => {
    setSelectedCategory(category)
    setFormData({ name: category.name, description: category.description || '' })
    setDialogMode('edit')
  }

  const openDeleteDialog = (category: Category) => {
    setSelectedCategory(category)
    setDialogMode('delete')
  }

  const closeDialog = () => {
    setDialogMode(null)
    setSelectedCategory(null)
    setFormData({ name: '', description: '' })
  }

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      toast.error('Le nom de la catégorie est requis')
      return
    }

    if (dialogMode === 'create') {
      await createMutation.mutateAsync(formData)
    } else if (dialogMode === 'edit' && selectedCategory) {
      await updateMutation.mutateAsync({ id: selectedCategory.id, data: formData })
    }

    closeDialog()
  }

  const handleDelete = async () => {
    if (!selectedCategory) return

    try {
      await deleteMutation.mutateAsync(selectedCategory.id)
      closeDialog()
    } catch (error) {
      // Error is already handled by the mutation hook
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <FolderTree className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Gestion des catégories</h1>
            <p className="text-muted-foreground">
              Créez, modifiez et supprimez les catégories d'annonces
            </p>
          </div>
        </div>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle catégorie
        </Button>
      </div>

      <CategoriesTable
        categories={categories}
        getListingsCount={getCategoryListingsCount}
        onEdit={openEditDialog}
        onDelete={openDeleteDialog}
      />

      {/* Create/Edit Dialog */}
      <Dialog
        open={dialogMode === 'create' || dialogMode === 'edit'}
        onOpenChange={closeDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogMode === 'create' ? 'Créer une catégorie' : 'Modifier la catégorie'}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === 'create'
                ? 'Ajoutez une nouvelle catégorie pour classer les annonces'
                : 'Modifiez les informations de la catégorie'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Nom de la catégorie <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Ex: Figurines, Posters..."
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Décrivez le type d'objets dans cette catégorie..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Annuler
            </Button>
            <Button onClick={handleSubmit} disabled={!formData.name.trim()}>
              {dialogMode === 'create' ? 'Créer' : 'Enregistrer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={dialogMode === 'delete'} onOpenChange={closeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer la catégorie "{selectedCategory?.name}" ?
              {selectedCategory && getCategoryListingsCount(selectedCategory.id) > 0 && (
                <span className="block mt-2 text-destructive font-medium">
                  ⚠️ Cette catégorie contient des annonces et ne peut pas être supprimée.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={
                selectedCategory ? getCategoryListingsCount(selectedCategory.id) > 0 : true
              }
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
