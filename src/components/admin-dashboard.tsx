import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { 
  Warning, 
  CheckCircle, 
  Trash, 
  Article as ArticleIcon, 
  ChatCircle,
  ShieldCheck 
} from '@phosphor-icons/react'
import type { Review, Article } from '@/lib/types'

export function AdminDashboard() {
  const { currentUser } = useAuth()
  const [reviews, setReviews] = useKV<Review[]>('reviews', [])
  const [articles, setArticles] = useKV<Article[]>('articles', [])
  const [activeTab, setActiveTab] = useState('reviews')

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

      <div className="grid gap-6 md:grid-cols-3 mb-8">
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
    </div>
  )
}
