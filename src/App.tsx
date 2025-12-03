import { useState } from 'react'
import { AuthProvider } from '@/lib/auth-context'
import { Header } from '@/components/header'
import { HomePage } from '@/components/home-page'
import { DashboardPage } from '@/components/dashboard-page'
import { ArticlesPage } from '@/components/articles-page'
import { AdminDashboard } from '@/components/admin-dashboard'
import { Toaster } from '@/components/ui/sonner'
import { useSeedData } from '@/hooks/use-seed-data'
import { useAuth } from '@/lib/auth-context'
import { Heart, Lightning, Shield } from '@phosphor-icons/react'

function AppContent() {
  useSeedData()
  const { currentUser } = useAuth()
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'articles' | 'admin'>('home')

  const handleNavigate = (page: string) => {
    if (page === 'home' || page === 'dashboard' || page === 'articles' || page === 'admin') {
      setCurrentPage(page)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
      <main>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'dashboard' && <DashboardPage />}
        {currentPage === 'articles' && <ArticlesPage />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>
      
      <footer className="border-t mt-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Heart size={20} weight="fill" className="text-white" />
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  FitConnect
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Conectando personas con los mejores profesionales del fitness en Argentina
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-2 mb-3 text-secondary">
                <Lightning size={24} weight="fill" />
                <span className="font-semibold">Accesible para Todos</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Opciones de fitness para todos los niveles socioeconómicos. Transformando vidas a través del movimiento.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end text-center md:text-right">
              <div className="flex items-center gap-2 mb-3 text-success">
                <Shield size={24} weight="fill" />
                <span className="font-semibold">Seguro y Confiable</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Datos protegidos y privados. Reseñas verificadas de usuarios reales.
              </p>
            </div>
          </div>

          <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-muted-foreground text-center md:text-left">
              © 2024 FitConnect Argentina. Todos los derechos reservados.
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                Hecho con <Heart size={12} weight="fill" className="text-secondary" /> en Argentina
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  )
}

export default App