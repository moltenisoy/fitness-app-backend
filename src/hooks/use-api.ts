import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth-context'
import { apiService } from '@/lib/api-service'
import type { Profile, Review, Article, SearchFilters } from '@/lib/types'

export function useAPI() {
  const { currentUser } = useAuth()
  const [profiles, setProfiles] = useKV<Profile[]>('profiles', [])
  const [reviews, setReviews] = useKV<Review[]>('reviews', [])
  const [articles, setArticles] = useKV<Article[]>('articles', [])

  const createProfile = async (profileData: Omit<Profile, 'id' | 'userId' | 'userName' | 'createdAt' | 'updatedAt'>) => {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    const result = await apiService.createProfile(
      currentUser.id,
      currentUser.name,
      profileData,
      profiles || [],
      currentUser
    )

    if (result.success && result.data) {
      setProfiles((current) => [...(current || []), result.data!])
    }

    return result
  }

  const updateProfile = async (profileId: string, updates: Partial<Profile>) => {
    const result = await apiService.updateProfile(
      profileId,
      updates,
      profiles || [],
      currentUser
    )

    if (result.success && result.data) {
      setProfiles((current) =>
        (current || []).map(p => p.id === profileId ? result.data! : p)
      )
    }

    return result
  }

  const deleteProfile = async (profileId: string) => {
    const result = await apiService.deleteProfile(
      profileId,
      profiles || [],
      currentUser
    )

    if (result.success) {
      setProfiles((current) => (current || []).filter(p => p.id !== profileId))
      setReviews((current) => (current || []).filter(r => r.profileId !== profileId))
    }

    return result
  }

  const searchProfiles = async (filters: SearchFilters) => {
    return apiService.searchProfiles(
      filters,
      profiles || [],
      reviews || []
    )
  }

  const createReview = async (
    profileId: string,
    rating: number,
    comment: string
  ) => {
    if (!currentUser) {
      return { success: false, error: 'No autenticado' }
    }

    const result = await apiService.createReview(
      profileId,
      currentUser.id,
      currentUser.name,
      rating,
      comment,
      reviews || [],
      currentUser
    )

    if (result.success && result.data) {
      setReviews((current) => [...(current || []), result.data!])
    }

    return result
  }

  const updateReview = async (
    reviewId: string,
    comment: string,
    rating: number
  ) => {
    const result = await apiService.updateReview(
      reviewId,
      comment,
      rating,
      reviews || [],
      currentUser
    )

    if (result.success && result.data) {
      setReviews((current) =>
        (current || []).map(r => r.id === reviewId ? result.data! : r)
      )
    }

    return result
  }

  const deleteReview = async (reviewId: string) => {
    const result = await apiService.deleteReview(
      reviewId,
      reviews || [],
      currentUser
    )

    if (result.success) {
      setReviews((current) => (current || []).filter(r => r.id !== reviewId))
    }

    return result
  }

  const getProfileReviews = async (profileId: string) => {
    return apiService.getProfileReviews(profileId, reviews || [])
  }

  const createArticle = async (articleData: Omit<Article, 'id' | 'createdAt'>) => {
    const result = await apiService.createArticle(articleData, currentUser)

    if (result.success && result.data) {
      setArticles((current) => [...(current || []), result.data!])
    }

    return result
  }

  const getPublishedArticles = async () => {
    return apiService.getPublishedArticles(articles || [])
  }

  const getAvailableCities = () => {
    return apiService.getAvailableCities(profiles || [])
  }

  const getProfileStats = (profileId: string) => {
    return apiService.getProfileStats(profileId, reviews || [])
  }

  return {
    profiles: profiles || [],
    reviews: reviews || [],
    articles: articles || [],
    createProfile,
    updateProfile,
    deleteProfile,
    searchProfiles,
    createReview,
    updateReview,
    deleteReview,
    getProfileReviews,
    createArticle,
    getPublishedArticles,
    getAvailableCities,
    getProfileStats
  }
}
