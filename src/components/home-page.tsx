import { useState, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { SearchFilters } from './search-filters'
import { ProfileCardVertical } from './profile-card-vertical'
import { ProfileCarousel } from './profile-carousel'
import { ProfileDetailDialog } from './profile-detail-dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { SquaresFour, List, CaretCircleRight, Barbell, Buildings, TrendUp, Users, Heart, Sparkle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import type { Profile, Review, SearchFilters as SearchFiltersType } from '@/lib/types'

type ViewMode = 'grid' | 'list' | 'carousel'

export function HomePage() {
  const [profiles] = useKV<Profile[]>('profiles', [])
  const [reviews] = useKV<Review[]>('reviews', [])
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [filters, setFilters] = useState<SearchFiltersType>({
    query: '',
    type: 'all',
    city: '',
    minPrice: 0,
    maxPrice: 100000,
    minRating: 0,
    sortBy: 'recent'
  })

  const filteredProfiles = useMemo(() => {
    let filtered = profiles || []

    if (filters.query) {
      const query = filters.query.toLowerCase()
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.bio.toLowerCase().includes(query) ||
        p.services.some(s => s.toLowerCase().includes(query))
      )
    }

    if (filters.type !== 'all') {
      filtered = filtered.filter(p => p.type === filters.type)
    }

    if (filters.city) {
      filtered = filtered.filter(p => p.location.city === filters.city)
    }

    filtered = filtered.filter(p =>
      p.priceRange.min >= filters.minPrice &&
      p.priceRange.max <= filters.maxPrice
    )

    if (filters.minRating > 0) {
      filtered = filtered.filter(p => {
        const profileReviews = (reviews || []).filter(r => r.profileId === p.id)
        const avgRating = profileReviews.length > 0
          ? profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
          : 0
        return avgRating >= filters.minRating
      })
    }

    filtered.sort((a, b) => {
      if (filters.sortBy === 'name') {
        return a.name.localeCompare(b.name)
      }
      if (filters.sortBy === 'rating') {
        const aReviews = (reviews || []).filter(r => r.profileId === a.id)
        const bReviews = (reviews || []).filter(r => r.profileId === b.id)
        const aRating = aReviews.length > 0
          ? aReviews.reduce((sum, r) => sum + r.rating, 0) / aReviews.length
          : 0
        const bRating = bReviews.length > 0
          ? bReviews.reduce((sum, r) => sum + r.rating, 0) / bReviews.length
          : 0
        return bRating - aRating
      }
      return b.createdAt - a.createdAt
    })

    return filtered
  }, [profiles, reviews, filters])

  const trainers = useMemo(() => 
    filteredProfiles.filter(p => p.type === 'trainer'),
    [filteredProfiles]
  )

  const gyms = useMemo(() => 
    filteredProfiles.filter(p => p.type === 'gym'),
    [filteredProfiles]
  )

  const communityStats = useMemo(() => {
    const totalReviews = reviews?.length || 0
    const avgRating = reviews && reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '0'
    const totalProfiles = profiles?.length || 0
    
    return { totalReviews, avgRating, totalProfiles }
  }, [profiles, reviews])

  const renderProfiles = (profileList: Profile[], title: string, icon: React.ReactNode, accentColor: string) => {
    if (profileList.length === 0) return null

    return (
      <motion.section 
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className={`flex items-center justify-center h-12 w-12 rounded-xl ${accentColor} shadow-sm`}>
            {icon}
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
            <p className="text-sm text-muted-foreground">
              {profileList.length} {profileList.length === 1 ? 'profesional' : 'profesionales'} disponibles
            </p>
          </div>
        </div>

        {viewMode === 'carousel' ? (
          <ProfileCarousel
            profiles={profileList}
            reviews={reviews || []}
            onProfileClick={setSelectedProfile}
          />
        ) : viewMode === 'list' ? (
          <div className="space-y-4">
            {profileList.map((profile, index) => (
              <motion.div 
                key={profile.id} 
                className="max-w-2xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <ProfileCardVertical
                  profile={profile}
                  reviews={(reviews || []).filter(r => r.profileId === profile.id)}
                  onClick={() => setSelectedProfile(profile)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {profileList.map((profile, index) => (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.06 }}
              >
                <ProfileCardVertical
                  profile={profile}
                  reviews={(reviews || []).filter(r => r.profileId === profile.id)}
                  onClick={() => setSelectedProfile(profile)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container px-4 py-8">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Encuentra tu Entrenador o Gimnasio Ideal
              </h1>
              <p className="text-muted-foreground text-lg">
                Conecta con los mejores profesionales del fitness en Argentina
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-6">
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-primary/5">
              <Users className="mr-2" size={16} />
              {communityStats.totalProfiles} Profesionales
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-secondary/30 bg-secondary/5">
              <Heart className="mr-2" size={16} />
              {communityStats.totalReviews} Reseñas
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-accent/30 bg-accent/5">
              <Sparkle className="mr-2" size={16} />
              Calificación {communityStats.avgRating} ★
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-success/30 bg-success/5">
              <TrendUp className="mr-2" size={16} />
              Acceso para Todos
            </Badge>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[320px_1fr] gap-8">
          <aside className="lg:sticky lg:top-24 h-fit">
            <SearchFilters filters={filters} onFiltersChange={setFilters} />
          </aside>

          <main>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="text-sm font-medium bg-card px-4 py-2 rounded-lg border shadow-sm">
                  {filteredProfiles.length} {filteredProfiles.length === 1 ? 'resultado' : 'resultados'}
                </div>
              </div>
              
              <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
                <TabsList className="bg-card">
                  <TabsTrigger value="grid" className="gap-2">
                    <SquaresFour size={18} weight="duotone" />
                    <span className="hidden sm:inline">Cuadrícula</span>
                  </TabsTrigger>
                  <TabsTrigger value="list" className="gap-2">
                    <List size={18} weight="duotone" />
                    <span className="hidden sm:inline">Lista</span>
                  </TabsTrigger>
                  <TabsTrigger value="carousel" className="gap-2">
                    <CaretCircleRight size={18} weight="duotone" />
                    <span className="hidden sm:inline">Carrusel</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {filteredProfiles.length === 0 ? (
              <motion.div 
                className="text-center py-20 bg-card rounded-2xl border shadow-sm"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                    <TrendUp size={32} className="text-muted-foreground" />
                  </div>
                </div>
                <p className="text-muted-foreground text-lg mb-2 font-medium">
                  No se encontraron resultados
                </p>
                <p className="text-sm text-muted-foreground">
                  Intenta ajustar los filtros de búsqueda para encontrar más opciones
                </p>
              </motion.div>
            ) : (
              <>
                {filters.type === 'all' ? (
                  <>
                    {renderProfiles(trainers, 'Entrenadores Personales', <Barbell size={28} weight="duotone" />, 'bg-gradient-to-br from-secondary/20 to-secondary/10 text-secondary')}
                    {trainers.length > 0 && gyms.length > 0 && <Separator className="my-12" />}
                    {renderProfiles(gyms, 'Gimnasios y Centros', <Buildings size={28} weight="duotone" />, 'bg-gradient-to-br from-primary/20 to-primary/10 text-primary')}
                  </>
                ) : filters.type === 'trainer' ? (
                  renderProfiles(trainers, 'Entrenadores Personales', <Barbell size={28} weight="duotone" />, 'bg-gradient-to-br from-secondary/20 to-secondary/10 text-secondary')
                ) : (
                  renderProfiles(gyms, 'Gimnasios y Centros', <Buildings size={28} weight="duotone" />, 'bg-gradient-to-br from-primary/20 to-primary/10 text-primary')
                )}
              </>
            )}
          </main>
        </div>

        <ProfileDetailDialog
          profile={selectedProfile}
          open={!!selectedProfile}
          onOpenChange={(open) => !open && setSelectedProfile(null)}
        />
      </div>
    </div>
  )
}
