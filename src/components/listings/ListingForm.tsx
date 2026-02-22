import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { PhotoUpload } from './PhotoUpload'
import { useCategoriesStore } from '@/stores/categoriesStore'
import { ListingFormData } from '@/lib/types'

const listingSchema = z.object({
  title: z.string().min(5, 'Le titre doit contenir au moins 5 caractères'),
  description: z.string().min(20, 'La description doit contenir au moins 20 caractères'),
  price: z.number().min(0.01, 'Le prix doit être supérieur à 0'),
  categoryId: z.string().min(1, 'Veuillez sélectionner une catégorie'),
  photos: z.array(z.any()).min(1, 'Au moins 1 photo est requise'),
})

type ListingFormProps = {
  defaultValues?: Partial<ListingFormData>
  onSubmit: (data: ListingFormData) => void
  isSubmitting?: boolean
  submitLabel?: string
}

export function ListingForm({
  defaultValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Publier l\'annonce',
}: ListingFormProps) {
  const categories = useCategoriesStore((state) => state.categories)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ListingFormData>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      title: defaultValues?.title || '',
      description: defaultValues?.description || '',
      price: defaultValues?.price || 0,
      categoryId: defaultValues?.categoryId || '',
      photos: defaultValues?.photos || [],
    },
  })

  const photos = watch('photos')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">
          Titre de l'annonce <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          placeholder="Ex: Figurine Star Wars Boba Fett 1980"
          {...register('title')}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Décrivez votre objet en détail : état, histoire, particularités..."
          rows={6}
          {...register('description')}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      {/* Price and Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="price">
            Prix (€) <span className="text-destructive">*</span>
          </Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register('price', { valueAsNumber: true })}
          />
          {errors.price && (
            <p className="text-sm text-destructive">{errors.price.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="categoryId">
            Catégorie <span className="text-destructive">*</span>
          </Label>
          <Select id="categoryId" {...register('categoryId')}>
            <option value="">Sélectionnez une catégorie</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
          {errors.categoryId && (
            <p className="text-sm text-destructive">{errors.categoryId.message}</p>
          )}
        </div>
      </div>

      {/* Photos */}
      <div className="space-y-2">
        <Label>
          Photos <span className="text-destructive">*</span>
        </Label>
        <PhotoUpload
          photos={photos}
          onChange={(newPhotos) => setValue('photos', newPhotos, { shouldValidate: true })}
        />
        {errors.photos && (
          <p className="text-sm text-destructive">{errors.photos.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="flex items-center gap-4 pt-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Publication...' : submitLabel}
        </Button>
        <p className="text-sm text-muted-foreground">
          * Champs obligatoires
        </p>
      </div>

      <div className="bg-muted p-4 rounded-lg text-sm">
        <p className="font-medium mb-2">ℹ️ Informations importantes :</p>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          <li>Votre annonce sera soumise à modération avant publication</li>
          <li>Vous serez notifié par email du résultat de la modération</li>
          <li>Les annonces approuvées seront visibles publiquement</li>
          <li>Vous pourrez modifier ou supprimer vos annonces en attente</li>
        </ul>
      </div>
    </form>
  )
}
