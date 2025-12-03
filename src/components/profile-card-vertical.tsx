import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star, MapPin, CurrencyDollar, Barbell, Buildings, Play } from '@phosphor-icons/react'
import type { Profile, Review } from '@/lib/types'
import { motion } from 'framer-motion'

interface ProfileCardVerticalProps {
  profile: Profile
  reviews: Review[]
  onClick: () => void
}

export function ProfileCardVertical({ profile, reviews, onClick }: ProfileCardVerticalProps) {
  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  const initials = profile.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card 
        className="cursor-pointer hover:shadow-lg transition-shadow h-full flex flex-col overflow-hidden" 
        onClick={onClick}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
          {profile.coverMedia ? (
            profile.coverMedia.type === 'video' ? (
              <div className="relative w-full h-full group">
                <video
                  src={profile.coverMedia.url}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause()
                    e.currentTarget.currentTime = 0
                  }}
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <Play size={48} weight="fill" className="text-white" />
                </div>
              </div>
            ) : (
              <img
                src={profile.coverMedia.url}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            )
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
              {profile.type === 'trainer' ? (
                <Barbell size={64} className="text-primary/40" />
              ) : (
                <Buildings size={64} className="text-primary/40" />
              )}
            </div>
          )}
          
          <div className="absolute top-3 right-3 flex gap-2">
            {profile.verified && (
              <Badge variant="secondary" className="text-xs shadow-md">
                Verificado
              </Badge>
            )}
          </div>
          
          <div className="absolute bottom-3 left-3">
            <Avatar className="h-14 w-14 border-2 border-white shadow-lg">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <CardContent className="flex-1 p-4">
          <div className="mb-2">
            <h3 className="font-semibold text-lg truncate mb-1">{profile.name}</h3>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
              {profile.type === 'trainer' ? (
                <Barbell size={14} />
              ) : (
                <Buildings size={14} />
              )}
              <span>{profile.type === 'trainer' ? 'Entrenador Personal' : 'Gimnasio'}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={14}
                weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                className={star <= Math.round(averageRating) ? 'text-accent' : 'text-muted-foreground'}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">
              ({reviews.length})
            </span>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
            {profile.bio}
          </p>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs">
              <MapPin size={14} className="text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground truncate">
                {profile.location.city}, {profile.location.province}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <CurrencyDollar size={14} className="text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground">
                ${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <div className="flex flex-wrap gap-1">
            {profile.services.slice(0, 2).map((service) => (
              <Badge key={service} variant="outline" className="text-xs">
                {service}
              </Badge>
            ))}
            {profile.services.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{profile.services.length - 2}
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
