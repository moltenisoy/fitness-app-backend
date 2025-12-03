import { useEffect, useState } from 'react'
import { useKV } from '@github/spark/hooks'
import type { VisitorStats } from '@/lib/types'

export function useVisitorTracking() {
  const [stats, setStats] = useKV<VisitorStats>('visitor-stats', {
    totalVisitors: 0,
    onlineUsers: [],
    lastUpdated: Date.now()
  })
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`)

  useEffect(() => {
    const addSession = () => {
      setStats((current) => {
        const currentStats = current || { totalVisitors: 0, onlineUsers: [], lastUpdated: Date.now() }
        
        if (!currentStats.onlineUsers.includes(sessionId)) {
          return {
            totalVisitors: currentStats.totalVisitors + 1,
            onlineUsers: [...currentStats.onlineUsers, sessionId],
            lastUpdated: Date.now()
          }
        }
        return currentStats
      })
    }

    const removeSession = () => {
      setStats((current) => {
        const currentStats = current || { totalVisitors: 0, onlineUsers: [], lastUpdated: Date.now() }
        return {
          ...currentStats,
          onlineUsers: currentStats.onlineUsers.filter(id => id !== sessionId),
          lastUpdated: Date.now()
        }
      })
    }

    const heartbeat = setInterval(() => {
      setStats((current) => {
        const currentStats = current || { totalVisitors: 0, onlineUsers: [], lastUpdated: Date.now() }
        if (!currentStats.onlineUsers.includes(sessionId)) {
          return {
            ...currentStats,
            onlineUsers: [...currentStats.onlineUsers, sessionId],
            lastUpdated: Date.now()
          }
        }
        return { ...currentStats, lastUpdated: Date.now() }
      })
    }, 30000)

    addSession()

    window.addEventListener('beforeunload', removeSession)

    return () => {
      clearInterval(heartbeat)
      removeSession()
      window.removeEventListener('beforeunload', removeSession)
    }
  }, [sessionId, setStats])

  return {
    onlineCount: stats?.onlineUsers?.length || 0,
    totalVisitors: stats?.totalVisitors || 0
  }
}
