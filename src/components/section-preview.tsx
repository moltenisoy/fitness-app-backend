import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from '@phosphor-icons/react'
import type { Profile } from '@/lib/types'

interface SectionPreviewProps {
  title: string
  description: string
  icon: React.ReactNode
  profiles: Profile[]
  accentColor: string
  gradientFrom: string
  gradientTo: string
  onClick: () => void
}

export function SectionPreview({
  title,
  description,
  icon,
  profiles,
  accentColor,
  gradientFrom,
  gradientTo,
  onClick
}: SectionPreviewProps) {
  const previewProfiles = profiles.slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="relative cursor-pointer group"
      onClick={onClick}
    >
      <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${gradientFrom} ${gradientTo} p-8 shadow-2xl border-2 border-white/10`}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <motion.div 
              className={`flex items-center justify-center h-16 w-16 rounded-2xl ${accentColor} shadow-xl`}
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              {icon}
            </motion.div>
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">{title}</h2>
              <p className="text-white/90 text-lg">{description}</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-2 text-base">
                {profiles.length} profesionales disponibles
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {previewProfiles.map((profile, index) => (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 bg-background/90 backdrop-blur-sm"
                >
                  <div className="relative h-40 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
                    {profile.coverMedia ? (
                      profile.coverMedia.type === 'video' ? (
                        <video
                          src={profile.coverMedia.url}
                          className="w-full h-full object-cover"
                          muted
                          loop
                          autoPlay
                        />
                      ) : (
                        <img
                          src={profile.coverMedia.url}
                          alt={profile.name}
                          className="w-full h-full object-cover"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-primary/30">
                        {profile.name.charAt(0)}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h4 className="text-sm font-bold truncate text-foreground">{profile.name}</h4>
                    <p className="text-xs text-muted-foreground truncate">{profile.location.city}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <Button 
            className="w-full h-14 text-lg font-bold bg-white text-background hover:bg-white/90 shadow-xl group-hover:shadow-2xl transition-all gap-3"
            size="lg"
          >
            <span>Explorar {title}</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowRight size={24} weight="bold" />
            </motion.div>
          </Button>
        </div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          initial={false}
        />
      </div>
    </motion.div>
  )
}
