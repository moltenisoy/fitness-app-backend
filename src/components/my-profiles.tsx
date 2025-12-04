import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { ProfileCreator } from './profile-creator'
import { toast } from 'sonner'
import { 
  Plus, PencilSimple, Trash, MapPin, CurrencyDollar, 
  Clock, CheckCircle, Warning, Buildings, User as UserIcon,
  Image as ImageIcon, Video, Star
} from '@phosphor-icons/react'
import type { Profile, Review } from '@/lib/types'
import { motion } from 'framer-motion'

export function MyProfiles() {
  const { currentUser } = useAuth()
  const [profiles, setProfiles] = useKV<Profile[]>('profiles', [])
  const [reviews] = useKV<Review[]>('reviews', [])
  const [creatorOpen, setCreatorOpen] = useState(false)
  const [editingProfile, setEditingProfile] = useState<Profile | undefined>()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [profileToDelete, setProfileToDelete] = useState<string | null>(null)

  if (!currentUser || (currentUser.role !== 'trainer' && currentUser.role !== 'gym')) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Acceso Restringido</CardTitle>
            <CardDescription>
              Esta sección es solo para entrenadores y gimnasios registrados
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const myProfiles = (profiles || []).filter(p => p.userId === currentUser.id)

  const handleEdit = (profile: Profile) => {
    setEditingProfile(profile)
    setCreatorOpen(true)
  }

  const handleDeleteClick = (profileId: string) => {
    setProfileToDelete(profileId)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (!profileToDelete) return

    setProfiles(current => (current || []).filter(p => p.id !== profileToDelete))
    toast.success('Perfil eliminado exitosamente')
    setDeleteDialogOpen(false)
    setProfileToDelete(null)
  }

  const handleCreateNew = () => {
    setEditingProfile(undefined)
    setCreatorOpen(true)
  }

  const getProfileRating = (profileId: string) => {
    const profileReviews = (reviews || []).filter(r => r.profileId === profileId)
    if (profileReviews.length === 0) return 0
    const sum = profileReviews.reduce((acc, r) => acc + r.rating, 0)
    return sum / profileReviews.length
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Mis Perfiles
            </h1>
            <p className="text-muted-foreground mt-2">
              Gestiona tus perfiles profesionales y contenido
            </p>
          </div>
          <Button
            onClick={handleCreateNew}
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
          >
            <Plus size={20} weight="bold" className="mr-2" />
            Crear Nuevo Perfil
          </Button>
        </div>

        {myProfiles.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="text-center py-12">
              <CardContent className="space-y-4">
                <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  {currentUser.role === 'gym' ? (
                    <Buildings size={32} className="text-primary" />
                  ) : (
                    <UserIcon size={32} className="text-primary" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Aún no tienes perfiles creados
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Crea tu primer perfil profesional para empezar a conectar con clientes
                  </p>
                  <Button
                    onClick={handleCreateNew}
                    size="lg"
                    className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                  >
                    <Plus size={20} weight="bold" className="mr-2" />
                    Crear Mi Perfil
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myProfiles.map((profile, index) => {
              const rating = getProfileRating(profile.id)
              const reviewCount = (reviews || []).filter(r => r.profileId === profile.id).length

              return (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-40 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
                      {profile.images && profile.images.length > 0 ? (
                        <img 
                          src={profile.images[0]} 
                          alt={profile.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          {profile.type === 'gym' ? (
                            <Buildings size={48} className="text-primary/40" />
                          ) : (
                            <UserIcon size={48} className="text-primary/40" />
                          )}
                        </div>
                      )}
                      <div className="absolute top-3 right-3 flex gap-2">
                        {profile.verified && (
                          <Badge className="bg-success text-success-foreground">
                            <CheckCircle size={14} weight="fill" className="mr-1" />
                            Verificado
                          </Badge>
                        )}
                        <Badge variant="secondary">
                          {profile.type === 'gym' ? 'Gimnasio' : 'Entrenador'}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader>
                      <CardTitle className="text-xl">{profile.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {profile.bio}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={16} className="text-muted-foreground" />
                        <span>{profile.location.city}, {profile.location.province}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <CurrencyDollar size={16} className="text-muted-foreground" />
                        <span>
                          ${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()}
                        </span>
                      </div>

                      {rating > 0 && (
                        <div className="flex items-center gap-2 text-sm">
                          <Star size={16} weight="fill" className="text-accent" />
                          <span className="font-semibold">{rating.toFixed(1)}</span>
                          <span className="text-muted-foreground">({reviewCount} reseñas)</span>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-2">
                        {profile.specialties.slice(0, 3).map(specialty => (
                          <Badge key={specialty} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                        {profile.specialties.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{profile.specialties.length - 3} más
                          </Badge>
                        )}
                      </div>

                      <div className="flex gap-3 pt-2 text-xs text-muted-foreground">
                        {profile.images && profile.images.length > 0 && (
                          <div className="flex items-center gap-1">
                            <ImageIcon size={14} />
                            <span>{profile.images.length} fotos</span>
                          </div>
                        )}
                        {profile.coverMedia?.type === 'video' && (
                          <div className="flex items-center gap-1">
                            <Video size={14} />
                            <span>Video</span>
                          </div>
                        )}
                        {Object.keys(profile.schedule).length > 0 && (
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>{Object.keys(profile.schedule).length} días</span>
                          </div>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="flex gap-2 border-t pt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleEdit(profile)}
                      >
                        <PencilSimple size={18} weight="bold" className="mr-2" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => handleDeleteClick(profile.id)}
                      >
                        <Trash size={18} weight="bold" className="mr-2" />
                        Eliminar
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      <ProfileCreator
        open={creatorOpen}
        onOpenChange={(open) => {
          setCreatorOpen(open)
          if (!open) setEditingProfile(undefined)
        }}
        existingProfile={editingProfile}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Warning size={24} weight="fill" className="text-destructive" />
              ¿Eliminar perfil?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El perfil será eliminado permanentemente junto con todas sus reseñas y contenido.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
