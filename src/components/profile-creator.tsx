import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuth } from '@/lib/auth-context'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'
import { 
  Plus, X, Upload, Image as ImageIcon, Video, 
  MapPin, Phone, Envelope, Calendar, Clock, CurrencyDollar,
  Buildings, User as UserIcon, Check, ClockCounterClockwise, Warning
} from '@phosphor-icons/react'
import type { Profile, Specialty, DayOfWeek, TimeSlot } from '@/lib/types'

const SPECIALTIES: Specialty[] = [
  'Entrenamiento Personal',
  'Crossfit',
  'Yoga',
  'Pilates',
  'Funcional',
  'Musculación',
  'Cardio',
  'HIIT',
  'Spinning',
  'Box',
  'Artes Marciales',
  'Natación',
  'Running',
  'Nutrición Deportiva',
  'Rehabilitación',
  'Entrenamiento Grupal'
]

const DAYS: DayOfWeek[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

const PROVINCES = [
  'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba',
  'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja',
  'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan',
  'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero',
  'Tierra del Fuego', 'Tucumán'
]

const ADMIN_EMAIL = 'admin@fitconnect.com.ar'
const ADMIN_PHONE = '+54 9 11 1234-5678'

interface ProfileCreatorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingProfile?: Profile
}

export function ProfileCreator({ open, onOpenChange, existingProfile }: ProfileCreatorProps) {
  const { currentUser } = useAuth()
  const [profiles, setProfiles] = useKV<Profile[]>('profiles', [])
  const [saving, setSaving] = useState(false)
  const [currentTab, setCurrentTab] = useState('basic')
  
  const imageInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState<Partial<Profile>>(existingProfile || {
    type: currentUser?.role === 'gym' ? 'gym' : 'trainer',
    name: '',
    bio: '',
    services: [],
    specialties: [],
    schedule: {},
    priceRange: { min: 0, max: 0 },
    location: { city: '', province: '', address: '' },
    contactEmail: currentUser?.email || '',
    contactPhone: '',
    images: [],
    videos: [],
    coverMedia: undefined,
    verified: false,
    status: 'pending'
  })

  const maxImages = formData.type === 'gym' ? 15 : 10
  const maxVideos = formData.type === 'gym' ? 5 : 3

  const [newService, setNewService] = useState('')
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Lunes')
  const [timeSlot, setTimeSlot] = useState<TimeSlot>({ start: '', end: '' })

  if (!currentUser || (currentUser.role !== 'trainer' && currentUser.role !== 'gym')) {
    return null
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const currentImages = formData.images || []
    if (currentImages.length >= maxImages) {
      toast.error(`Máximo ${maxImages} imágenes permitidas para ${formData.type === 'gym' ? 'gimnasios' : 'entrenadores'}`)
      return
    }

    const filesToProcess = Array.from(files).slice(0, maxImages - currentImages.length)
    
    filesToProcess.forEach(file => {
      if (!file.type.startsWith('image/')) {
        toast.error('Solo se permiten archivos de imagen')
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error('Las imágenes deben ser menores a 5MB')
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => {
          const currentCount = (prev.images || []).length
          if (currentCount < maxImages) {
            return {
              ...prev,
              images: [...(prev.images || []), reader.result as string]
            }
          }
          return prev
        })
      }
      reader.readAsDataURL(file)
    })
  }

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const currentVideos = formData.videos || []
    if (currentVideos.length >= maxVideos) {
      toast.error(`Máximo ${maxVideos} videos permitidos para ${formData.type === 'gym' ? 'gimnasios' : 'entrenadores'}`)
      return
    }

    const filesToProcess = Array.from(files).slice(0, maxVideos - currentVideos.length)

    filesToProcess.forEach(file => {
      if (!file.type.startsWith('video/')) {
        toast.error('Solo se permiten archivos de video')
        return
      }

      if (file.size > 50 * 1024 * 1024) {
        toast.error('Los videos deben ser menores a 50MB')
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => {
          const currentCount = (prev.videos || []).length
          if (currentCount < maxVideos) {
            return {
              ...prev,
              videos: [...(prev.videos || []), reader.result as string]
            }
          }
          return prev
        })
        toast.success('Video agregado exitosamente')
      }
      reader.readAsDataURL(file)
    })
  }

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index) || []
    }))
  }

  const handleRemoveVideo = (index: number) => {
    setFormData(prev => ({
      ...prev,
      videos: prev.videos?.filter((_, i) => i !== index) || []
    }))
  }

  const handleAddService = () => {
    if (!newService.trim()) return
    setFormData(prev => ({
      ...prev,
      services: [...(prev.services || []), newService.trim()]
    }))
    setNewService('')
  }

  const handleRemoveService = (index: number) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services?.filter((_, i) => i !== index) || []
    }))
  }

  const handleToggleSpecialty = (specialty: Specialty) => {
    setFormData(prev => {
      const specialties = prev.specialties || []
      if (specialties.includes(specialty)) {
        return { ...prev, specialties: specialties.filter(s => s !== specialty) }
      }
      return { ...prev, specialties: [...specialties, specialty] }
    })
  }

  const handleAddTimeSlot = () => {
    if (!timeSlot.start || !timeSlot.end) {
      toast.error('Completa ambos campos de horario')
      return
    }

    setFormData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [selectedDay]: [...(prev.schedule?.[selectedDay] || []), timeSlot]
      }
    }))
    setTimeSlot({ start: '', end: '' })
    toast.success('Horario agregado')
  }

  const handleRemoveTimeSlot = (day: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [day]: prev.schedule?.[day]?.filter((_, i) => i !== index) || []
      }
    }))
  }

  const handleSave = async () => {
    if (!formData.name || !formData.bio || !formData.location?.city || !formData.location?.province) {
      toast.error('Completa todos los campos obligatorios')
      setCurrentTab('basic')
      return
    }

    if (!formData.contactPhone) {
      toast.error('El teléfono de contacto es obligatorio')
      setCurrentTab('basic')
      return
    }

    if ((formData.services || []).length === 0) {
      toast.error('Agrega al menos un servicio')
      setCurrentTab('services')
      return
    }

    if ((formData.specialties || []).length === 0) {
      toast.error('Selecciona al menos una especialidad')
      setCurrentTab('services')
      return
    }

    if (!formData.priceRange?.min || !formData.priceRange?.max) {
      toast.error('Define el rango de precios')
      setCurrentTab('services')
      return
    }

    if ((formData.images || []).length === 0) {
      toast.error('Agrega al menos una imagen')
      setCurrentTab('media')
      return
    }

    setSaving(true)

    setTimeout(() => {
      const now = Date.now()
      const profile: Profile = {
        id: existingProfile?.id || `profile_${now}_${Math.random().toString(36).substr(2, 9)}`,
        userId: currentUser.id,
        userName: currentUser.name,
        type: formData.type!,
        name: formData.name!,
        bio: formData.bio!,
        services: formData.services!,
        specialties: formData.specialties!,
        schedule: formData.schedule!,
        priceRange: formData.priceRange!,
        location: formData.location!,
        contactEmail: formData.contactEmail!,
        contactPhone: formData.contactPhone!,
        images: formData.images || [],
        videos: formData.videos || [],
        coverMedia: formData.coverMedia,
        verified: false,
        status: existingProfile?.status || 'pending',
        createdAt: existingProfile?.createdAt || now,
        updatedAt: now
      }

      if (existingProfile) {
        setProfiles(current => 
          (current || []).map(p => p.id === profile.id ? profile : p)
        )
        toast.success('Perfil actualizado. Esperando aprobación del administrador.')
      } else {
        setProfiles(current => [...(current || []), profile])
        toast.success(
          `¡Perfil creado exitosamente! Tu perfil está en revisión. Recibirás un email de ${ADMIN_EMAIL} o una llamada al ${formData.contactPhone} una vez aprobado.`,
          { duration: 8000 }
        )
      }

      setSaving(false)
      onOpenChange(false)
    }, 800)
  }

  return (
    <>
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleImageUpload}
        className="hidden"
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        multiple
        onChange={handleVideoUpload}
        className="hidden"
      />

      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {existingProfile ? 'Editar Perfil Profesional' : 'Crear Perfil Profesional'}
            </DialogTitle>
            <DialogDescription>
              {formData.type === 'gym' 
                ? `Configura el perfil de tu gimnasio. Puedes agregar hasta ${maxImages} fotos y ${maxVideos} videos.`
                : `Configura tu perfil como entrenador. Puedes agregar hasta ${maxImages} fotos y ${maxVideos} videos.`}
            </DialogDescription>
          </DialogHeader>

          {!existingProfile && (
            <Alert className="border-accent/50 bg-accent/10">
              <ClockCounterClockwise size={18} className="text-accent" />
              <AlertDescription className="text-sm ml-2">
                Tu perfil será revisado por un administrador antes de ser publicado. 
                Contacto del admin: <strong>{ADMIN_EMAIL}</strong> / <strong>{ADMIN_PHONE}</strong>
              </AlertDescription>
            </Alert>
          )}

          <Tabs value={currentTab} onValueChange={setCurrentTab} className="mt-4">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="basic">Básico</TabsTrigger>
              <TabsTrigger value="services">Servicios</TabsTrigger>
              <TabsTrigger value="schedule">Horarios</TabsTrigger>
              <TabsTrigger value="media">Multimedia</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="profile-name" className="flex items-center gap-2">
                  {formData.type === 'gym' ? <Buildings size={18} /> : <UserIcon size={18} />}
                  Nombre {formData.type === 'gym' ? 'del Gimnasio' : 'Profesional'}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="profile-name"
                  placeholder={formData.type === 'gym' ? 'Ej: PowerGym Centro' : 'Ej: Juan Pérez - Entrenador Personal'}
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-bio">
                  Descripción
                  <span className="text-destructive ml-1">*</span>
                </Label>
                <Textarea
                  id="profile-bio"
                  placeholder="Describe tu experiencia, metodología y qué te hace único..."
                  rows={5}
                  value={formData.bio || ''}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="profile-province" className="flex items-center gap-2">
                    <MapPin size={18} />
                    Provincia
                    <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.location?.province || ''}
                    onValueChange={(value) => setFormData({
                      ...formData,
                      location: { 
                        city: formData.location?.city || '',
                        address: formData.location?.address || '',
                        province: value 
                      }
                    })}
                  >
                    <SelectTrigger id="profile-province">
                      <SelectValue placeholder="Selecciona provincia" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROVINCES.map(province => (
                        <SelectItem key={province} value={province}>{province}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profile-city">
                    Ciudad
                    <span className="text-destructive ml-1">*</span>
                  </Label>
                  <Input
                    id="profile-city"
                    placeholder="Ej: Mar del Plata"
                    value={formData.location?.city || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      location: { 
                        province: formData.location?.province || '',
                        address: formData.location?.address || '',
                        city: e.target.value 
                      }
                    })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-address">Dirección</Label>
                <Input
                  id="profile-address"
                  placeholder="Ej: Av. Independencia 1234"
                  value={formData.location?.address || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    location: { 
                      province: formData.location?.province || '',
                      city: formData.location?.city || '',
                      address: e.target.value 
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="profile-email" className="flex items-center gap-2">
                    <Envelope size={18} />
                    Email de Contacto
                  </Label>
                  <Input
                    id="profile-email"
                    type="email"
                    value={formData.contactEmail || ''}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profile-phone" className="flex items-center gap-2">
                    <Phone size={18} />
                    Teléfono
                    <span className="text-destructive ml-1">*</span>
                  </Label>
                  <Input
                    id="profile-phone"
                    type="tel"
                    placeholder="Ej: +54 9 11 1234-5678"
                    value={formData.contactPhone || ''}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="services" className="space-y-4 mt-4">
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  Servicios Ofrecidos
                  <span className="text-destructive">*</span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ej: Clases grupales de spinning"
                    value={newService}
                    onChange={(e) => setNewService(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddService())}
                  />
                  <Button onClick={handleAddService} size="icon" variant="outline">
                    <Plus size={18} weight="bold" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(formData.services || []).map((service, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1.5 text-sm">
                      {service}
                      <button
                        onClick={() => handleRemoveService(index)}
                        className="ml-2 hover:text-destructive"
                      >
                        <X size={14} weight="bold" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  Especialidades
                  <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {SPECIALTIES.map(specialty => (
                    <div key={specialty} className="flex items-center space-x-2">
                      <Checkbox
                        id={`specialty-${specialty}`}
                        checked={(formData.specialties || []).includes(specialty)}
                        onCheckedChange={() => handleToggleSpecialty(specialty)}
                      />
                      <label
                        htmlFor={`specialty-${specialty}`}
                        className="text-sm cursor-pointer leading-tight"
                      >
                        {specialty}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <CurrencyDollar size={18} />
                  Rango de Precios (ARS)
                  <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price-min" className="text-xs text-muted-foreground">Desde</Label>
                    <Input
                      id="price-min"
                      type="number"
                      placeholder="1000"
                      value={formData.priceRange?.min || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        priceRange: { 
                          max: formData.priceRange?.max || 0, 
                          min: Number(e.target.value) 
                        }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="price-max" className="text-xs text-muted-foreground">Hasta</Label>
                    <Input
                      id="price-max"
                      type="number"
                      placeholder="5000"
                      value={formData.priceRange?.max || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        priceRange: { 
                          min: formData.priceRange?.min || 0, 
                          max: Number(e.target.value) 
                        }
                      })}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-4 mt-4">
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Calendar size={18} />
                  Horarios de Atención
                </Label>
                <p className="text-sm text-muted-foreground">
                  Agrega los horarios en los que estás disponible para entrenar
                </p>

                <Card className="p-4 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Select value={selectedDay} onValueChange={(value) => setSelectedDay(value as DayOfWeek)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DAYS.map(day => (
                          <SelectItem key={day} value={day}>{day}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="flex items-center gap-2">
                      <Input
                        type="time"
                        value={timeSlot.start}
                        onChange={(e) => setTimeSlot({ ...timeSlot, start: e.target.value })}
                      />
                      <span className="text-muted-foreground">-</span>
                      <Input
                        type="time"
                        value={timeSlot.end}
                        onChange={(e) => setTimeSlot({ ...timeSlot, end: e.target.value })}
                      />
                    </div>

                    <Button onClick={handleAddTimeSlot} className="w-full">
                      <Plus size={18} weight="bold" className="mr-2" />
                      Agregar
                    </Button>
                  </div>
                </Card>

                <div className="space-y-2">
                  {DAYS.map(day => {
                    const slots = formData.schedule?.[day] || []
                    if (slots.length === 0) return null

                    return (
                      <Card key={day} className="p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm">{day}</span>
                          <div className="flex flex-wrap gap-2">
                            {slots.map((slot, index) => (
                              <Badge key={index} variant="outline" className="gap-2">
                                <Clock size={14} />
                                {slot.start} - {slot.end}
                                <button
                                  onClick={() => handleRemoveTimeSlot(day, index)}
                                  className="hover:text-destructive"
                                >
                                  <X size={14} weight="bold" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="media" className="space-y-4 mt-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <ImageIcon size={18} />
                    Galería de Fotos
                    <span className="text-destructive ml-1">*</span>
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {(formData.images || []).length} / {maxImages}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Sube fotos de tus instalaciones, equipamiento o sesiones de entrenamiento (máx. 5MB cada una)
                </p>
                <Button
                  variant="outline"
                  onClick={() => imageInputRef.current?.click()}
                  className="w-full"
                  disabled={(formData.images || []).length >= maxImages}
                >
                  <Upload size={18} weight="bold" className="mr-2" />
                  Subir Imágenes
                </Button>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(formData.images || []).map((image, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border-2 border-border">
                      <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-2 right-2 p-1.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={16} weight="bold" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Video size={18} />
                    Videos
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {(formData.videos || []).length} / {maxVideos}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Agrega videos mostrando tus servicios (máx. 50MB cada uno)
                </p>
                <Button
                  variant="outline"
                  onClick={() => videoInputRef.current?.click()}
                  className="w-full"
                  disabled={(formData.videos || []).length >= maxVideos}
                >
                  <Upload size={18} weight="bold" className="mr-2" />
                  Subir Videos
                </Button>

                <div className="space-y-2">
                  {(formData.videos || []).map((video, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Video size={24} weight="fill" className="text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">Video {index + 1}</p>
                            <p className="text-xs text-muted-foreground">Listo para publicar</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveVideo(index)}
                        >
                          <X size={18} weight="bold" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={saving}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
            >
              {saving ? (
                <>
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Guardando...
                </>
              ) : (
                <>
                  <Check size={18} weight="bold" className="mr-2" />
                  {existingProfile ? 'Actualizar Perfil' : 'Crear Perfil'}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
