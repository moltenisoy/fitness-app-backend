import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useAPI } from '@/hooks/use-api'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Plus, Trash, PencilSimple, Star } from '@phosphor-icons/react'
import { toast } from 'sonner'

export function DashboardPage() {
  const { currentUser } = useAuth()
  const { profiles, reviews, createProfile, updateProfile, deleteProfile } = useAPI()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const userProfile = profiles.find(p => p.userId === currentUser?.id)
  const profileReviews = reviews.filter(r => r.profileId === userProfile?.id && r.moderated && !r.flagged)

  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    services: '',
    minPrice: 0,
    maxPrice: 0,
    city: '',
    province: '',
    address: '',
    contactEmail: '',
    contactPhone: ''
  })

  useEffect(() => {
    if (userProfile) {
      setFormData({
        name: userProfile.name,
        bio: userProfile.bio,
        services: userProfile.services.join(', '),
        minPrice: userProfile.priceRange.min,
        maxPrice: userProfile.priceRange.max,
        city: userProfile.location.city,
        province: userProfile.location.province,
        address: userProfile.location.address,
        contactEmail: userProfile.contactEmail,
        contactPhone: userProfile.contactPhone
      })
    }
  }, [userProfile])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!currentUser || (currentUser.role !== 'trainer' && currentUser.role !== 'gym')) {
      toast.error('No tienes permisos para crear un perfil')
      return
    }

    if (!formData.name || !formData.bio || !formData.services) {
      toast.error('Por favor completa todos los campos obligatorios')
      return
    }

    const servicesArray = formData.services.split(',').map(s => s.trim()).filter(s => s)

    setIsLoading(true)

    if (userProfile) {
      const result = await updateProfile(userProfile.id, {
        name: formData.name,
        bio: formData.bio,
        services: servicesArray,
        priceRange: {
          min: formData.minPrice,
          max: formData.maxPrice
        },
        location: {
          city: formData.city,
          province: formData.province,
          address: formData.address
        },
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone
      })

      if (result.success) {
        toast.success(result.message || 'Perfil actualizado exitosamente')
        setIsEditing(false)
      } else {
        toast.error(result.error || 'Error al actualizar perfil')
      }
    } else {
      const result = await createProfile({
        type: currentUser.role as 'trainer' | 'gym',
        name: formData.name,
        bio: formData.bio,
        services: servicesArray,
        specialties: [],
        schedule: {},
        priceRange: {
          min: formData.minPrice,
          max: formData.maxPrice
        },
        location: {
          city: formData.city,
          province: formData.province,
          address: formData.address
        },
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        images: [],
        videos: [],
        verified: false,
        status: 'pending'
      })

      if (result.success) {
        toast.success(result.message || 'Perfil creado exitosamente')
        setIsEditing(false)
      } else {
        toast.error(result.error || 'Error al crear perfil')
      }
    }

    setIsLoading(false)
  }

  const handleDelete = async () => {
    if (!userProfile) return

    if (window.confirm('¿Estás seguro de que deseas eliminar tu perfil? Esta acción no se puede deshacer.')) {
      setIsLoading(true)
      const result = await deleteProfile(userProfile.id)
      setIsLoading(false)

      if (result.success) {
        toast.success(result.message || 'Perfil eliminado')
      } else {
        toast.error(result.error || 'Error al eliminar perfil')
      }
    }
  }

  if (!currentUser || (currentUser.role !== 'trainer' && currentUser.role !== 'gym')) {
    return (
      <div className="container px-4 py-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              No tienes permisos para acceder al panel de control
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Mi Perfil</h1>
        <p className="text-muted-foreground">
          Gestiona tu presencia en FitConnect
        </p>
      </div>

      {!userProfile && !isEditing ? (
        <Card>
          <CardHeader>
            <CardTitle>Crear tu Perfil</CardTitle>
            <CardDescription>
              Aún no tienes un perfil. Crea uno para que los usuarios puedan encontrarte.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setIsEditing(true)}>
              <Plus className="mr-2" />
              Crear Perfil
            </Button>
          </CardContent>
        </Card>
      ) : isEditing ? (
        <Card>
          <CardHeader>
            <CardTitle>{userProfile ? 'Editar Perfil' : 'Crear Perfil'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nombre de tu negocio o tu nombre profesional"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Descripción *</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Describe tus servicios, experiencia y especialidades..."
                  rows={5}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="services">Servicios (separados por coma) *</Label>
                <Input
                  id="services"
                  value={formData.services}
                  onChange={(e) => setFormData({ ...formData, services: e.target.value })}
                  placeholder="Ej: Entrenamiento personalizado, Nutrición, CrossFit"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minPrice">Precio Mínimo (ARS/mes)</Label>
                  <Input
                    id="minPrice"
                    type="number"
                    value={formData.minPrice}
                    onChange={(e) => setFormData({ ...formData, minPrice: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxPrice">Precio Máximo (ARS/mes)</Label>
                  <Input
                    id="maxPrice"
                    type="number"
                    value={formData.maxPrice}
                    onChange={(e) => setFormData({ ...formData, maxPrice: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Ciudad *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Buenos Aires"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="province">Provincia *</Label>
                  <Input
                    id="province"
                    value={formData.province}
                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                    placeholder="Buenos Aires"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Calle, número"
                />
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email de Contacto *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    placeholder="contacto@ejemplo.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono de Contacto</Label>
                  <Input
                    id="phone"
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    placeholder="+54 11 1234-5678"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Guardando...' : userProfile ? 'Guardar Cambios' : 'Crear Perfil'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsEditing(false)} disabled={isLoading}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : userProfile ? (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{userProfile.name}</CardTitle>
                  <CardDescription className="mt-1">
                    {userProfile.type === 'trainer' ? 'Entrenador Personal' : 'Gimnasio'}
                    {userProfile.verified && (
                      <Badge variant="secondary" className="ml-2">Verificado</Badge>
                    )}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} disabled={isLoading}>
                    <PencilSimple className="mr-2" />
                    Editar
                  </Button>
                  <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isLoading}>
                    <Trash className="mr-2" />
                    Eliminar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-1">Descripción</h3>
                <p className="text-muted-foreground">{userProfile.bio}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Servicios</h3>
                <div className="flex flex-wrap gap-2">
                  {userProfile.services.map((service) => (
                    <Badge key={service} variant="secondary">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 pt-2">
                <div>
                  <h3 className="font-semibold mb-1">Ubicación</h3>
                  <p className="text-sm text-muted-foreground">
                    {userProfile.location.address && `${userProfile.location.address}`}
                    {userProfile.location.address && <br />}
                    {userProfile.location.city}, {userProfile.location.province}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Precio</h3>
                  <p className="text-sm text-muted-foreground">
                    ${userProfile.priceRange.min.toLocaleString()} - ${userProfile.priceRange.max.toLocaleString()} ARS/mes
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-1">Contacto</h3>
                  <p className="text-sm text-muted-foreground">
                    {userProfile.contactEmail}
                    {userProfile.contactPhone && (
                      <>
                        <br />
                        {userProfile.contactPhone}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Reseñas ({profileReviews.length})</CardTitle>
              <CardDescription>
                Solo se muestran reseñas moderadas y aprobadas
              </CardDescription>
            </CardHeader>
            <CardContent>
              {profileReviews.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  Aún no tienes reseñas aprobadas
                </p>
              ) : (
                <div className="space-y-4">
                  {profileReviews
                    .sort((a, b) => b.createdAt - a.createdAt)
                    .map((review) => (
                      <div key={review.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-medium">{review.userName}</div>
                            <div className="flex items-center gap-1 mt-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={14}
                                  weight={star <= review.rating ? 'fill' : 'regular'}
                                  className={star <= review.rating ? 'text-accent' : 'text-muted-foreground'}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString('es-AR')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  )
}
