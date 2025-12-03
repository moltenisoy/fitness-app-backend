import type { User, Profile, Review, Article, SearchFilters } from './types'
import { validation } from './validation'

interface APIResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

interface RateLimitEntry {
  count: number
  resetTime: number
}

class APIService {
  private rateLimits: Map<string, RateLimitEntry> = new Map()
  private readonly RATE_LIMIT_WINDOW = 60000
  private readonly MAX_REQUESTS = 100

  private checkRateLimit(key: string): boolean {
    const now = Date.now()
    const entry = this.rateLimits.get(key)

    if (!entry || now > entry.resetTime) {
      this.rateLimits.set(key, {
        count: 1,
        resetTime: now + this.RATE_LIMIT_WINDOW
      })
      return true
    }

    if (entry.count >= this.MAX_REQUESTS) {
      return false
    }

    entry.count++
    return true
  }

  async authenticate(email: string, password: string, users: User[]): Promise<APIResponse<{ user: User; token: string }>> {
    if (!this.checkRateLimit(`auth_${email}`)) {
      return { success: false, error: 'Demasiados intentos. Intenta de nuevo más tarde.' }
    }

    const user = users.find(u => u.email === email && u.password === password)
    
    if (!user) {
      return { success: false, error: 'Credenciales inválidas' }
    }

    const token = this.generateToken(user)
    
    return {
      success: true,
      data: { user, token }
    }
  }

  async registerUser(
    email: string,
    password: string,
    name: string,
    role: User['role'],
    users: User[]
  ): Promise<APIResponse<{ user: User; token: string }>> {
    if (!this.checkRateLimit(`register_${email}`)) {
      return { success: false, error: 'Demasiados intentos. Intenta de nuevo más tarde.' }
    }

    const emailValidation = validation.email(email)
    if (!emailValidation.valid) {
      return { success: false, error: emailValidation.error }
    }

    const passwordValidation = validation.password(password)
    if (!passwordValidation.valid) {
      return { success: false, error: passwordValidation.error }
    }

    const nameValidation = validation.name(name)
    if (!nameValidation.valid) {
      return { success: false, error: nameValidation.error }
    }

    if (users.some(u => u.email === email)) {
      return { success: false, error: 'El email ya está registrado' }
    }

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      email,
      password: this.hashPassword(password),
      name,
      role,
      createdAt: Date.now()
    }

    const token = this.generateToken(newUser)

    return {
      success: true,
      data: { user: newUser, token }
    }
  }

  async createProfile(
    userId: string,
    userName: string,
    profileData: Omit<Profile, 'id' | 'userId' | 'userName' | 'createdAt' | 'updatedAt'>,
    profiles: Profile[],
    currentUser: User | null
  ): Promise<APIResponse<Profile>> {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    if (currentUser.role !== 'trainer' && currentUser.role !== 'gym') {
      return { success: false, error: 'No tienes permisos para crear perfiles' }
    }

    if (profiles.some(p => p.userId === userId)) {
      return { success: false, error: 'Ya tienes un perfil creado' }
    }

    if (!this.validateProfileData(profileData)) {
      return { success: false, error: 'Datos de perfil inválidos' }
    }

    const newProfile: Profile = {
      id: `profile_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      userName,
      ...profileData,
      verified: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    }

    return {
      success: true,
      data: newProfile,
      message: 'Perfil creado exitosamente'
    }
  }

  async updateProfile(
    profileId: string,
    updates: Partial<Profile>,
    profiles: Profile[],
    currentUser: User | null
  ): Promise<APIResponse<Profile>> {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    const profile = profiles.find(p => p.id === profileId)
    
    if (!profile) {
      return { success: false, error: 'Perfil no encontrado' }
    }

    if (profile.userId !== currentUser.id) {
      return { success: false, error: 'No tienes permisos para editar este perfil' }
    }

    const updatedProfile: Profile = {
      ...profile,
      ...updates,
      id: profile.id,
      userId: profile.userId,
      userName: profile.userName,
      createdAt: profile.createdAt,
      updatedAt: Date.now()
    }

    return {
      success: true,
      data: updatedProfile,
      message: 'Perfil actualizado exitosamente'
    }
  }

  async deleteProfile(
    profileId: string,
    profiles: Profile[],
    currentUser: User | null
  ): Promise<APIResponse<void>> {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    const profile = profiles.find(p => p.id === profileId)
    
    if (!profile) {
      return { success: false, error: 'Perfil no encontrado' }
    }

    if (profile.userId !== currentUser.id) {
      return { success: false, error: 'No tienes permisos para eliminar este perfil' }
    }

    return {
      success: true,
      message: 'Perfil eliminado exitosamente'
    }
  }

  async searchProfiles(
    filters: SearchFilters,
    profiles: Profile[],
    reviews: Review[]
  ): Promise<APIResponse<Profile[]>> {
    let results = [...profiles]

    if (filters.query) {
      const query = filters.query.toLowerCase()
      results = results.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.bio.toLowerCase().includes(query) ||
        p.services.some(s => s.toLowerCase().includes(query)) ||
        p.specialties.some(s => s.toLowerCase().includes(query)) ||
        p.location.city.toLowerCase().includes(query)
      )
    }

    if (filters.type !== 'all') {
      results = results.filter(p => p.type === filters.type)
    }

    if (filters.city) {
      results = results.filter(p => p.location.city === filters.city)
    }

    if (filters.minPrice > 0 || filters.maxPrice < 100000) {
      results = results.filter(p =>
        p.priceRange.min <= filters.maxPrice && p.priceRange.max >= filters.minPrice
      )
    }

    if (filters.specialties.length > 0) {
      results = results.filter(p =>
        filters.specialties.some(specialty => p.specialties.includes(specialty))
      )
    }

    if (filters.availableDays.length > 0) {
      results = results.filter(p => {
        if (!p.schedule) return false
        return filters.availableDays.some(day => 
          p.schedule[day] && p.schedule[day].length > 0
        )
      })
    }

    if (filters.timePreference !== 'all') {
      results = results.filter(p => {
        if (!p.schedule) return false
        const hasMatchingTime = Object.values(p.schedule).some(slots =>
          slots.some(slot => this.matchesTimePreference(slot, filters.timePreference))
        )
        return hasMatchingTime
      })
    }

    if (filters.minRating > 0) {
      results = results.filter(p => {
        const profileReviews = reviews.filter(r => r.profileId === p.id && !r.flagged)
        if (profileReviews.length === 0) return false
        const avgRating = profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
        return avgRating >= filters.minRating
      })
    }

    results = this.sortProfiles(results, filters.sortBy, reviews)

    return {
      success: true,
      data: results
    }
  }

  private matchesTimePreference(slot: { start: string; end: string }, preference: 'morning' | 'afternoon' | 'evening' | 'all'): boolean {
    if (preference === 'all') return true
    
    const startHour = parseInt(slot.start.split(':')[0])
    
    switch (preference) {
      case 'morning':
        return startHour >= 6 && startHour < 12
      case 'afternoon':
        return startHour >= 12 && startHour < 18
      case 'evening':
        return startHour >= 18 && startHour < 23
      default:
        return false
    }
  }

  async createReview(
    profileId: string,
    userId: string,
    userName: string,
    rating: number,
    comment: string,
    reviews: Review[],
    currentUser: User | null
  ): Promise<APIResponse<Review>> {
    if (!currentUser) {
      return { success: false, error: 'Debes iniciar sesión para dejar una reseña' }
    }

    if (currentUser.role === 'guest') {
      return { success: false, error: 'Los invitados no pueden dejar reseñas' }
    }

    if (!this.checkRateLimit(`review_${userId}`)) {
      return { success: false, error: 'Demasiadas reseñas. Intenta de nuevo más tarde.' }
    }

    const ratingValidation = validation.rating(rating)
    if (!ratingValidation.valid) {
      return { success: false, error: ratingValidation.error }
    }

    const commentValidation = validation.comment(comment)
    if (!commentValidation.valid) {
      return { success: false, error: commentValidation.error }
    }

    if (reviews.some(r => r.profileId === profileId && r.userId === userId)) {
      return { success: false, error: 'Ya has dejado una reseña en este perfil' }
    }

    const moderationCheck = validation.contentModeration(comment)

    const newReview: Review = {
      id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      profileId,
      userId,
      userName,
      rating,
      comment: this.sanitizeContent(comment),
      moderated: !moderationCheck.flagged,
      flagged: moderationCheck.flagged,
      createdAt: Date.now()
    }

    return {
      success: true,
      data: newReview,
      message: moderationCheck.flagged
        ? 'Reseña enviada. Será revisada antes de publicarse.' 
        : 'Reseña publicada exitosamente'
    }
  }

  async updateReview(
    reviewId: string,
    comment: string,
    rating: number,
    reviews: Review[],
    currentUser: User | null
  ): Promise<APIResponse<Review>> {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    const review = reviews.find(r => r.id === reviewId)
    
    if (!review) {
      return { success: false, error: 'Reseña no encontrada' }
    }

    if (review.userId !== currentUser.id) {
      return { success: false, error: 'No tienes permisos para editar esta reseña' }
    }

    if (rating < 1 || rating > 5) {
      return { success: false, error: 'La calificación debe estar entre 1 y 5' }
    }

    if (comment.trim().length < 10) {
      return { success: false, error: 'El comentario debe tener al menos 10 caracteres' }
    }

    const needsModeration = this.checkContentModeration(comment)

    const updatedReview: Review = {
      ...review,
      rating,
      comment: this.sanitizeContent(comment),
      moderated: !needsModeration
    }

    return {
      success: true,
      data: updatedReview,
      message: needsModeration 
        ? 'Reseña actualizada. Será revisada antes de publicarse.' 
        : 'Reseña actualizada exitosamente'
    }
  }

  async deleteReview(
    reviewId: string,
    reviews: Review[],
    currentUser: User | null
  ): Promise<APIResponse<void>> {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    const review = reviews.find(r => r.id === reviewId)
    
    if (!review) {
      return { success: false, error: 'Reseña no encontrada' }
    }

    if (review.userId !== currentUser.id) {
      return { success: false, error: 'No tienes permisos para eliminar esta reseña' }
    }

    return {
      success: true,
      message: 'Reseña eliminada exitosamente'
    }
  }

  async getProfileReviews(
    profileId: string,
    reviews: Review[]
  ): Promise<APIResponse<{ reviews: Review[]; stats: { average: number; total: number } }>> {
    const profileReviews = reviews.filter(r => r.profileId === profileId && r.moderated && !r.flagged)
    
    const stats = {
      total: profileReviews.length,
      average: profileReviews.length > 0
        ? profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
        : 0
    }

    return {
      success: true,
      data: {
        reviews: profileReviews,
        stats
      }
    }
  }

  async createArticle(
    articleData: Omit<Article, 'id' | 'createdAt'>,
    currentUser: User | null
  ): Promise<APIResponse<Article>> {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    if (currentUser.role !== 'admin') {
      return { success: false, error: 'Solo los administradores pueden crear artículos' }
    }

    const newArticle: Article = {
      id: `article_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...articleData,
      createdAt: Date.now()
    }

    return {
      success: true,
      data: newArticle,
      message: 'Artículo creado exitosamente'
    }
  }

  async getPublishedArticles(articles: Article[]): Promise<APIResponse<Article[]>> {
    const published = articles.filter(a => a.published).sort((a, b) => b.createdAt - a.createdAt)
    
    return {
      success: true,
      data: published
    }
  }

  private generateToken(user: User): string {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      iat: Date.now(),
      exp: Date.now() + (7 * 24 * 60 * 60 * 1000)
    }
    
    return btoa(JSON.stringify(payload))
  }

  verifyToken(token: string): { valid: boolean; payload?: any } {
    try {
      const payload = JSON.parse(atob(token))
      
      if (payload.exp < Date.now()) {
        return { valid: false }
      }
      
      return { valid: true, payload }
    } catch {
      return { valid: false }
    }
  }

  private hashPassword(password: string): string {
    return btoa(password)
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  private validateProfileData(data: any): boolean {
    return !!(
      data.name &&
      data.bio &&
      data.services &&
      data.services.length > 0 &&
      data.priceRange &&
      data.priceRange.min >= 0 &&
      data.priceRange.max > data.priceRange.min &&
      data.location &&
      data.location.city &&
      data.location.province &&
      data.contactEmail &&
      this.validateEmail(data.contactEmail)
    )
  }

  private checkContentModeration(content: string): boolean {
    const flaggedWords = [
      'spam', 'estafa', 'fraude', 'robo', 'ladron',
      'mierda', 'puto', 'puta', 'hijo de', 'idiota',
      'imbecil', 'pelotudo', 'boludo', 'gil'
    ]
    
    const lowerContent = content.toLowerCase()
    return flaggedWords.some(word => lowerContent.includes(word))
  }

  private sanitizeContent(content: string): string {
    return content
      .replace(/<script[^>]*>.*?<\/script>/gi, '')
      .replace(/<[^>]+>/g, '')
      .trim()
  }

  private sortProfiles(profiles: Profile[], sortBy: SearchFilters['sortBy'], reviews: Review[]): Profile[] {
    return [...profiles].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'recent':
          return b.createdAt - a.createdAt
        case 'rating': {
          const aReviews = reviews.filter(r => r.profileId === a.id && !r.flagged)
          const bReviews = reviews.filter(r => r.profileId === b.id && !r.flagged)
          const aRating = aReviews.length > 0
            ? aReviews.reduce((sum, r) => sum + r.rating, 0) / aReviews.length
            : 0
          const bRating = bReviews.length > 0
            ? bReviews.reduce((sum, r) => sum + r.rating, 0) / bReviews.length
            : 0
          return bRating - aRating
        }
        default:
          return 0
      }
    })
  }

  getAvailableCities(profiles: Profile[]): string[] {
    const cities = new Set(profiles.map(p => p.location.city))
    return Array.from(cities).sort()
  }

  getProfileStats(profileId: string, reviews: Review[]): { 
    averageRating: number
    totalReviews: number
    ratingDistribution: Record<number, number>
  } {
    const profileReviews = reviews.filter(r => r.profileId === profileId && r.moderated && !r.flagged)
    
    const ratingDistribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    profileReviews.forEach(r => {
      ratingDistribution[r.rating] = (ratingDistribution[r.rating] || 0) + 1
    })
    
    return {
      averageRating: profileReviews.length > 0
        ? profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
        : 0,
      totalReviews: profileReviews.length,
      ratingDistribution
    }
  }
}

export const apiService = new APIService()
