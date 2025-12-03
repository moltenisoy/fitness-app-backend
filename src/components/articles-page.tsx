import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Article, Plus, Trash } from '@phosphor-icons/react'
import type { Article as ArticleType } from '@/lib/types'
import { toast } from 'sonner'

export function ArticlesPage() {
  const { currentUser } = useAuth()
  const [articles, setArticles] = useKV<ArticleType[]>('articles', [])
  const [selectedArticle, setSelectedArticle] = useState<ArticleType | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: ''
  })

  const isAdmin = currentUser?.email === 'admin@fitconnect.com'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.content) {
      toast.error('Por favor completa título y contenido')
      return
    }

    const newArticle: ArticleType = {
      id: `article_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: formData.title,
      content: formData.content,
      excerpt: formData.excerpt || formData.content.slice(0, 150),
      author: currentUser?.name || 'Admin',
      createdAt: Date.now(),
      published: true
    }

    setArticles(current => [newArticle, ...(current || [])])
    toast.success('Artículo publicado')
    setFormData({ title: '', content: '', excerpt: '' })
    setIsCreating(false)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('¿Eliminar este artículo?')) {
      setArticles(current => (current || []).filter(a => a.id !== id))
      toast.success('Artículo eliminado')
    }
  }

  return (
    <div className="container px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Artículos de Fitness</h1>
            <p className="text-muted-foreground">
              Consejos, guías y novedades del mundo del fitness
            </p>
          </div>
          {isAdmin && (
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="mr-2" />
              Nuevo Artículo
            </Button>
          )}
        </div>
      </div>

      {(articles || []).length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground py-8">
              Aún no hay artículos publicados
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(articles || [])
            .sort((a, b) => b.createdAt - a.createdAt)
            .map((article) => (
              <Card
                key={article.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedArticle(article)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl line-clamp-2">
                      {article.title}
                    </CardTitle>
                    {isAdmin && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(article.id)
                        }}
                      >
                        <Trash size={16} />
                      </Button>
                    )}
                  </div>
                  <CardDescription className="line-clamp-3">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Por {article.author}</span>
                    <span>{new Date(article.createdAt).toLocaleDateString('es-AR')}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      )}

      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Crear Nuevo Artículo</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Título del artículo"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="excerpt">Extracto (opcional)</Label>
              <Input
                id="excerpt"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="Breve descripción que aparecerá en la tarjeta"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Contenido *</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Contenido del artículo..."
                rows={12}
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit">Publicar</Button>
              <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                Cancelar
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedArticle} onOpenChange={(open) => !open && setSelectedArticle(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh]">
          {selectedArticle && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedArticle.title}</DialogTitle>
                <div className="flex items-center gap-3 text-sm text-muted-foreground pt-2">
                  <Badge variant="secondary">
                    <Article className="mr-1" />
                    {selectedArticle.author}
                  </Badge>
                  <span>{new Date(selectedArticle.createdAt).toLocaleDateString('es-AR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>
              </DialogHeader>
              <ScrollArea className="max-h-[calc(90vh-150px)]">
                <div className="pr-4">
                  <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {selectedArticle.content}
                  </p>
                </div>
              </ScrollArea>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
