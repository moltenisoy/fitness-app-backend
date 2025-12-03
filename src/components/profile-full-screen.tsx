import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Star, MapPin, Phone, Envelope, CurrencyDollar, Barbell, Buildings, 
  ChatCircle, X, ArrowLeft, CheckCircle 
} from '@phosphor-icons/react'
import type { Profile, Review } from '@/lib/types'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'
import { useKV } from '@github/spark/hooks'
import { motion, AnimatePresence } from 'framer-motion'

interface ProfileFullScreenProps {
  profile: Profile | null
  open: boolean
  onClose: () => void
}

export function ProfileFullScreen({ profile, open, onClose }: ProfileFullScreenProps) {
  const { currentUser } = useAuth()
  const [reviews, setReviews] = useKV<Review[]>('reviews', [])
  const [newRating, setNewRating] = useState(5)
  const [newComment, setNewComment] = useState('')
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!profile || !open) return null

  const profileReviews = (reviews || []).filter(r => r.profileId === profile.id)
  const averageRating = profileReviews.length > 0
    ? profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
    : 0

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

  const images = profile.images || []
  const allMedia = profile.coverMedia ? [profile.coverMedia, ...images.map(url => ({ type: 'image' as const, url }))] : images.map(url => ({ type: 'image' as const, url }))

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background"
        >
          <div className="h-screen flex flex-col">
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={onClose}
                    className="gap-2 hover:bg-primary/10"
                  >
                    <ArrowLeft size={24} weight="bold" />
                    <span className="text-lg font-semibold">Volver</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="h-12 w-12 hover:bg-destructive/10"
                  >
                    <X size={28} weight="bold" />
                  </Button>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
                  <div className="space-y-6">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                      {allMedia.length > 0 ? (
                        <>
                          {allMedia[currentImageIndex].type === 'video' ? (
                            <video
                              src={allMedia[currentImageIndex].url}
                              className="w-full aspect-[4/3] object-cover"
                              controls
                              autoPlay
                              loop
                            />
                          ) : (
                            <img
                              src={allMedia[currentImageIndex].url}
                              alt={profile.name}
                              className="w-full aspect-[4/3] object-cover"
                            />
                          )}
                          {allMedia.length > 1 && (
                            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                              {allMedia.map((_, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => setCurrentImageIndex(idx)}
                                  className={`h-3 rounded-full transition-all ${
                                    idx === currentImageIndex 
                                      ? 'w-12 bg-white shadow-lg' 
                                      : 'w-3 bg-white/50 hover:bg-white/75'
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="w-full aspect-[4/3] bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center">
                          <div className="text-9xl font-bold text-primary/30">
                            {profile.name.charAt(0)}
                          </div>
                        </div>
                      )}
                    </div>

                    {allMedia.length > 1 && (
                      <div className="grid grid-cols-4 gap-2">
                        {allMedia.slice(0, 8).map((media, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`relative aspect-square rounded-lg overflow-hidden ${
                              idx === currentImageIndex 
                                ? 'ring-4 ring-primary' 
                                : 'opacity-70 hover:opacity-100'
                            } transition-all`}
                          >
                            {media.type === 'video' ? (
                              <video
                                src={media.url}
                                className="w-full h-full object-cover"
                                muted
                              />
                            ) : (
                              <img
                                src={media.url}
                                alt={`${profile.name} ${idx + 1}`}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-4 rounded-2xl ${
                          profile.type === 'trainer' 
                            ? 'bg-gradient-to-br from-secondary/20 to-secondary/10 text-secondary' 
                            : 'bg-gradient-to-br from-primary/20 to-primary/10 text-primary'
                        }`}>
                          {profile.type === 'trainer' ? (
                            <Barbell size={32} weight="duotone" />
                          ) : (
                            <Buildings size={32} weight="duotone" />
                          )}
                        </div>
                        <div>
                          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                            {profile.name}
                          </h1>
                          {profile.verified && (
                            <Badge className="mt-2 bg-success border-success/50">
                              <CheckCircle size={16} weight="fill" className="mr-1" />
                              Verificado
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={28}
                              weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                              className={star <= Math.round(averageRating) ? 'text-accent' : 'text-muted-foreground'}
                            />
                          ))}
                        </div>
                        <span className="text-xl text-foreground font-semibold">
                          {averageRating.toFixed(1)}
                        </span>
                        <span className="text-lg text-muted-foreground">
                          ({profileReviews.length} reseñas)
                        </span>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h2 className="text-2xl font-bold mb-3">Acerca de</h2>
                      <p className="text-lg text-foreground/90 leading-relaxed">{profile.bio}</p>
                    </div>

                    <Separator />

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                          <MapPin size={24} className="text-primary mt-1" weight="fill" />
                          <div>
                            <div className="font-semibold text-lg">Ubicación</div>
                            <div className="text-foreground/80">
                              {profile.location.address}
                            </div>
                            <div className="text-foreground/80">
                              {profile.location.city}, {profile.location.province}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                          <CurrencyDollar size={24} className="text-secondary mt-1" weight="fill" />
                          <div>
                            <div className="font-semibold text-lg">Precio</div>
                            <div className="text-foreground/80">
                              ${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()} ARS/mes
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                          <Envelope size={24} className="text-accent mt-1" weight="fill" />
                          <div>
                            <div className="font-semibold text-lg">Email</div>
                            <div className="text-foreground/80 break-all">{profile.contactEmail}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border">
                          <Phone size={24} className="text-success mt-1" weight="fill" />
                          <div>
                            <div className="font-semibold text-lg">Teléfono</div>
                            <div className="text-foreground/80">{profile.contactPhone}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold mb-3">Servicios</h2>
                      <div className="flex flex-wrap gap-3">
                        {profile.services.map((service) => (
                          <Badge key={service} variant="secondary" className="text-base px-4 py-2">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                          <ChatCircle weight="fill" size={32} />
                          Reseñas ({profileReviews.length})
                        </h2>
                        {currentUser && currentUser.role !== 'guest' && (
                          <Button
                            variant="outline"
                            onClick={() => setShowReviewForm(!showReviewForm)}
                            className="gap-2"
                          >
                            {showReviewForm ? 'Cancelar' : 'Escribir Reseña'}
                          </Button>
                        )}
                      </div>

                      {showReviewForm && (
                        <motion.div
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mb-6 p-6 border-2 border-primary/30 rounded-2xl space-y-4 bg-card"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-lg font-semibold">Tu calificación:</span>
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  onClick={() => setNewRating(star)}
                                  className="focus:outline-none focus:ring-2 focus:ring-ring rounded transition-transform hover:scale-110"
                                >
                                  <Star
                                    size={32}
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
                            className="text-base"
                          />
                          <Button 
                            onClick={handleSubmitReview}
                            className="w-full h-12 text-lg bg-gradient-to-r from-primary via-secondary to-accent"
                          >
                            Publicar Reseña
                          </Button>
                        </motion.div>
                      )}

                      <div className="space-y-4">
                        {profileReviews.length === 0 ? (
                          <div className="text-center py-12 bg-card rounded-2xl border border-border">
                            <p className="text-muted-foreground text-lg">
                              Aún no hay reseñas. ¡Sé el primero en dejar una!
                            </p>
                          </div>
                        ) : (
                          profileReviews
                            .sort((a, b) => b.createdAt - a.createdAt)
                            .map((review) => (
                              <motion.div 
                                key={review.id} 
                                className="p-6 border border-border rounded-2xl bg-card hover:border-primary/30 transition-colors"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                              >
                                <div className="flex items-start justify-between mb-3">
                                  <div>
                                    <div className="font-semibold text-lg">{review.userName}</div>
                                    <div className="flex items-center gap-1 mt-1">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                          key={star}
                                          size={18}
                                          weight={star <= review.rating ? 'fill' : 'regular'}
                                          className={star <= review.rating ? 'text-accent' : 'text-muted-foreground'}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {new Date(review.createdAt).toLocaleDateString('es-AR')}
                                  </span>
                                </div>
                                <p className="text-foreground/90 leading-relaxed">{review.comment}</p>
                                {review.flagged && (
                                  <Badge variant="destructive" className="mt-3">
                                    Marcada para moderación
                                  </Badge>
                                )}
                              </motion.div>
                            ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
