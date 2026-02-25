import { useState, useCallback } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ExistingPhoto } from '@/lib/types'

type PhotoItem = File | ExistingPhoto

function isFile(p: PhotoItem): p is File {
  return p instanceof File
}

type PhotoUploadProps = {
  photos: PhotoItem[]
  onChange: (photos: PhotoItem[]) => void
  maxPhotos?: number
}

export function PhotoUpload({ photos, onChange, maxPhotos = 5 }: PhotoUploadProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return

      const newFiles = Array.from(files).filter((file) => file.type.startsWith('image/'))
      const remainingSlots = maxPhotos - photos.length
      const filesToAdd = newFiles.slice(0, remainingSlots)

      if (filesToAdd.length > 0) {
        onChange([...photos, ...filesToAdd] as PhotoItem[])
      }
    },
    [photos, onChange, maxPhotos]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const removePhoto = (index: number) => {
    onChange(photos.filter((_, i) => i !== index))
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files)
  }

  return (
    <div className="space-y-4">
      {/* Preview Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {photos.map((photo, index) => {
            const src = isFile(photo)
              ? URL.createObjectURL(photo)
              : photo.url
            return (
              <div key={isFile(photo) ? index : photo.id} className="relative aspect-square group">
                <img
                  src={src}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover rounded-md border"
                  onLoad={() => isFile(photo) && URL.revokeObjectURL(src)}
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-4 w-4" />
                </button>
                {index === 0 && (
                  <div className="absolute bottom-1 left-1 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                    Principale
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Upload Zone */}
      {photos.length < maxPhotos && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-muted-foreground/50"
          )}
        >
          <div className="flex flex-col items-center gap-2">
            {photos.length === 0 ? (
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
            ) : (
              <Upload className="h-8 w-8 text-muted-foreground" />
            )}
            <div className="space-y-1">
              <p className="font-medium">
                {photos.length === 0
                  ? 'Glissez vos photos ici ou cliquez pour parcourir'
                  : `Ajouter d'autres photos (${photos.length}/${maxPhotos})`}
              </p>
              <p className="text-sm text-muted-foreground">
                Formats acceptés : JPG, PNG, WebP (max 5 Mo)
              </p>
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              id="photo-upload"
            />
            <Button type="button" variant="outline" asChild>
              <label htmlFor="photo-upload" className="cursor-pointer">
                Choisir des photos
              </label>
            </Button>
          </div>
        </div>
      )}

      <p className="text-sm text-muted-foreground">
        {photos.length === 0 ? (
          <span className="text-destructive">* Au moins 1 photo est requise</span>
        ) : (
          `${photos.length} photo(s) sélectionnée(s)`
        )}
      </p>
    </div>
  )
}
