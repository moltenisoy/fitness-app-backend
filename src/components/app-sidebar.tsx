import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  House, 
  Article, 
  UserCircle, 
  Barbell, 
  Buildings,
  GearSix,
  Heart,
  Lightning,
  Shield,
  CaretLeft,
  CaretRight,
  Sparkle,
  SquaresFour
} from '@phosphor-icons/react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Separator } from './ui/separator'
import { useAuth } from '@/lib/auth-context'

interface AppSidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export function AppSidebar({ currentPage, onNavigate }: AppSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { currentUser } = useAuth()

  const menuItems = [
    { id: 'home', label: 'Inicio', icon: House, color: 'text-primary', gradient: 'from-primary/20 to-primary/5' },
    { id: 'articles', label: 'Artículos', icon: Article, color: 'text-success', gradient: 'from-success/20 to-success/5' },
  ]

  if (currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym')) {
    menuItems.push({ 
      id: 'dashboard', 
      label: 'Mi Perfil', 
      icon: UserCircle, 
      color: 'text-secondary', 
      gradient: 'from-secondary/20 to-secondary/5' 
    })
    menuItems.push({ 
      id: 'my-profiles', 
      label: 'Mis Perfiles', 
      icon: SquaresFour, 
      color: 'text-accent', 
      gradient: 'from-accent/20 to-accent/5' 
    })
  }

  if (currentUser && currentUser.role === 'admin') {
    menuItems.push({ 
      id: 'admin', 
      label: 'Admin', 
      icon: GearSix, 
      color: 'text-accent', 
      gradient: 'from-accent/20 to-accent/5' 
    })
  }

  const features = [
    { icon: Heart, label: 'Personalización con IA', color: 'text-primary' },
    { icon: Lightning, label: 'Comunidad Activa', color: 'text-secondary' },
    { icon: Shield, label: 'Seguro y Verificado', color: 'text-success' },
  ]

  return (
    <>
      <motion.aside
        className="hidden lg:flex fixed left-0 top-16 bottom-0 bg-sidebar border-r border-sidebar-border shadow-lg z-40 flex-col"
        initial={false}
        animate={{ width: isCollapsed ? 80 : 280 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant={isActive ? 'default' : 'ghost'}
                    className={`w-full justify-start gap-3 h-12 ${
                      isActive 
                        ? `bg-gradient-to-r ${item.gradient} text-foreground border border-${item.color.replace('text-', '')}/30 shadow-sm` 
                        : 'hover:bg-sidebar-accent'
                    }`}
                    onClick={() => onNavigate(item.id)}
                  >
                    <Icon 
                      size={24} 
                      weight={isActive ? 'fill' : 'regular'} 
                      className={isActive ? item.color : 'text-sidebar-foreground'}
                    />
                    <AnimatePresence mode="wait">
                      {!isCollapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="font-semibold"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {isActive && !isCollapsed && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto"
                      >
                        <Sparkle size={16} weight="fill" className={item.color} />
                      </motion.div>
                    )}
                  </Button>
                </motion.div>
              )
            })}
          </div>

          {!isCollapsed && (
            <>
              <Separator className="my-6" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-3">
                  Categorías
                </h3>
                <div className="space-y-1">
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors group">
                    <div className="p-1.5 rounded-md bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                      <Barbell size={18} className="text-secondary" weight="duotone" />
                    </div>
                    <span className="text-sm font-medium text-sidebar-foreground">Entrenadores</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors group">
                    <div className="p-1.5 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Buildings size={18} className="text-primary" weight="duotone" />
                    </div>
                    <span className="text-sm font-medium text-sidebar-foreground">Gimnasios</span>
                  </button>
                </div>
              </motion.div>

              <Separator className="my-6" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-primary/10 via-accent/5 to-success/10 border border-primary/20 rounded-xl p-4"
              >
                <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                  <Sparkle size={18} weight="fill" className="text-accent" />
                  Tendencias 2025
                </h3>
                <div className="space-y-2">
                  {features.map((feature, index) => {
                    const Icon = feature.icon
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-start gap-2"
                      >
                        <Icon size={16} weight="fill" className={feature.color} />
                        <span className="text-xs text-muted-foreground leading-tight">
                          {feature.label}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            </>
          )}
        </div>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full justify-center hover:bg-sidebar-accent"
          >
            {isCollapsed ? (
              <CaretRight size={20} weight="bold" className="text-sidebar-foreground" />
            ) : (
              <>
                <CaretLeft size={20} weight="bold" className="text-sidebar-foreground mr-2" />
                <span className="text-xs font-semibold">Contraer</span>
              </>
            )}
          </Button>
        </div>
      </motion.aside>

      <motion.div
        className="hidden lg:block"
        initial={false}
        animate={{ width: isCollapsed ? 80 : 280 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </>
  )
}
