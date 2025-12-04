import { useState, useEffect } from 'react'
import { AuthProvider } from '@/lib/auth-context'
import { useTheme } from '@/hooks/use-theme'
import { Header } from '@/components/header'
import { AppSidebar } from '@/components/app-sidebar'
import { HomePage } from '@/components/home-page'
import { DashboardPage } from '@/components/dashboard-page'
import { ArticlesPage } from '@/components/articles-page'
import { AdminDashboard } from '@/components/admin-dashboard'
import { MyProfiles } from '@/components/my-profiles'
import { Toaster } from '@/components/ui/sonner'
import { useSeedData } from '@/hooks/use-seed-data'
import { useAuth } from '@/lib/auth-context'
import { Heart, Lightning, Shield, Sparkle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

function AppContent() {
  useSeedData()
  const { currentUser } = useAuth()
  const { theme } = useTheme()
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'articles' | 'admin' | 'my-profiles'>('home')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const handleNavigate = (page: string) => {
    if (page === 'home' || page === 'dashboard' || page === 'articles' || page === 'admin' || page === 'my-profiles') {
      setCurrentPage(page)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
      <div className="flex">
        <AppSidebar currentPage={currentPage} onNavigate={handleNavigate} />
        
        <main className="flex-1">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'dashboard' && <DashboardPage />}
          {currentPage === 'articles' && <ArticlesPage />}
          {currentPage === 'admin' && <AdminDashboard />}
          {currentPage === 'my-profiles' && <MyProfiles />}
        </main>
      </div>
      
      <footer className="border-t-2 border-primary/20 mt-20 bg-card/50">
        <div className="container px-4 lg:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-8 md:mb-12">
            <motion.div 
              className="flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 md:h-14 w-12 md:w-14 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
                  <Lightning size={24} weight="fill" className="text-primary-foreground md:w-7 md:h-7" />
                </div>
                <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  FitConnect
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Conectando personas con los mejores profesionales del fitness en Argentina. 
                Transformando vidas a través del movimiento y la comunidad.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 md:p-3 rounded-xl bg-gradient-to-br from-secondary/30 to-secondary/10 border border-secondary/30">
                  <Heart size={24} weight="fill" className="text-secondary md:w-8 md:h-8" />
                </div>
                <span className="text-base md:text-lg font-bold text-foreground">Accesible para Todos</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Opciones de fitness para todos los niveles socioeconómicos. 
                Personalización con IA para maximizar resultados.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col items-center md:items-end text-center md:text-right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-base md:text-lg font-bold text-foreground">Seguro y Confiable</span>
                <div className="p-2 md:p-3 rounded-xl bg-gradient-to-br from-success/30 to-success/10 border border-success/30">
                  <Shield size={24} weight="fill" className="text-success md:w-8 md:h-8" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Datos protegidos y privados. Reseñas verificadas de usuarios reales. 
                Comunidad activa y motivadora.
              </p>
            </motion.div>
          </div>

          <div className="border-t border-border pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <motion.div 
              className="text-sm text-muted-foreground text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © 2025 FitConnect Argentina. Todos los derechos reservados.
            </motion.div>
            <motion.div 
              className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <span className="flex items-center gap-2 text-muted-foreground">
                Hecho con <Heart size={14} weight="fill" className="text-secondary" /> en Argentina
              </span>
              <span className="flex items-center gap-2 text-muted-foreground">
                <Sparkle size={14} weight="fill" className="text-accent" />
                Tendencias 2025
              </span>
            </motion.div>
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