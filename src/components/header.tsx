import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AuthDialog } from './auth-dialog'
import { VisitorCounter } from './visitor-counter'
import { useAuth } from '@/lib/auth-context'
import { SignIn, SignOut, UserCircle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface HeaderProps {
  onNavigate: (page: string) => void
  currentPage: string
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const { currentUser, logout } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)

  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'trainer':
        return 'bg-secondary/10 text-secondary border-secondary/30'
      case 'gym':
        return 'bg-primary/10 text-primary border-primary/30'
      case 'admin':
        return 'bg-accent/10 text-accent border-accent/30'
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

  return (
    <>
      <motion.header 
        className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 group"
            >
              <motion.div 
                className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.15 }}
              >
                FitConnect
              </motion.div>
              <Badge variant="outline" className="hidden md:flex text-xs bg-accent/10 text-accent border-accent/30">
                Argentina
              </Badge>
            </button>
            <nav className="hidden md:flex items-center gap-2">
              <Button
                variant={currentPage === 'home' ? 'default' : 'ghost'}
                onClick={() => onNavigate('home')}
                size="sm"
                className={currentPage === 'home' ? 'shadow-sm' : ''}
              >
                Inicio
              </Button>
              <Button
                variant={currentPage === 'articles' ? 'default' : 'ghost'}
                onClick={() => onNavigate('articles')}
                size="sm"
                className={currentPage === 'articles' ? 'shadow-sm bg-success text-success-foreground hover:bg-success/90' : ''}
              >
                Artículos
              </Button>
              {currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym') && (
                <Button
                  variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('dashboard')}
                  size="sm"
                  className={currentPage === 'dashboard' ? 'shadow-sm' : ''}
                >
                  Mi Perfil
                </Button>
              )}
              {currentUser && currentUser.role === 'admin' && (
                <Button
                  variant={currentPage === 'admin' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('admin')}
                  size="sm"
                  className={currentPage === 'admin' ? 'shadow-sm bg-accent text-accent-foreground hover:bg-accent/90' : ''}
                >
                  Admin
                </Button>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <VisitorCounter />
            </div>

            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-lg bg-card border shadow-sm">
                  <UserCircle size={20} className="text-primary" weight="duotone" />
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold leading-tight">{currentUser.name}</span>
                    <Badge variant="outline" className={`text-xs mt-0.5 ${getRoleBadgeStyle(currentUser.role)}`}>
                      {getRoleLabel(currentUser.role)}
                    </Badge>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={logout}
                  className="shadow-sm hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                >
                  <SignOut className="mr-2" size={16} weight="bold" />
                  <span className="hidden sm:inline">Salir</span>
                </Button>
              </div>
            ) : (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={() => setAuthOpen(true)} 
                  size="sm"
                  className="shadow-md bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                >
                  <SignIn className="mr-2" size={16} weight="bold" />
                  Ingresar
                </Button>
              </motion.div>
            )}
          </div>
        </div>

        <div className="md:hidden border-t bg-card/50">
          <nav className="container flex items-center gap-2 px-4 py-2 overflow-x-auto">
            <Button
              variant={currentPage === 'home' ? 'default' : 'ghost'}
              onClick={() => onNavigate('home')}
              size="sm"
              className="flex-shrink-0"
            >
              Inicio
            </Button>
            <Button
              variant={currentPage === 'articles' ? 'default' : 'ghost'}
              onClick={() => onNavigate('articles')}
              size="sm"
              className={`flex-shrink-0 ${currentPage === 'articles' ? 'bg-success text-success-foreground hover:bg-success/90' : ''}`}
            >
              Artículos
            </Button>
            {currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym') && (
              <Button
                variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                onClick={() => onNavigate('dashboard')}
                size="sm"
                className="flex-shrink-0"
              >
                Mi Perfil
              </Button>
            )}
            {currentUser && currentUser.role === 'admin' && (
              <Button
                variant={currentPage === 'admin' ? 'default' : 'ghost'}
                onClick={() => onNavigate('admin')}
                size="sm"
                className={`flex-shrink-0 ${currentPage === 'admin' ? 'bg-accent text-accent-foreground hover:bg-accent/90' : ''}`}
              >
                Admin
              </Button>
            )}
          </nav>
        </div>
      </motion.header>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}
