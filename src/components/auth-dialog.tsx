import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'
import type { UserRole } from '@/lib/types'

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode?: 'login' | 'register'
}

export function AuthDialog({ open, onOpenChange, mode = 'login' }: AuthDialogProps) {
  const { login, register } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [currentMode, setCurrentMode] = useState<'login' | 'register'>(mode)

  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    gender: '' as 'masculino' | 'femenino' | 'otro' | '',
    role: 'user' as UserRole
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!loginData.email || !loginData.password) {
      toast.error('Por favor completa todos los campos')
      return
    }

    setIsLoading(true)
    const result = await login(loginData.email, loginData.password)
    setIsLoading(false)

    if (result.success) {
      toast.success('¡Bienvenido de vuelta!')
      onOpenChange(false)
      setLoginData({ email: '', password: '' })
    } else {
      toast.error(result.error || 'Credenciales incorrectas')
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!registerData.email || !registerData.password || !registerData.firstName || !registerData.lastName || !registerData.gender) {
      toast.error('Por favor completa todos los campos')
      return
    }

    if (registerData.password !== registerData.confirmPassword) {
      toast.error('Las contraseñas no coinciden')
      return
    }

    if (registerData.password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres')
      return
    }

    const fullName = `${registerData.firstName} ${registerData.lastName}`
    setIsLoading(true)
    const result = await register(registerData.email, registerData.password, fullName, registerData.role)
    setIsLoading(false)

    if (result.success) {
      toast.success('¡Cuenta creada exitosamente!')
      onOpenChange(false)
      setRegisterData({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        gender: '',
        role: 'user'
      })
    } else {
      toast.error(result.error || 'Error al crear la cuenta')
    }
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      onOpenChange(isOpen)
      if (isOpen) setCurrentMode(mode)
    }}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {currentMode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta Nueva'}
          </DialogTitle>
          <DialogDescription>
            {currentMode === 'login' 
              ? 'Ingresa tus credenciales para acceder a tu cuenta' 
              : 'Completa el formulario para registrarte en FitConnect'}
          </DialogDescription>
        </DialogHeader>

        {currentMode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="tu@email.com"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password">Contraseña</Label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                className="text-primary font-semibold hover:underline"
                onClick={() => setCurrentMode('register')}
              >
                Regístrate aquí
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="register-firstname">Nombre</Label>
                <Input
                  id="register-firstname"
                  type="text"
                  placeholder="Juan"
                  value={registerData.firstName}
                  onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-lastname">Apellido</Label>
                <Input
                  id="register-lastname"
                  type="text"
                  placeholder="Pérez"
                  value={registerData.lastName}
                  onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="register-email">Email</Label>
              <Input
                id="register-email"
                type="email"
                placeholder="tu@email.com"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
              />
            </div>

            <div className="space-y-3">
              <Label>Sexo</Label>
              <RadioGroup 
                value={registerData.gender} 
                onValueChange={(value) => setRegisterData({ ...registerData, gender: value as 'masculino' | 'femenino' | 'otro' })}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="masculino" id="masculino" />
                  <Label htmlFor="masculino" className="font-normal cursor-pointer">Masculino</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="femenino" id="femenino" />
                  <Label htmlFor="femenino" className="font-normal cursor-pointer">Femenino</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="otro" id="otro" />
                  <Label htmlFor="otro" className="font-normal cursor-pointer">Otro</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-role">Tipo de Cuenta</Label>
              <Select
                value={registerData.role}
                onValueChange={(value) => setRegisterData({ ...registerData, role: value as UserRole })}
              >
                <SelectTrigger id="register-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">Usuario (Buscar y Calificar)</SelectItem>
                  <SelectItem value="trainer">Entrenador Personal</SelectItem>
                  <SelectItem value="gym">Gimnasio</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="register-password">Contraseña</Label>
              <Input
                id="register-password"
                type="password"
                placeholder="••••••••"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-confirm">Confirmar Contraseña</Label>
              <Input
                id="register-confirm"
                type="password"
                placeholder="••••••••"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              />
            </div>
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{' '}
              <button
                type="button"
                className="text-primary font-semibold hover:underline"
                onClick={() => setCurrentMode('login')}
              >
                Inicia sesión aquí
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
