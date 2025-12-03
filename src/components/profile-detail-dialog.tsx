import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Star, MapPin, Phone, Envelope, CurrencyDollar, Barbell, Buildings, ChatCircle } from '@phosphor-icons/react'
import type { Profile, Review } from '@/lib/types'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'
import { useKV } from '@github/spark/hooks'

interface ProfileDetailDialogProps {
  profile: Profile | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProfileDetailDialog({ profile, open, onOpenChange }: ProfileDetailDialogProps) {
  const { currentUser } = useAuth()
  const [reviews, setReviews] = useKV<Review[]>('reviews', [])
  const [newRating, setNewRating] = useState(5)
  const [newComment, setNewComment] = useState('')
  const [showReviewForm, setShowReviewForm] = useState(false)

  if (!profile) return null

  const profileReviews = (reviews || []).filter(r => r.profileId === profile.id)
  const averageRating = profileReviews.length > 0
    ? profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
    : 0

  const initials = profile.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const handleSubmitReview = () => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para dejar una reseña')
      return
    }

    if (currentUser.role === 'guest') {
      toast.error('Los invitados no pueden dejar reseñas')
      return
    }

    if (!newComment.trim()) {
      toast.error('Por favor escribe un comentario')
      return
    }

    const review: Review = {
      id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      profileId: profile.id,
      userId: currentUser.id,
      userName: currentUser.name,
      rating: newRating,
      comment: newComment.trim(),
      moderated: false,
      flagged: false,
      createdAt: Date.now()
    }

    setReviews(current => [...(current || []), review])
    toast.success('¡Reseña enviada exitosamente!')
    setNewComment('')
    setNewRating(5)
    setShowReviewForm(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="sr-only">Detalles del perfil</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[calc(90vh-80px)]">
          <div className="space-y-6 pr-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-2xl font-bold">{profile.name}</h2>
                  {profile.verified && (
                    <Badge variant="secondary">Verificado</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                  {profile.type === 'trainer' ? (
                    <Barbell size={20} />
                  ) : (
                    <Buildings size={20} />
                  )}
                  <span>{profile.type === 'trainer' ? 'Entrenador Personal' : 'Gimnasio'}</span>
                </div>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                      className={star <= Math.round(averageRating) ? 'text-accent' : 'text-muted-foreground'}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground">
                    {averageRating.toFixed(1)} ({profileReviews.length} reseñas)
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Acerca de</h3>
              <p className="text-muted-foreground">{profile.bio}</p>
            </div>

            <Separator />

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin size={20} className="text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Ubicación</div>
                    <div className="text-sm text-muted-foreground">
                      {profile.location.address}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {profile.location.city}, {profile.location.province}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CurrencyDollar size={20} className="text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Precio</div>
                    <div className="text-sm text-muted-foreground">
                      ${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()} ARS/mes
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Envelope size={20} className="text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-muted-foreground">{profile.contactEmail}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone size={20} className="text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Teléfono</div>
                    <div className="text-sm text-muted-foreground">{profile.contactPhone}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Servicios</h3>
              <div className="flex flex-wrap gap-2">
                {profile.services.map((service) => (
                  <Badge key={service} variant="secondary">
                    {service}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <ChatCircle weight="fill" />
                  Reseñas ({profileReviews.length})
                </h3>
                {currentUser && currentUser.role !== 'guest' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowReviewForm(!showReviewForm)}
                  >
                    {showReviewForm ? 'Cancelar' : 'Escribir Reseña'}
                  </Button>
                )}
              </div>

              {showReviewForm && (
                <div className="mb-6 p-4 border rounded-lg space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Tu calificación:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setNewRating(star)}
                          className="focus:outline-none focus:ring-2 focus:ring-ring rounded"
                        >
                          <Star
                            size={24}
                            weight={star <= newRating ? 'fill' : 'regular'}
                            className={star <= newRating ? 'text-accent cursor-pointer' : 'text-muted-foreground cursor-pointer hover:text-accent/50'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <Textarea
                    placeholder="Comparte tu experiencia..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={4}
                  />
                  <Button onClick={handleSubmitReview}>Publicar Reseña</Button>
                </div>
              )}

              <div className="space-y-4">
                {profileReviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    Aún no hay reseñas. ¡Sé el primero en dejar una!
                  </p>
                ) : (
                  profileReviews
                    .sort((a, b) => b.createdAt - a.createdAt)
                    .map((review) => (
                      <div key={review.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-medium">{review.userName}</div>
                            <div className="flex items-center gap-1 mt-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={14}
                                  weight={star <= review.rating ? 'fill' : 'regular'}
                                  className={star <= review.rating ? 'text-accent' : 'text-muted-foreground'}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString('es-AR')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                        {review.flagged && (
                          <Badge variant="destructive" className="mt-2 text-xs">
                            Marcada para moderación
                          </Badge>
                        )}
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
