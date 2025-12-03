import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AuthDialog } from './auth-dialog'
import { VisitorCounter } from './visitor-counter'
import { useAuth } from '@/lib/auth-context'
import { SignIn, SignOut } from '@phosphor-icons/react'

interface HeaderProps {
  onNavigate: (page: string) => void
  currentPage: string
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const { currentUser, logout } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors"
            >
              FitConnect
            </button>
            <nav className="hidden md:flex items-center gap-4">
              <Button
                variant={currentPage === 'home' ? 'default' : 'ghost'}
                onClick={() => onNavigate('home')}
                size="sm"
              >
                Inicio
              </Button>
              <Button
                variant={currentPage === 'articles' ? 'default' : 'ghost'}
                onClick={() => onNavigate('articles')}
                size="sm"
              >
                Artículos
              </Button>
              {currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym') && (
                <Button
                  variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('dashboard')}
                  size="sm"
                >
                  Mi Perfil
                </Button>
              )}
              {currentUser && currentUser.role === 'admin' && (
                <Button
                  variant={currentPage === 'admin' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('admin')}
                  size="sm"
                >
                  Admin
                </Button>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <VisitorCounter />
            </div>

            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-sm font-medium">{currentUser.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {currentUser.role === 'trainer' ? 'Entrenador' : 
                     currentUser.role === 'gym' ? 'Gimnasio' : 
                     currentUser.role === 'admin' ? 'Admin' : 'Usuario'}
                  </Badge>
                </div>
                <Button variant="outline" size="sm" onClick={logout}>
                  <SignOut className="mr-2" />
                  Salir
                </Button>
              </div>
            ) : (
              <Button onClick={() => setAuthOpen(true)} size="sm">
                <SignIn className="mr-2" />
                Ingresar
              </Button>
            )}
          </div>
        </div>

        <div className="md:hidden border-t">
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
              className="flex-shrink-0"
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
                className="flex-shrink-0"
              >
                Admin
              </Button>
            )}
          </nav>
        </div>
      </header>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}
