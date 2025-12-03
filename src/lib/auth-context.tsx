import { createContext, useContext, useEffect, ReactNode } from 'react'
import { useKV } from '@github/spark/hooks'
import type { User } from './types'

interface AuthContextType {
  currentUser: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string, role: User['role']) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useKV<User[]>('users', [])
  const [currentUserId, setCurrentUserId] = useKV<string | null>('currentUserId', null)
  const [visitorId, setVisitorId] = useKV<string>('visitorId', '')
  const [stats, setStats] = useKV<{ totalVisitors: number; onlineUsers: string[] }>('visitorStats', {
    totalVisitors: 0,
    onlineUsers: []
  })

  useEffect(() => {
    if (!visitorId) {
      const newVisitorId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      setVisitorId(newVisitorId)
      setStats(current => {
        const curr = current || { totalVisitors: 0, onlineUsers: [] }
        return {
          totalVisitors: curr.totalVisitors + 1,
          onlineUsers: [...curr.onlineUsers, newVisitorId]
        }
      })
    } else {
      setStats(current => {
        const curr = current || { totalVisitors: 0, onlineUsers: [] }
        return {
          ...curr,
          onlineUsers: curr.onlineUsers.includes(visitorId) 
            ? curr.onlineUsers 
            : [...curr.onlineUsers, visitorId]
        }
      })
    }

    return () => {
      if (visitorId) {
        setStats(current => {
          const curr = current || { totalVisitors: 0, onlineUsers: [] }
          return {
            ...curr,
            onlineUsers: curr.onlineUsers.filter(id => id !== visitorId)
          }
        })
      }
    }
  }, [visitorId, setVisitorId, setStats])

  const currentUser = (users || []).find(u => u.id === currentUserId) || null

  const login = async (email: string, password: string): Promise<boolean> => {
    const user = (users || []).find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUserId(user.id)
      return true
    }
    return false
  }

  const register = async (email: string, password: string, name: string, role: User['role']): Promise<boolean> => {
    if ((users || []).some(u => u.email === email)) {
      return false
    }

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      email,
      password,
      name,
      role,
      createdAt: Date.now()
    }

    setUsers(current => [...(current || []), newUser])
    setCurrentUserId(newUser.id)
    return true
  }

  const logout = () => {
    setCurrentUserId(null)
  }

  const updateUser = (updates: Partial<User>) => {
    if (!currentUser) return
    setUsers(current =>
      (current || []).map(u => u.id === currentUser.id ? { ...u, ...updates } : u)
    )
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
