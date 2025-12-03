import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star, MapPin, CurrencyDollar, Barbell, Buildings } from '@phosphor-icons/react'
import type { Profile, Review } from '@/lib/types'
import { motion } from 'framer-motion'

interface ProfileCardProps {
  profile: Profile
  reviews: Review[]
  onClick: () => void
}

export function ProfileCard({ profile, reviews, onClick }: ProfileCardProps) {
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
    >
      <Card className="cursor-pointer hover:shadow-lg transition-shadow h-full flex flex-col" onClick={onClick}>
        <CardHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg truncate">{profile.name}</h3>
                {profile.verified && (
                  <Badge variant="secondary" className="text-xs">
                    Verificado
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                {profile.type === 'trainer' ? (
                  <Barbell size={16} />
                ) : (
                  <Buildings size={16} />
                )}
                <span>{profile.type === 'trainer' ? 'Entrenador Personal' : 'Gimnasio'}</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                    className={star <= Math.round(averageRating) ? 'text-accent' : 'text-muted-foreground'}
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-1">
                  ({reviews.length})
                </span>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1">
          <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
            {profile.bio}
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">
                {profile.location.city}, {profile.location.province}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CurrencyDollar size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">
                ${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <div className="flex flex-wrap gap-1">
            {profile.services.slice(0, 3).map((service) => (
              <Badge key={service} variant="outline" className="text-xs">
                {service}
              </Badge>
            ))}
            {profile.services.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{profile.services.length - 3}
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
