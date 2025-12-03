import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { ProfileCardVertical } from './profile-card-vertical'
import type { Profile, Review } from '@/lib/types'
import { motion, AnimatePresence } from 'framer-motion'

interface ProfileCarouselProps {
  profiles: Profile[]
  reviews: Review[]
  onProfileClick: (profile: Profile) => void
}

export function ProfileCarousel({ profiles, reviews, onProfileClick }: ProfileCarouselProps) {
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

  const visibleProfiles = profiles.slice(currentIndex, currentIndex + 3)
  if (visibleProfiles.length < 3) {
    visibleProfiles.push(...profiles.slice(0, 3 - visibleProfiles.length))
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrevious}
          className="shrink-0 h-12 w-12"
          disabled={profiles.length <= 1}
        >
          <CaretLeft size={24} />
        </Button>

        <div className="flex-1 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              {visibleProfiles.map((profile, idx) => (
                <motion.div
                  key={`${profile.id}-${currentIndex}-${idx}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -100 }}
                  transition={{ duration: 0.15 }}
                  className="h-full"
                >
                  <ProfileCardVertical
                    profile={profile}
                    reviews={reviews.filter(r => r.profileId === profile.id)}
                    onClick={() => onProfileClick(profile)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          className="shrink-0 h-12 w-12"
          disabled={profiles.length <= 1}
        >
          <CaretRight size={24} />
        </Button>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {profiles.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1)
              setCurrentIndex(idx)
            }}
            className={`h-2 rounded-full transition-all ${
              idx === currentIndex 
                ? 'w-8 bg-primary' 
                : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            aria-label={`Ir a perfil ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
