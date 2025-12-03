import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star, MapPin, CurrencyDollar, Barbell, Buildings, Play, CheckCircle } from '@phosphor-icons/react'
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

  const typeColor = profile.type === 'trainer' 
    ? 'from-secondary/30 to-secondary/10' 
    : 'from-primary/30 to-primary/10'
  
  const iconColor = profile.type === 'trainer' ? 'text-secondary' : 'text-primary'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.18 }}
      className="h-full"
    >
      <Card 
        className="cursor-pointer hover:shadow-2xl hover:shadow-primary/20 transition-all duration-200 h-full flex flex-col overflow-hidden border-2 hover:border-primary/40" 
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
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Play size={56} weight="fill" className="text-white drop-shadow-lg" />
                  </motion.div>
                </div>
              </div>
            ) : (
              <img
                src={profile.coverMedia.url}
                alt={profile.name}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
            )
          ) : (
            <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${typeColor}`}>
              {profile.type === 'trainer' ? (
                <Barbell size={72} weight="duotone" className={`${iconColor} opacity-60`} />
              ) : (
                <Buildings size={72} weight="duotone" className={`${iconColor} opacity-60`} />
              )}
            </div>
          )}
          
          <div className="absolute top-3 right-3 flex gap-2">
            {profile.verified && (
              <Badge className="text-xs shadow-lg bg-success text-success-foreground border-success/50 flex items-center gap-1">
                <CheckCircle size={12} weight="fill" />
                Verificado
              </Badge>
            )}
          </div>
          
          <div className="absolute bottom-3 left-3">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.15 }}
            >
              <Avatar className="h-16 w-16 border-3 border-white shadow-xl ring-2 ring-accent/20">
                <AvatarFallback className={`${profile.type === 'trainer' ? 'bg-secondary' : 'bg-primary'} text-white text-lg font-bold`}>
                  {initials}
                </AvatarFallback>
              </Avatar>
            </motion.div>
          </div>
        </div>

        <CardContent className="flex-1 p-5">
          <div className="mb-3">
            <h3 className="font-bold text-lg truncate mb-1.5">{profile.name}</h3>
            <div className="flex items-center gap-1.5 text-xs">
              {profile.type === 'trainer' ? (
                <Barbell size={16} weight="duotone" className="text-secondary" />
              ) : (
                <Buildings size={16} weight="duotone" className="text-primary" />
              )}
              <span className={`font-medium ${iconColor}`}>
                {profile.type === 'trainer' ? 'Entrenador Personal' : 'Gimnasio'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                className={star <= Math.round(averageRating) ? 'text-accent' : 'text-muted-foreground/40'}
              />
            ))}
            <span className="text-xs font-semibold text-muted-foreground ml-1.5">
              {averageRating > 0 ? averageRating.toFixed(1) : '—'} ({reviews.length})
            </span>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
            {profile.bio}
          </p>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={16} weight="duotone" className="text-primary flex-shrink-0" />
              <span className="text-foreground truncate font-medium">
                {profile.location.city}, {profile.location.province}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CurrencyDollar size={16} weight="duotone" className="text-success flex-shrink-0" />
              <span className="text-foreground font-semibold">
                ${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-5 pt-0">
          <div className="flex flex-wrap gap-2">
            {profile.services.slice(0, 2).map((service) => (
              <Badge 
                key={service} 
                variant="outline" 
                className="text-xs font-medium border-muted-foreground/30 hover:border-accent hover:text-accent transition-colors"
              >
                {service}
              </Badge>
            ))}
            {profile.services.length > 2 && (
              <Badge 
                variant="outline" 
                className="text-xs font-bold bg-accent/10 text-accent border-accent/30"
              >
                +{profile.services.length - 2} más
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
