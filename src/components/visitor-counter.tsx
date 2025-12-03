import { Users, Eye, TrendUp } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useVisitorTracking } from '@/hooks/use-visitor-tracking'
import { useEffect, useState } from 'react'

export function VisitorCounter() {
  const { onlineCount, totalVisitors } = useVisitorTracking()
  const [prevOnline, setPrevOnline] = useState(onlineCount)
  const [shouldPulse, setShouldPulse] = useState(false)
  const [isIncreasing, setIsIncreasing] = useState(false)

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
    <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm border rounded-lg px-3 py-2 shadow-sm">
      <motion.div 
        className="flex items-center gap-2"
        animate={shouldPulse ? { scale: [1, 1.15, 1] } : {}}
        transition={{ duration: 0.25 }}
      >
        <div className="relative">
          <div className={`p-1.5 rounded-full ${isIncreasing ? 'bg-success/20' : 'bg-primary/20'}`}>
            <Users size={18} className={isIncreasing ? 'text-success' : 'text-primary'} weight="duotone" />
          </div>
          <motion.div 
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-success rounded-full"
            animate={{ 
              scale: shouldPulse ? [1, 1.5, 1] : 1,
              opacity: [1, 0.7, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        <div className="flex flex-col">
          <AnimatePresence mode="wait">
            <motion.span
              key={onlineCount}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="font-bold text-foreground text-sm leading-none"
            >
              {onlineCount}
            </motion.span>
          </AnimatePresence>
          <span className="text-xs text-muted-foreground hidden sm:inline leading-none mt-0.5">
            en línea
          </span>
        </div>
        {isIncreasing && (
          <motion.div
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <TrendUp size={14} className="text-success" weight="bold" />
          </motion.div>
        )}
      </motion.div>
      
      <div className="h-6 w-px bg-border" />
      
      <div className="flex items-center gap-2">
        <Eye size={18} className="text-accent" weight="duotone" />
        <div className="flex flex-col">
          <span className="font-bold text-foreground text-sm leading-none">
            {totalVisitors.toLocaleString()}
          </span>
          <span className="text-xs text-muted-foreground hidden sm:inline leading-none mt-0.5">
            visitas
          </span>
        </div>
      </div>
    </div>
  )
}
