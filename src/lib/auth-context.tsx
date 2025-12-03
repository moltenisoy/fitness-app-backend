import { createContext, useContext, useEffect, ReactNode } from 'react'
import { useKV } from '@github/spark/hooks'
import { apiService } from './api-service'
import type { User } from './types'

interface AuthContextType {
  currentUser: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (email: string, password: string, name: string, role: User['role']) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  authToken: string | null
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useKV<User[]>('users', [])
  const [currentUserId, setCurrentUserId] = useKV<string | null>('currentUserId', null)
  const [authToken, setAuthToken] = useKV<string | null>('authToken', null)
  const [visitorId, setVisitorId] = useKV<string>('visitorId', '')
  const [stats, setStats] = useKV<{ totalVisitors: number; onlineUsers: string[] }>('visitorStats', {
    totalVisitors: 0,
    onlineUsers: []
  })

  useEffect(() => {
    if (authToken) {
      const verification = apiService.verifyToken(authToken)
      if (!verification.valid) {
        setCurrentUserId(null)
        setAuthToken(null)
      }
    }
  }, [authToken, setCurrentUserId, setAuthToken])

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

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const result = await apiService.authenticate(email, password, users || [])
    
    if (result.success && result.data) {
      setCurrentUserId(result.data.user.id)
      setAuthToken(result.data.token)
      return { success: true }
    }
    
    return { success: false, error: result.error }
  }

  const register = async (email: string, password: string, name: string, role: User['role']): Promise<{ success: boolean; error?: string }> => {
    const result = await apiService.registerUser(email, password, name, role, users || [])
    
    if (result.success && result.data) {
      setUsers(current => [...(current || []), result.data!.user])
      setCurrentUserId(result.data.user.id)
      setAuthToken(result.data.token)
      return { success: true }
    }
    
    return { success: false, error: result.error }
  }

  const logout = () => {
    setCurrentUserId(null)
    setAuthToken(null)
  }

  const updateUser = (updates: Partial<User>) => {
    if (!currentUser) return
    setUsers(current =>
      (current || []).map(u => u.id === currentUser.id ? { ...u, ...updates } : u)
    )
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateUser, authToken: authToken || null }}>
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
