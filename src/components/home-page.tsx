import { useState, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { SearchFilters } from './search-filters'
import { ProfileCardVertical } from './profile-card-vertical'
import { ProfileCarouselCentered } from './profile-carousel-centered'
import { ProfileFullScreen } from './profile-full-screen'
import { SectionPreview } from './section-preview'
import { ProfileCreator } from './profile-creator'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { SquaresFour, List, CaretCircleRight, Barbell, Buildings, TrendUp, Users, Heart, Sparkle, House, Plus, Megaphone } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useAuth } from '@/lib/auth-context'
import type { Profile, Review, SearchFilters as SearchFiltersType } from '@/lib/types'

type ViewMode = 'grid' | 'list' | 'carousel' | 'home'
type SectionMode = 'home' | 'trainers' | 'gyms'

export function HomePage() {
  const [profiles] = useKV<Profile[]>('profiles', [])
  const [reviews] = useKV<Review[]>('reviews', [])
  const { currentUser } = useAuth()
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [profileCreatorOpen, setProfileCreatorOpen] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('carousel')
  const [sectionMode, setSectionMode] = useState<SectionMode>('home')
  const [filters, setFilters] = useState<SearchFiltersType>({
    query: '',
    type: 'all',
    city: '',
    minPrice: 0,
    maxPrice: 100000,
    minRating: 0,
    sortBy: 'recent',
    specialties: [],
    availableDays: [],
    timePreference: 'all'
  })

  const filteredProfiles = useMemo(() => {
    let filtered = (profiles || []).filter(p => p.status === 'approved')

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
        className="mb-8 md:mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-4 md:mb-6">
          <div className={`flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-xl ${accentColor} shadow-sm`}>
            {icon}
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{title}</h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {profileList.length} {profileList.length === 1 ? 'profesional' : 'profesionales'} disponibles
            </p>
          </div>
        </div>

        {viewMode === 'carousel' ? (
          <ProfileCarouselCentered
            profiles={profileList}
            reviews={reviews || []}
            onProfileClick={setSelectedProfile}
          />
        ) : viewMode === 'list' ? (
          <div className="space-y-4">
            {profileList.map((profile, index) => (
              <motion.div 
                key={profile.id} 
                className="max-w-full md:max-w-2xl"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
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
    <div className="min-h-screen">
      <div className="container px-4 py-6 md:py-8">
        {sectionMode === 'home' ? (
          <>
            <motion.div 
              className="mb-8 md:mb-12 text-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
                Encuentra tu Camino al Fitness
              </h1>
              <p className="text-foreground/80 text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-4">
                Conecta con los mejores entrenadores y gimnasios de Argentina
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6 md:mt-8 px-2">
                <Badge variant="outline" className="px-4 py-2 md:px-6 md:py-3 text-sm md:text-base border-primary/30 bg-primary/10">
                  <Users className="mr-2" size={18} />
                  {communityStats.totalProfiles} Profesionales
                </Badge>
                <Badge variant="outline" className="px-4 py-2 md:px-6 md:py-3 text-sm md:text-base border-secondary/30 bg-secondary/10">
                  <Heart className="mr-2" size={18} />
                  {communityStats.totalReviews} Reseñas
                </Badge>
                <Badge variant="outline" className="px-4 py-2 md:px-6 md:py-3 text-sm md:text-base border-accent/30 bg-accent/10">
                  <Sparkle className="mr-2" size={18} />
                  Calificación {communityStats.avgRating} ★
                </Badge>
                <Badge variant="outline" className="px-4 py-2 md:px-6 md:py-3 text-sm md:text-base border-success/30 bg-success/10">
                  <TrendUp className="mr-2" size={18} />
                  Acceso para Todos
                </Badge>
              </div>
            </motion.div>

            {currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym') && (
              <motion.div
                className="mb-8 md:mb-12 max-w-5xl mx-auto"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Alert className="bg-gradient-to-r from-primary via-secondary to-accent p-6 md:p-8 border-0 shadow-2xl">
                  <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
                    <div className="flex-shrink-0">
                      <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center animate-pulse">
                        <Megaphone size={36} weight="fill" className="text-white md:w-11 md:h-11" />
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <AlertTitle className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3">
                        {currentUser.role === 'gym' ? '¡Publica tu Gimnasio!' : '¡Crea tu Perfil Profesional!'}
                      </AlertTitle>
                      <AlertDescription className="text-white/90 text-base md:text-lg leading-relaxed">
                        {currentUser.role === 'gym' 
                          ? `Agrega hasta 15 fotos y 5 videos de tus instalaciones. Tu perfil será revisado por nuestro equipo antes de publicarse.`
                          : `Agrega hasta 10 fotos y 3 videos de tus sesiones. Tu perfil será revisado por nuestro equipo antes de publicarse.`
                        }
                      </AlertDescription>
                    </div>
                    <div className="flex-shrink-0">
                      <Button
                        size="lg"
                        onClick={() => setProfileCreatorOpen(true)}
                        className="bg-white text-primary hover:bg-white/90 shadow-xl font-bold text-base md:text-lg h-12 md:h-14 px-6 md:px-8 gap-2 md:gap-3"
                      >
                        <Plus size={24} weight="bold" />
                        Crear Perfil Ahora
                        <Sparkle size={20} weight="fill" />
                      </Button>
                    </div>
                  </div>
                </Alert>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto mb-8 md:mb-12">
              <SectionPreview
                title="Entrenadores"
                description="Profesionales dedicados a tu transformación"
                icon={<Barbell size={32} weight="duotone" className="text-white md:w-9 md:h-9" />}
                profiles={trainers}
                accentColor="bg-gradient-to-br from-secondary to-secondary/80"
                gradientFrom="from-secondary/90"
                gradientTo="to-secondary/70"
                onClick={() => {
                  setSectionMode('trainers')
                  setFilters(prev => ({ ...prev, type: 'trainer' }))
                }}
              />
              
              <SectionPreview
                title="Gimnasios"
                description="Instalaciones equipadas para tu éxito"
                icon={<Buildings size={32} weight="duotone" className="text-white md:w-9 md:h-9" />}
                profiles={gyms}
                accentColor="bg-gradient-to-br from-primary to-primary/80"
                gradientFrom="from-primary/90"
                gradientTo="to-primary/70"
                onClick={() => {
                  setSectionMode('gyms')
                  setFilters(prev => ({ ...prev, type: 'gym' }))
                }}
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setSectionMode('home')
                  setFilters(prev => ({ ...prev, type: 'all' }))
                }}
                className="gap-2"
              >
                <House size={20} weight="duotone" />
                <span className="hidden sm:inline">Inicio</span>
              </Button>
              <Separator orientation="vertical" className="hidden sm:block h-8" />
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
                {sectionMode === 'trainers' ? 'Entrenadores Personales' : 'Gimnasios y Centros'}
              </h1>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="w-full">
                <SearchFilters filters={filters} onFiltersChange={setFilters} />
              </div>

              <main>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-medium bg-card px-4 py-2 rounded-lg border shadow-sm">
                      {sectionMode === 'trainers' ? trainers.length : gyms.length} {(sectionMode === 'trainers' ? trainers.length : gyms.length) === 1 ? 'resultado' : 'resultados'}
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

                {(sectionMode === 'trainers' ? trainers : gyms).length === 0 ? (
                  <motion.div 
                    className="text-center py-16 md:py-20 bg-card rounded-2xl border shadow-sm"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-muted flex items-center justify-center">
                        <TrendUp size={28} className="text-muted-foreground md:w-8 md:h-8" />
                      </div>
                    </div>
                    <p className="text-muted-foreground text-base md:text-lg mb-2 font-medium">
                      No se encontraron resultados
                    </p>
                    <p className="text-sm text-muted-foreground px-4">
                      Intenta ajustar los filtros de búsqueda para encontrar más opciones
                    </p>
                  </motion.div>
                ) : (
                  <>
                    {sectionMode === 'trainers' 
                      ? renderProfiles(trainers, 'Entrenadores Personales', <Barbell size={24} weight="duotone" className="md:w-7 md:h-7" />, 'bg-gradient-to-br from-secondary/20 to-secondary/10 text-secondary')
                      : renderProfiles(gyms, 'Gimnasios y Centros', <Buildings size={24} weight="duotone" className="md:w-7 md:h-7" />, 'bg-gradient-to-br from-primary/20 to-primary/10 text-primary')
                    }
                  </>
                )}
              </main>
            </div>
          </>
        )}
      </div>

      <ProfileFullScreen
        profile={selectedProfile}
        open={!!selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />

      <ProfileCreator
        open={profileCreatorOpen}
        onOpenChange={setProfileCreatorOpen}
      />
    </div>
  )
}
