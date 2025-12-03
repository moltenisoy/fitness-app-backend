import { Users, Eye, TrendUp, X } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useVisitorTracking } from '@/hooks/use-visitor-tracking'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'

export function VisitorCounter() {
  const { onlineCount, totalVisitors } = useVisitorTracking()
  const [prevOnline, setPrevOnline] = useState(onlineCount)
  const [shouldPulse, setShouldPulse] = useState(false)
  const [isIncreasing, setIsIncreasing] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  useEffect(() => {
    if (onlineCount !== prevOnline) {
      setShouldPulse(true)
      setIsIncreasing(onlineCount > prevOnline)
      setPrevOnline(onlineCount)
      const timer = setTimeout(() => {
        setShouldPulse(false)
        setIsIncreasing(false)
      }, 400)
      return () => clearTimeout(timer)
    }
  }, [onlineCount, prevOnline])

  return (
    <motion.div 
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, y: 100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
    >
      <motion.div 
        className="bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-md border-2 border-primary/20 rounded-2xl shadow-2xl overflow-hidden"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {!isMinimized ? (
          <div className="p-4 min-w-[280px]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                Estadísticas en Vivo
              </h3>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full hover:bg-destructive/10 hover:text-destructive"
                onClick={() => setIsMinimized(true)}
              >
                <X size={14} weight="bold" />
              </Button>
            </div>

            <div className="space-y-3">
              <motion.div 
                className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20"
                animate={shouldPulse ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <div className="relative">
                  <div className="p-2 rounded-full bg-primary/20">
                    <Users size={24} className="text-primary" weight="duotone" />
                  </div>
                  <motion.div 
                    className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-card"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [1, 0.7, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={onlineCount}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="text-2xl font-bold text-primary"
                      >
                        {onlineCount}
                      </motion.span>
                    </AnimatePresence>
                    {isIncreasing && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                      >
                        <TrendUp size={18} className="text-success" weight="bold" />
                      </motion.div>
                    )}
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Usuarios en línea
                  </p>
                </div>
              </motion.div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20">
                <div className="p-2 rounded-full bg-accent/20">
                  <Eye size={24} className="text-accent" weight="duotone" />
                </div>
                <div className="flex-1">
                  <span className="text-2xl font-bold text-accent block">
                    {totalVisitors.toLocaleString()}
                  </span>
                  <p className="text-xs font-medium text-muted-foreground">
                    Visitas totales
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsMinimized(false)}
            className="p-3 flex items-center gap-2 hover:bg-primary/5 transition-colors"
          >
            <div className="relative">
              <Users size={20} className="text-primary" weight="duotone" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full animate-pulse" />
            </div>
            <span className="text-sm font-bold text-primary">{onlineCount}</span>
          </button>
        )}
      </motion.div>
    </motion.div>
  )
}
