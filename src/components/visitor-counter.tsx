import { Users, Eye } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useVisitorTracking } from '@/hooks/use-visitor-tracking'
import { useEffect, useState } from 'react'

export function VisitorCounter() {
  const { onlineCount, totalVisitors } = useVisitorTracking()
  const [prevOnline, setPrevOnline] = useState(onlineCount)
  const [shouldPulse, setShouldPulse] = useState(false)

  useEffect(() => {
    if (onlineCount !== prevOnline) {
      setShouldPulse(true)
      setPrevOnline(onlineCount)
      const timer = setTimeout(() => setShouldPulse(false), 300)
      return () => clearTimeout(timer)
    }
  }, [onlineCount, prevOnline])

  return (
    <div className="flex items-center gap-4 text-sm">
      <motion.div 
        className="flex items-center gap-1.5"
        animate={shouldPulse ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <div className="relative">
          <Users size={18} className="text-primary" weight="fill" />
          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
        <AnimatePresence mode="wait">
          <motion.span
            key={onlineCount}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="font-semibold text-foreground"
          >
            {onlineCount}
          </motion.span>
        </AnimatePresence>
        <span className="text-muted-foreground hidden sm:inline">en línea</span>
      </motion.div>
      
      <div className="h-4 w-px bg-border" />
      
      <div className="flex items-center gap-1.5">
        <Eye size={18} className="text-muted-foreground" />
        <span className="font-medium text-foreground">{totalVisitors.toLocaleString()}</span>
        <span className="text-muted-foreground hidden sm:inline">visitas</span>
      </div>
    </div>
  )
}
