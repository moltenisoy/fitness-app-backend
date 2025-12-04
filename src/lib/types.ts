export type UserRole = 'guest' | 'user' | 'trainer' | 'gym' | 'admin'

export interface User {
  id: string
  email: string
  password: string
  role: UserRole
  name: string
  profilePhoto?: string
  createdAt: number
}

export type Specialty = 
  | 'Entrenamiento Personal'
  | 'Crossfit'
  | 'Yoga'
  | 'Pilates'
  | 'Funcional'
  | 'Musculación'
  | 'Cardio'
  | 'HIIT'
  | 'Spinning'
  | 'Box'
  | 'Artes Marciales'
  | 'Natación'
  | 'Running'
  | 'Nutrición Deportiva'
  | 'Rehabilitación'
  | 'Entrenamiento Grupal'

export type DayOfWeek = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo'

export interface TimeSlot {
  start: string
  end: string
}

export interface Schedule {
  [key: string]: TimeSlot[]
}

export type ProfileStatus = 'pending' | 'approved' | 'rejected'

export interface Profile {
  id: string
  userId: string
  userName: string
  type: 'trainer' | 'gym'
  name: string
  bio: string
  services: string[]
  specialties: Specialty[]
  schedule: Schedule
  priceRange: {
    min: number
    max: number
  }
  location: {
    city: string
    province: string
    address: string
  }
  contactEmail: string
  contactPhone: string
  images: string[]
  videos: string[]
  coverMedia?: {
    type: 'image' | 'video'
    url: string
  }
  verified: boolean
  status: ProfileStatus
  adminNotes?: string
  createdAt: number
  updatedAt: number
}

export interface Review {
  id: string
  profileId: string
  userId: string
  userName: string
  rating: number
  comment: string
  moderated: boolean
  flagged: boolean
  createdAt: number
}

export interface Article {
  id: string
  title: string
  content: string
  excerpt: string
  author: string
  createdAt: number
  published: boolean
}

export interface SearchFilters {
  query: string
  type: 'all' | 'trainer' | 'gym'
  city: string
  minPrice: number
  maxPrice: number
  minRating: number
  sortBy: 'recent' | 'rating' | 'name'
  specialties: Specialty[]
  availableDays: DayOfWeek[]
  timePreference: 'morning' | 'afternoon' | 'evening' | 'all'
}

export interface VisitorStats {
  totalVisitors: number
  onlineUsers: string[]
  lastUpdated: number
}
