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
      
      <footer className="border-t mt-16">
        <div className="container px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground text-center md:text-left">
              <strong className="text-foreground">FitConnect Argentina</strong>
              <p className="mt-1">Conectando personas con los mejores profesionales del fitness</p>
            </div>
            <div className="text-xs text-muted-foreground text-center md:text-right">
              <p>Datos protegidos y privados</p>
              <p>© 2024 FitConnect. Todos los derechos reservados.</p>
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