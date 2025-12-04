import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { 
  Warning, 
  CheckCircle, 
  Trash, 
  Article as ArticleIcon, 
  ChatCircle,
  ShieldCheck,
  ClockCounterClockwise,
  XCircle,
  User,
  Buildings,
  Phone,
  Envelope
} from '@phosphor-icons/react'
import type { Review, Article, Profile } from '@/lib/types'

export function AdminDashboard() {
  const { currentUser } = useAuth()
  const [reviews, setReviews] = useKV<Review[]>('reviews', [])
  const [articles, setArticles] = useKV<Article[]>('articles', [])
  const [profiles, setProfiles] = useKV<Profile[]>('profiles', [])
  const [activeTab, setActiveTab] = useState('profiles')
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')

  if (currentUser?.role !== 'admin') {
    return (
      <div className="container px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <ShieldCheck size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Acceso Restringido</h2>
            <p className="text-muted-foreground">
              Solo los administradores pueden acceder a este panel.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const flaggedReviews = (reviews || []).filter(r => r.flagged)
  const pendingArticles = (articles || []).filter(a => !a.published)
  const pendingProfiles = (profiles || []).filter(p => p.status === 'pending')

  const approveProfile = (profileId: string) => {
    setProfiles((current) =>
      (current || []).map(p => p.id === profileId ? { ...p, status: 'approved', verified: true } : p)
    )
    toast.success('Perfil aprobado y publicado. El usuario ha sido notificado.')
  }

  const rejectProfile = (profileId: string, reason: string) => {
    setProfiles((current) =>
      (current || []).map(p => p.id === profileId ? { ...p, status: 'rejected', adminNotes: reason } : p)
    )
    toast.success('Perfil rechazado. El usuario ha sido notificado.')
    setSelectedProfile(null)
    setRejectionReason('')
  }

  const approveReview = (reviewId: string) => {
    setReviews((current) =>
      (current || []).map(r => r.id === reviewId ? { ...r, flagged: false, moderated: true } : r)
    )
    toast.success('Reseña aprobada')
  }

  const deleteReview = (reviewId: string) => {
    setReviews((current) => (current || []).filter(r => r.id !== reviewId))
    toast.success('Reseña eliminada')
  }

  const publishArticle = (articleId: string) => {
    setArticles((current) =>
      (current || []).map(a => a.id === articleId ? { ...a, published: true } : a)
    )
    toast.success('Artículo publicado')
  }

  const deleteArticle = (articleId: string) => {
    setArticles((current) => (current || []).filter(a => a.id !== articleId))
    toast.success('Artículo eliminado')
  }

  return (
    <div className="container px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Panel de Administración</h1>
        <p className="text-muted-foreground text-lg">
          Gestiona contenido y modera reseñas
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Perfiles Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{pendingProfiles.length}</span>
              {pendingProfiles.length > 0 && (
                <Badge variant="default" className="bg-primary">Nueva</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Reseñas Reportadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{flaggedReviews.length}</span>
              {flaggedReviews.length > 0 && (
                <Badge variant="destructive">Requiere atención</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Artículos Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{pendingArticles.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Reseñas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{(reviews || []).length}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="profiles" className="gap-2">
            <ClockCounterClockwise size={16} />
            Perfiles Pendientes
            {pendingProfiles.length > 0 && (
              <Badge variant="default" className="ml-1 bg-primary">
                {pendingProfiles.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="reviews" className="gap-2">
            <ChatCircle size={16} />
            Reseñas Reportadas
            {flaggedReviews.length > 0 && (
              <Badge variant="destructive" className="ml-1">
                {flaggedReviews.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="articles" className="gap-2">
            <ArticleIcon size={16} />
            Artículos
            {pendingArticles.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {pendingArticles.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profiles" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Perfiles en Espera de Aprobación</CardTitle>
              <CardDescription>
                Revisa y aprueba perfiles de entrenadores y gimnasios antes de que sean visibles al público
              </CardDescription>
            </CardHeader>
            <CardContent>
              {pendingProfiles.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle size={48} className="mx-auto mb-4 text-success" />
                  <p className="text-muted-foreground">
                    No hay perfiles pendientes de revisión
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4">
                    {pendingProfiles.map((profile) => (
                      <Card key={profile.id} className="border-2 border-primary/20">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl ${profile.type === 'gym' ? 'bg-primary/10' : 'bg-secondary/10'}`}>
                                {profile.type === 'gym' ? (
                                  <Buildings size={32} weight="duotone" className="text-primary" />
                                ) : (
                                  <User size={32} weight="duotone" className="text-secondary" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="text-lg font-bold">{profile.name}</h3>
                                  <Badge variant="outline" className={profile.type === 'gym' ? 'border-primary/40 bg-primary/10' : 'border-secondary/40 bg-secondary/10'}>
                                    {profile.type === 'gym' ? 'Gimnasio' : 'Entrenador'}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">
                                  Por: {profile.userName}
                                </p>
                                <p className="text-sm">
                                  {profile.bio.length > 150 ? `${profile.bio.substring(0, 150)}...` : profile.bio}
                                </p>
                              </div>
                            </div>
                          </div>

                          <Separator className="my-4" />

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1">Ubicación</p>
                              <p className="text-sm">{profile.location.city}, {profile.location.province}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1">Precio (ARS)</p>
                              <p className="text-sm">${profile.priceRange.min.toLocaleString()} - ${profile.priceRange.max.toLocaleString()}</p>
                            </div>
                          </div>

                          <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2">Servicios</p>
                            <div className="flex flex-wrap gap-1">
                              {profile.services.slice(0, 5).map((service, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">{service}</Badge>
                              ))}
                              {profile.services.length > 5 && (
                                <Badge variant="secondary" className="text-xs">+{profile.services.length - 5}</Badge>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Envelope size={16} />
                              {profile.contactEmail}
                            </div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                              <Phone size={16} />
                              {profile.contactPhone}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1">Fotos</p>
                              <p className="text-sm">{profile.images.length} / {profile.type === 'gym' ? '15' : '10'}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1">Videos</p>
                              <p className="text-sm">{profile.videos?.length || 0} / {profile.type === 'gym' ? '5' : '3'}</p>
                            </div>
                          </div>

                          <Separator className="my-4" />

                          <div className="flex gap-2">
                            <Button
                              onClick={() => approveProfile(profile.id)}
                              className="flex-1 bg-success hover:bg-success/90"
                            >
                              <CheckCircle size={18} weight="bold" className="mr-2" />
                              Aprobar
                            </Button>
                            <Button
                              onClick={() => setSelectedProfile(profile)}
                              variant="destructive"
                              className="flex-1"
                            >
                              <XCircle size={18} weight="bold" className="mr-2" />
                              Rechazar
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Reseñas Reportadas</CardTitle>
              <CardDescription>
                Contenido marcado por el sistema de moderación automática
              </CardDescription>
            </CardHeader>
            <CardContent>
              {flaggedReviews.length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle size={48} className="mx-auto mb-4 text-green-500" />
                  <p className="text-muted-foreground">
                    No hay reseñas reportadas en este momento
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-4">
                    {flaggedReviews.map((review) => (
                      <Card key={review.id} className="border-destructive/50">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3 mb-4">
                            <Warning size={24} className="text-destructive flex-shrink-0 mt-1" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <p className="font-semibold">{review.userName}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {new Date(review.createdAt).toLocaleDateString('es-AR')}
                                  </p>
                                </div>
                                <Badge variant="destructive">Reportado</Badge>
                              </div>
                              <p className="text-sm mb-3">{review.comment}</p>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => approveReview(review.id)}
                                >
                                  <CheckCircle className="mr-2" size={16} />
                                  Aprobar
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => deleteReview(review.id)}
                                >
                                  <Trash className="mr-2" size={16} />
                                  Eliminar
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="articles" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Artículos</CardTitle>
              <CardDescription>
                Todos los artículos del sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              {(articles || []).length === 0 ? (
                <div className="text-center py-8">
                  <ArticleIcon size={48} className="mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    No hay artículos en el sistema
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-4">
                    {(articles || []).map((article) => (
                      <Card key={article.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-1">{article.title}</h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                Por {article.author} • {new Date(article.createdAt).toLocaleDateString('es-AR')}
                              </p>
                              <p className="text-sm mb-3">{article.excerpt}</p>
                            </div>
                            <Badge variant={article.published ? 'default' : 'secondary'}>
                              {article.published ? 'Publicado' : 'Borrador'}
                            </Badge>
                          </div>
                          <Separator className="my-3" />
                          <div className="flex gap-2">
                            {!article.published && (
                              <Button
                                size="sm"
                                onClick={() => publishArticle(article.id)}
                              >
                                <CheckCircle className="mr-2" size={16} />
                                Publicar
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteArticle(article.id)}
                            >
                              <Trash className="mr-2" size={16} />
                              Eliminar
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!selectedProfile} onOpenChange={(open) => !open && setSelectedProfile(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rechazar Perfil</DialogTitle>
            <DialogDescription>
              Explica brevemente el motivo del rechazo. El usuario recibirá esta información por email a <strong>{selectedProfile?.contactEmail}</strong> y por teléfono a <strong>{selectedProfile?.contactPhone}</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <Label htmlFor="rejection-reason">Motivo del rechazo</Label>
              <Textarea
                id="rejection-reason"
                placeholder="Ej: Las imágenes no cumplen con los estándares de calidad requeridos..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={4}
                className="mt-2"
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedProfile(null)
                  setRejectionReason('')
                }}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button
                variant="destructive"
                onClick={() => selectedProfile && rejectProfile(selectedProfile.id, rejectionReason)}
                disabled={!rejectionReason.trim()}
                className="flex-1"
              >
                <XCircle size={18} weight="bold" className="mr-2" />
                Rechazar Perfil
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
