import { useState, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { SearchFilters } from './search-filters'
import { ProfileCardVertical } from './profile-card-vertical'
import { ProfileCarousel } from './profile-carousel'
import { ProfileDetailDialog } from './profile-detail-dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SquaresFour, List, CaretCircleRight, Barbell, Buildings } from '@phosphor-icons/react'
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

  const renderProfiles = (profileList: Profile[], title: string, icon: React.ReactNode) => {
    if (profileList.length === 0) return null

    return (
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-sm text-muted-foreground">
              {profileList.length} {profileList.length === 1 ? 'perfil' : 'perfiles'}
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
            {profileList.map((profile) => (
              <div key={profile.id} className="max-w-2xl">
                <ProfileCardVertical
                  profile={profile}
                  reviews={(reviews || []).filter(r => r.profileId === profile.id)}
                  onClick={() => setSelectedProfile(profile)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {profileList.map((profile) => (
              <ProfileCardVertical
                key={profile.id}
                profile={profile}
                reviews={(reviews || []).filter(r => r.profileId === profile.id)}
                onClick={() => setSelectedProfile(profile)}
              />
            ))}
          </div>
        )}
      </section>
    )
  }

  return (
    <div className="container px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Encuentra tu Entrenador o Gimnasio Ideal</h1>
        <p className="text-muted-foreground text-lg">
          Conecta con los mejores profesionales del fitness en Argentina
        </p>
      </div>

      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        <aside className="lg:sticky lg:top-24 h-fit">
          <SearchFilters filters={filters} onFiltersChange={setFilters} />
        </aside>

        <main>
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div className="text-sm text-muted-foreground">
              {filteredProfiles.length} {filteredProfiles.length === 1 ? 'resultado' : 'resultados'}
            </div>
            
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
              <TabsList>
                <TabsTrigger value="grid" className="gap-2">
                  <SquaresFour size={16} />
                  <span className="hidden sm:inline">Cuadrícula</span>
                </TabsTrigger>
                <TabsTrigger value="list" className="gap-2">
                  <List size={16} />
                  <span className="hidden sm:inline">Lista</span>
                </TabsTrigger>
                <TabsTrigger value="carousel" className="gap-2">
                  <CaretCircleRight size={16} />
                  <span className="hidden sm:inline">Carrusel</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {filteredProfiles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-2">
                No se encontraron resultados
              </p>
              <p className="text-sm text-muted-foreground">
                Intenta ajustar los filtros de búsqueda
              </p>
            </div>
          ) : (
            <>
              {filters.type === 'all' ? (
                <>
                  {renderProfiles(trainers, 'Entrenadores Personales', <Barbell size={24} />)}
                  {trainers.length > 0 && gyms.length > 0 && <Separator className="my-8" />}
                  {renderProfiles(gyms, 'Gimnasios', <Buildings size={24} />)}
                </>
              ) : filters.type === 'trainer' ? (
                renderProfiles(trainers, 'Entrenadores Personales', <Barbell size={24} />)
              ) : (
                renderProfiles(gyms, 'Gimnasios', <Buildings size={24} />)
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
  )
}
