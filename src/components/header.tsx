import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AuthDialog } from './auth-dialog'
import { ProfilePhotoUpload } from './profile-photo-upload'
import { useAuth } from '@/lib/auth-context'
import { useTheme } from '@/hooks/use-theme'
import { useVisitorTracking } from '@/hooks/use-visitor-tracking'
import { 
  SignIn, 
  SignOut, 
  UserCircle, 
  House, 
  Article, 
  GearSix,
  List,
  Sparkle,
  Lightning,
  Moon,
  Sun,
  Users,
  Eye,
  UserPlus
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from './ui/sheet'

interface HeaderProps {
  onNavigate: (page: string) => void
  currentPage: string
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const { currentUser, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { onlineCount, totalVisitors } = useVisitorTracking()
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'trainer':
        return 'bg-secondary/20 text-secondary border-secondary/40'
      case 'gym':
        return 'bg-primary/20 text-primary border-primary/40'
      case 'admin':
        return 'bg-accent/20 text-accent border-accent/40'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'trainer':
        return 'Entrenador'
      case 'gym':
        return 'Gimnasio'
      case 'admin':
        return 'Admin'
      default:
        return 'Usuario'
    }
  }

  const menuItems = [
    { id: 'home', label: 'Inicio', icon: House },
    { id: 'articles', label: 'Artículos', icon: Article },
  ]

  if (currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym')) {
    menuItems.push({ id: 'dashboard', label: 'Mi Perfil', icon: UserCircle })
    menuItems.push({ id: 'my-profiles', label: 'Mis Perfiles', icon: List })
  }

  if (currentUser && currentUser.role === 'admin') {
    menuItems.push({ id: 'admin', label: 'Admin', icon: GearSix })
  }

  const handleNavigateAndClose = (page: string) => {
    onNavigate(page)
    setMobileMenuOpen(false)
  }

  const openAuthDialog = (mode: 'login' | 'register') => {
    setAuthMode(mode)
    setAuthOpen(true)
  }

  return (
    <>
      <motion.header 
        className="sticky top-0 z-50 w-full border-b-2 border-primary/30 bg-card/95 backdrop-blur-xl supports-[backdrop-filter]:bg-card/90 shadow-2xl"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, type: "spring" }}
      >
        <div className="container flex h-16 md:h-20 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4 md:gap-6">
            <motion.button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 md:gap-3 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div 
                className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Lightning size={24} weight="fill" className="text-background md:w-7 md:h-7" />
              </motion.div>
              <div className="flex flex-col">
                <motion.div 
                  className="text-lg md:text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                >
                  FitConnect
                </motion.div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Badge variant="outline" className="text-[10px] md:text-xs bg-accent/20 text-accent border-accent/50 font-semibold px-1.5 md:px-2 py-0">
                    Argentina
                  </Badge>
                  <Badge variant="outline" className="text-[10px] md:text-xs bg-primary/20 text-primary border-primary/50 font-semibold px-1.5 md:px-2 py-0">
                    2025
                  </Badge>
                </div>
              </div>
            </motion.button>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <motion.div 
              className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/30 shadow-md"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-1.5 rounded-full bg-accent/20">
                <Eye size={16} className="text-accent" weight="duotone" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-accent leading-tight">
                  {totalVisitors.toLocaleString()}
                </span>
                <span className="text-[10px] text-muted-foreground leading-tight">
                  Visitas
                </span>
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="outline" 
                size="icon"
                onClick={toggleTheme}
                className="shadow-lg border-2 border-border hover:bg-accent/20 hover:border-accent/50 h-9 w-9 md:h-10 md:w-10"
              >
                {theme === 'dark' ? (
                  <Sun size={18} weight="fill" className="text-accent md:w-5 md:h-5" />
                ) : (
                  <Moon size={18} weight="fill" className="text-primary md:w-5 md:h-5" />
                )}
              </Button>
            </motion.div>
            
            {currentUser ? (
              <div className="flex items-center gap-2 md:gap-3">
                <ProfilePhotoUpload />
                
                <motion.div 
                  className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30 shadow-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold leading-tight text-foreground">{currentUser.name}</span>
                    <Badge variant="outline" className={`text-xs mt-1 ${getRoleBadgeStyle(currentUser.role)}`}>
                      {getRoleLabel(currentUser.role)}
                    </Badge>
                  </div>
                </motion.div>

                <motion.div 
                  className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 shadow-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="relative">
                    <div className="p-1.5 rounded-full bg-primary/20">
                      <Users size={16} className="text-primary" weight="duotone" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full animate-pulse" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-primary leading-tight">
                      {onlineCount}
                    </span>
                    <span className="text-[10px] text-muted-foreground leading-tight">
                      En línea
                    </span>
                  </div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="default"
                    onClick={logout}
                    className="shadow-lg hover:bg-destructive/20 hover:text-destructive hover:border-destructive/50 border-2 border-border font-semibold h-9 md:h-10"
                  >
                    <SignOut className="md:mr-2" size={18} weight="bold" />
                    <span className="hidden sm:inline">Salir</span>
                  </Button>
                </motion.div>
              </div>
            ) : (
              <>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden sm:block"
                >
                  <Button 
                    onClick={() => openAuthDialog('login')} 
                    variant="outline"
                    size="default"
                    className="shadow-lg border-2 border-primary/30 hover:bg-primary/10 font-semibold text-sm md:text-base h-9 md:h-10 px-3 md:px-4"
                  >
                    <SignIn className="mr-1 md:mr-2" size={18} weight="bold" />
                    Ingresar
                  </Button>
                </motion.div>

                <motion.div 
                  className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 shadow-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="relative">
                    <div className="p-1.5 rounded-full bg-primary/20">
                      <Users size={16} className="text-primary" weight="duotone" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full animate-pulse" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-primary leading-tight">
                      {onlineCount}
                    </span>
                    <span className="text-[10px] text-muted-foreground leading-tight">
                      En línea
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden sm:block"
                >
                  <Button 
                    onClick={() => openAuthDialog('register')} 
                    size="default"
                    className="shadow-xl bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-90 transition-opacity font-bold text-sm md:text-base border-2 border-primary/30 text-background h-9 md:h-10 px-3 md:px-4"
                  >
                    <UserPlus className="mr-1 md:mr-2" size={18} weight="bold" />
                    Registrarse
                    <Sparkle className="ml-1 md:ml-2" size={14} weight="fill" />
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="sm:hidden"
                >
                  <Button 
                    onClick={() => openAuthDialog('login')} 
                    size="icon"
                    className="shadow-xl bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-90 transition-opacity border-2 border-primary/30 text-background h-9 w-9"
                  >
                    <SignIn size={18} weight="bold" />
                  </Button>
                </motion.div>
              </>
            )}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden border-2 border-border shadow-lg h-9 w-9 md:h-10 md:w-10">
                  <List size={20} weight="bold" className="md:w-6 md:h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-card">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Lightning size={24} weight="fill" className="text-primary" />
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Menú
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-2">
                  {currentUser && (
                    <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30">
                      <div className="flex items-center gap-3 mb-2">
                        <ProfilePhotoUpload />
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-foreground">{currentUser.name}</span>
                          <Badge variant="outline" className={`text-xs w-fit ${getRoleBadgeStyle(currentUser.role)}`}>
                            {getRoleLabel(currentUser.role)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {menuItems.map((item) => {
                    const Icon = item.icon
                    const isActive = currentPage === item.id
                    return (
                      <Button
                        key={item.id}
                        variant={isActive ? 'default' : 'ghost'}
                        className={`w-full justify-start gap-3 h-12 ${
                          isActive ? 'bg-gradient-to-r from-primary/30 to-primary/10 border border-primary/50' : ''
                        }`}
                        onClick={() => handleNavigateAndClose(item.id)}
                      >
                        <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
                        <span className="font-semibold">{item.label}</span>
                      </Button>
                    )
                  })}
                  
                  <div className="pt-4 border-t border-border">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        toggleTheme()
                        setMobileMenuOpen(false)
                      }}
                    >
                      {theme === 'dark' ? (
                        <>
                          <Sun size={20} weight="fill" className="text-accent" />
                          <span className="font-semibold">Modo Claro</span>
                        </>
                      ) : (
                        <>
                          <Moon size={20} weight="fill" className="text-primary" />
                          <span className="font-semibold">Modo Oscuro</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} mode={authMode} />
    </>
  )
}
