export type UserRole = 'guest' | 'user' | 'trainer' | 'gym' | 'admin'

export interface User {
  id: string
  email: string
  password: string
  role: UserRole
  name: string
  createdAt: number
}

export interface Profile {
  id: string
  userId: string
  userName: string
  type: 'trainer' | 'gym'
  name: string
  bio: string
  services: string[]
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
  coverMedia?: {
    type: 'image' | 'video'
    url: string
  }
  verified: boolean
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
}

export interface VisitorStats {
  totalVisitors: number
  onlineUsers: string[]
  lastUpdated: number
}
