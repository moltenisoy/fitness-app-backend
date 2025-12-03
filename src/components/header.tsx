import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AuthDialog } from './auth-dialog'
import { useAuth } from '@/lib/auth-context'
import { useKV } from '@github/spark/hooks'
import { SignIn, SignOut, Users, Eye } from '@phosphor-icons/react'

interface HeaderProps {
  onNavigate: (page: string) => void
  currentPage: string
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const { currentUser, logout } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const [stats] = useKV<{ totalVisitors: number; onlineUsers: string[] }>('visitorStats', {
    totalVisitors: 0,
    onlineUsers: []
  })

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
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-sm">
                <Users weight="fill" className="text-accent" />
                <span className="font-medium">{(stats?.onlineUsers || []).length}</span>
                <span className="text-muted-foreground">en línea</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Eye weight="fill" className="text-muted-foreground" />
                <span className="font-medium">{stats?.totalVisitors || 0}</span>
                <span className="text-muted-foreground">visitantes</span>
              </div>
            </div>

            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-sm font-medium">{currentUser.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {currentUser.role === 'trainer' ? 'Entrenador' : 
                     currentUser.role === 'gym' ? 'Gimnasio' : 'Usuario'}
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
          <nav className="container flex items-center gap-2 px-4 py-2">
            <Button
              variant={currentPage === 'home' ? 'default' : 'ghost'}
              onClick={() => onNavigate('home')}
              size="sm"
              className="flex-1"
            >
              Inicio
            </Button>
            <Button
              variant={currentPage === 'articles' ? 'default' : 'ghost'}
              onClick={() => onNavigate('articles')}
              size="sm"
              className="flex-1"
            >
              Artículos
            </Button>
            {currentUser && (currentUser.role === 'trainer' || currentUser.role === 'gym') && (
              <Button
                variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                onClick={() => onNavigate('dashboard')}
                size="sm"
                className="flex-1"
              >
                Mi Perfil
              </Button>
            )}
          </nav>
        </div>
      </header>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}
