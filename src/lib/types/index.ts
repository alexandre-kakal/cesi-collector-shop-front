// Enums
export enum Role {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  ADMIN = 'ADMIN',
}

export enum ListingStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum ModerationAction {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
}

export enum MediaStatus {
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  FAILED = 'FAILED',
}

export enum VariantType {
  THUMB = 'THUMB',
  OPTIMIZED = 'OPTIMIZED',
  ORIGINAL = 'ORIGINAL',
}

export enum ModerationQueueStatus {
  WAITING = 'WAITING',
  IN_REVIEW = 'IN_REVIEW',
  DONE = 'DONE',
}

// User
export type User = {
  id: string
  name: string
  email: string
  role: Role
  emailVerified: boolean
  image?: string | null
  createdAt: Date
  updatedAt: Date
}

// Category
export type Category = {
  id: string
  name: string
  description?: string | null
  parentId?: string | null
  createdAt: Date
  updatedAt: Date
  _count?: {
    listings: number
  }
}

// MediaVariant
export type MediaVariant = {
  id: string
  mediaFileId: string
  variantType: VariantType
  storageKey: string
  url?: string
  width: number
  height: number
  size: number
  createdAt: Date
}

// MediaFile
export type MediaFile = {
  id: string
  uploadedBy: string
  listingId?: string | null
  originalName: string
  mimeType: string
  size: number
  storageKey: string
  originalUrl?: string
  status: MediaStatus
  variants: MediaVariant[]
  createdAt: Date
  updatedAt: Date
}

// ListingPhoto
export type ListingPhoto = {
  id: string
  listingId: string
  mediaId: string
  order: number
  createdAt: Date
  media?: MediaFile
}

// Listing
export type Listing = {
  id: string
  title: string
  description?: string | null
  price: number
  sellerId: string
  categoryId: string
  status: ListingStatus
  photos: ListingPhoto[]
  createdAt: Date
  updatedAt: Date
  seller?: User
  category?: Category
  rejectionReason?: string | null
}

// ModerationQueue
export type ModerationQueue = {
  id: string
  listingId: string
  sellerId: string
  status: ModerationQueueStatus
  createdAt: Date
  updatedAt: Date
  listing?: Listing
}

// ModerationLog
export type ModerationLog = {
  id: string
  adminId: string
  listingId: string
  action: ModerationAction
  reason?: string | null
  ipAddress?: string | null
  createdAt: Date
  admin?: User
  listing?: Listing
}

// Form types
export type LoginFormData = {
  email: string
  password: string
}

export type RegisterFormData = {
  name: string
  email: string
  password: string
  role: Role
}

/** Photo déjà présente sur le serveur (affichage en édition) */
export type ExistingPhoto = {
  id: string
  url: string
}

export type ListingFormData = {
  title: string
  description: string
  price: number
  categoryId: string
  photos: (File | ExistingPhoto)[]
}

export type CategoryFormData = {
  name: string
  description?: string
}

export type RejectFormData = {
  reason: string
}
