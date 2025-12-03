import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AuthDialog } from './auth-dialog'
import { useAuth } from '@/lib/auth-context'
import { 
  SignIn, 
  SignOut, 
  UserCircle, 
  House, 
  Article, 
  GearSix,
  List,
  Sparkle,
  Lightning
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from './ui/sheet'

interface HeaderProps {
  onNavigate: (page: string) => void
  currentPage: string
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const { currentUser, logout } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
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
  }

  if (currentUser && currentUser.role === 'admin') {
    menuItems.push({ id: 'admin', label: 'Admin', icon: GearSix })
  }

  const handleNavigateAndClose = (page: string) => {
    onNavigate(page)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <motion.header 
        className="sticky top-0 z-50 w-full border-b-2 border-primary/30 bg-card/95 backdrop-blur-xl supports-[backdrop-filter]:bg-card/90 shadow-2xl"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, type: "spring" }}
      >
        <div className="container flex h-20 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-6">
            <motion.button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div 
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Lightning size={28} weight="fill" className="text-background" />
              </motion.div>
              <div className="flex flex-col">
                <motion.div 
                  className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                >
                  FitConnect
                </motion.div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs bg-accent/20 text-accent border-accent/50 font-semibold">
                    Argentina
                  </Badge>
                  <Badge variant="outline" className="text-xs bg-primary/20 text-primary border-primary/50 font-semibold">
                    2025
                  </Badge>
                </div>
              </div>
            </motion.button>
          </div>

          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <motion.div 
                  className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30 shadow-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30">
                    <UserCircle size={24} className="text-primary" weight="duotone" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold leading-tight text-foreground">{currentUser.name}</span>
                    <Badge variant="outline" className={`text-xs mt-1 ${getRoleBadgeStyle(currentUser.role)}`}>
                      {getRoleLabel(currentUser.role)}
                    </Badge>
                  </div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="default"
                    onClick={logout}
                    className="shadow-lg hover:bg-destructive/20 hover:text-destructive hover:border-destructive/50 border-2 border-border font-semibold"
                  >
                    <SignOut className="mr-2" size={18} weight="bold" />
                    <span className="hidden sm:inline">Salir</span>
                  </Button>
                </motion.div>
              </div>
            ) : (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={() => setAuthOpen(true)} 
                  size="default"
                  className="shadow-xl bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-90 transition-opacity font-bold text-base border-2 border-primary/30 text-background"
                >
                  <SignIn className="mr-2" size={20} weight="bold" />
                  Ingresar
                  <Sparkle className="ml-2" size={16} weight="fill" />
                </Button>
              </motion.div>
            )}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden border-2 border-border shadow-lg">
                  <List size={24} weight="bold" />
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
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}
