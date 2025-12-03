import { useState } from 'react'
import { AuthProvider } from '@/lib/auth-context'
import { Header } from '@/components/header'
import { AppSidebar } from '@/components/app-sidebar'
import { VisitorCounter } from '@/components/visitor-counter'
import { HomePage } from '@/components/home-page'
import { DashboardPage } from '@/components/dashboard-page'
import { ArticlesPage } from '@/components/articles-page'
import { AdminDashboard } from '@/components/admin-dashboard'
import { Toaster } from '@/components/ui/sonner'
import { useSeedData } from '@/hooks/use-seed-data'
import { useAuth } from '@/lib/auth-context'
import { Heart, Lightning, Shield, Sparkle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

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
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
      <div className="flex">
        <AppSidebar currentPage={currentPage} onNavigate={handleNavigate} />
        
        <main className="flex-1">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'dashboard' && <DashboardPage />}
          {currentPage === 'articles' && <ArticlesPage />}
          {currentPage === 'admin' && <AdminDashboard />}
        </main>
      </div>

      <VisitorCounter />
      
      <footer className="border-t-2 border-primary/10 mt-20 bg-gradient-to-b from-background via-muted/20 to-sidebar/30">
        <div className="container px-4 lg:px-6 py-16">
          <div className="grid md:grid-cols-3 gap-10 mb-12">
            <motion.div 
              className="flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
                  <Lightning size={28} weight="fill" className="text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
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
                <div className="p-3 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 border border-secondary/30">
                  <Heart size={32} weight="fill" className="text-secondary" />
                </div>
                <span className="text-lg font-bold text-foreground">Accesible para Todos</span>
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
                <span className="text-lg font-bold text-foreground">Seguro y Confiable</span>
                <div className="p-3 rounded-xl bg-gradient-to-br from-success/20 to-success/5 border border-success/30">
                  <Shield size={32} weight="fill" className="text-success" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Datos protegidos y privados. Reseñas verificadas de usuarios reales. 
                Comunidad activa y motivadora.
              </p>
            </motion.div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div 
              className="text-sm text-muted-foreground text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © 2025 FitConnect Argentina. Todos los derechos reservados.
            </motion.div>
            <motion.div 
              className="flex flex-wrap items-center justify-center gap-4 text-sm"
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