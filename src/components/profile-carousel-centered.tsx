import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CaretLeft, CaretRight, Star, MapPin, CurrencyDollar } from '@phosphor-icons/react'
import type { Profile, Review } from '@/lib/types'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProfileCarouselCenteredProps {
  profiles: Profile[]
  reviews: Review[]
  onProfileClick: (profile: Profile) => void
}

export function ProfileCarouselCentered({ profiles, reviews, onProfileClick }: ProfileCarouselCenteredProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const handlePrevious = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev === 0 ? profiles.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev === profiles.length - 1 ? 0 : prev + 1))
  }

  if (profiles.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">No hay perfiles disponibles</p>
      </div>
    )
  }

  const currentProfile = profiles[currentIndex]
  const profileReviews = reviews.filter(r => r.profileId === currentProfile.id)
  const averageRating = profileReviews.length > 0
    ? profileReviews.reduce((sum, r) => sum + r.rating, 0) / profileReviews.length
    : 0

  const leftProfile = profiles[(currentIndex - 1 + profiles.length) % profiles.length]
  const rightProfile = profiles[(currentIndex + 1) % profiles.length]

  return (
    <div className="relative py-12">
      <div className="flex items-center justify-center gap-6">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrevious}
          className="shrink-0 h-14 w-14 rounded-full shadow-lg border-2 hover:scale-110 transition-transform"
          disabled={profiles.length <= 1}
        >
          <CaretLeft size={28} weight="bold" />
        </Button>

        <div className="relative flex items-center justify-center gap-6 max-w-7xl mx-auto">
          <motion.div
            key={`left-${leftProfile.id}`}
            className="hidden lg:block opacity-40 scale-75"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 0.4, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProfilePreviewCard profile={leftProfile} onClick={() => {}} />
          </motion.div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentProfile.id}
              custom={direction}
              initial={{ opacity: 0, scale: 0.8, x: direction * 200 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: direction * -200 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
              className="w-full max-w-2xl"
            >
              <div 
                onClick={() => onProfileClick(currentProfile)}
                className="bg-card rounded-3xl overflow-hidden shadow-2xl cursor-pointer hover:shadow-primary/20 hover:scale-[1.02] transition-all duration-300 border-2 border-primary/30"
              >
                <div className="relative h-96 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
                  {currentProfile.coverMedia ? (
                    currentProfile.coverMedia.type === 'video' ? (
                      <video
                        src={currentProfile.coverMedia.url}
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                      />
                    ) : (
                      <img
                        src={currentProfile.coverMedia.url}
                        alt={currentProfile.name}
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-9xl font-bold text-primary/30">
                      {currentProfile.name.charAt(0)}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {currentProfile.verified && (
                    <Badge className="absolute top-4 right-4 bg-success shadow-lg border-2 border-success/50">
                      Verificado
                    </Badge>
                  )}
                </div>

                <div className="p-8">
                  <h3 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                    {currentProfile.name}
                  </h3>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={24}
                          weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                          className={star <= Math.round(averageRating) ? 'text-accent' : 'text-muted-foreground'}
                        />
                      ))}
                    </div>
                    <span className="text-lg text-muted-foreground">
                      {averageRating.toFixed(1)} ({profileReviews.length} reseñas)
                    </span>
                  </div>

                  <p className="text-lg text-foreground/80 mb-6 line-clamp-3">
                    {currentProfile.bio}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-foreground">
                      <MapPin size={22} weight="fill" className="text-primary" />
                      <span className="font-medium">{currentProfile.location.city}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <CurrencyDollar size={22} weight="fill" className="text-secondary" />
                      <span className="font-medium">
                        ${currentProfile.priceRange.min.toLocaleString()} - ${currentProfile.priceRange.max.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {currentProfile.services.slice(0, 4).map((service) => (
                      <Badge key={service} variant="secondary" className="text-sm px-3 py-1">
                        {service}
                      </Badge>
                    ))}
                    {currentProfile.services.length > 4 && (
                      <Badge variant="outline" className="text-sm px-3 py-1">
                        +{currentProfile.services.length - 4} más
                      </Badge>
                    )}
                  </div>

                  <Button 
                    className="w-full mt-6 h-12 text-lg font-semibold bg-gradient-to-r from-primary via-secondary to-accent hover:scale-[1.02] transition-transform shadow-lg"
                    onClick={() => onProfileClick(currentProfile)}
                  >
                    Ver Perfil Completo
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            key={`right-${rightProfile.id}`}
            className="hidden lg:block opacity-40 scale-75"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 0.4, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProfilePreviewCard profile={rightProfile} onClick={() => {}} />
          </motion.div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          className="shrink-0 h-14 w-14 rounded-full shadow-lg border-2 hover:scale-110 transition-transform"
          disabled={profiles.length <= 1}
        >
          <CaretRight size={28} weight="bold" />
        </Button>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {profiles.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1)
              setCurrentIndex(idx)
            }}
            className={cn(
              "h-3 rounded-full transition-all",
              idx === currentIndex 
                ? 'w-12 bg-gradient-to-r from-primary via-secondary to-accent shadow-lg' 
                : 'w-3 bg-muted-foreground/30 hover:bg-muted-foreground/50'
            )}
            aria-label={`Ir a perfil ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function ProfilePreviewCard({ profile, onClick }: { profile: Profile; onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="w-64 bg-card rounded-2xl overflow-hidden shadow-xl cursor-pointer"
    >
      <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
        {profile.coverMedia ? (
          profile.coverMedia.type === 'image' ? (
            <img
              src={profile.coverMedia.url}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          ) : null
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-primary/30">
            {profile.name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
      </div>
      <div className="p-4">
        <h4 className="text-xl font-bold mb-1 truncate">{profile.name}</h4>
        <p className="text-sm text-muted-foreground truncate">{profile.location.city}</p>
      </div>
    </div>
  )
}
