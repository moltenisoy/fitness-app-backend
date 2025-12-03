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
import { Article, Plus, Trash, BookOpen, Heart, Calendar } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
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
    toast.success('Artículo publicado con éxito')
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
    <div className="min-h-screen bg-gradient-to-b from-success/5 to-background">
      <div className="container px-4 py-8 max-w-6xl">
        <motion.div 
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-success to-success/60 flex items-center justify-center shadow-lg">
                <BookOpen size={28} weight="duotone" className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-1 bg-gradient-to-r from-success via-primary to-success bg-clip-text text-transparent">
                  Artículos de Wellness
                </h1>
                <p className="text-muted-foreground text-lg">
                  Consejos, guías y novedades para una vida saludable
                </p>
              </div>
            </div>
            {isAdmin && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={() => setIsCreating(true)}
                  className="bg-success hover:bg-success/90 text-success-foreground shadow-lg"
                >
                  <Plus className="mr-2" weight="bold" />
                  Nuevo Artículo
                </Button>
              </motion.div>
            )}
          </div>

          <div className="flex items-center gap-4 mt-6">
            <Badge variant="outline" className="px-4 py-2 text-sm border-success/30 bg-success/10">
              <Heart className="mr-2" size={16} weight="fill" />
              Bienestar Integral
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-primary/10">
              <Article className="mr-2" size={16} weight="duotone" />
              {(articles || []).length} Artículos
            </Badge>
          </div>
        </motion.div>

        {(articles || []).length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-2 border-dashed border-success/30">
              <CardContent className="pt-12 pb-12">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center">
                    <BookOpen size={40} weight="duotone" className="text-success" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground mb-1">
                      Aún no hay artículos publicados
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Los artículos de wellness aparecerán aquí
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(articles || [])
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.07 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                >
                  <Card
                    className="cursor-pointer hover:shadow-2xl hover:shadow-success/20 transition-all duration-200 h-full border-2 hover:border-success/40 bg-gradient-to-br from-background to-success/5"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-xl line-clamp-2 leading-tight">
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
                            className="hover:bg-destructive/10 hover:text-destructive flex-shrink-0"
                          >
                            <Trash size={18} weight="duotone" />
                          </Button>
                        )}
                      </div>
                      <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                        {article.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <Badge variant="outline" className="text-xs bg-success/10 border-success/30 text-success">
                          <Article className="mr-1" size={12} weight="duotone" />
                          {article.author}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar size={14} weight="duotone" />
                          {new Date(article.createdAt).toLocaleDateString('es-AR')}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>
        )}

        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-2">
                <Plus className="text-success" weight="duotone" />
                Crear Nuevo Artículo
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-semibold">Título *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Título del artículo"
                  className="border-success/30 focus-visible:ring-success"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="excerpt" className="text-sm font-semibold">Extracto (opcional)</Label>
                <Input
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Breve descripción que aparecerá en la tarjeta"
                  className="border-success/30 focus-visible:ring-success"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content" className="text-sm font-semibold">Contenido *</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Contenido del artículo..."
                  rows={12}
                  className="border-success/30 focus-visible:ring-success"
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" className="bg-success hover:bg-success/90 text-success-foreground">
                  <Plus className="mr-2" weight="bold" />
                  Publicar
                </Button>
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
                  <DialogTitle className="text-3xl font-bold leading-tight">
                    {selectedArticle.title}
                  </DialogTitle>
                  <div className="flex items-center gap-3 pt-3 flex-wrap">
                    <Badge className="bg-success/20 text-success border-success/40">
                      <Article className="mr-1.5" size={16} weight="duotone" />
                      {selectedArticle.author}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar size={18} weight="duotone" className="text-success" />
                      <span>{new Date(selectedArticle.createdAt).toLocaleDateString('es-AR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                  </div>
                </DialogHeader>
                <ScrollArea className="max-h-[calc(90vh-180px)] pr-4">
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap text-foreground leading-relaxed text-base">
                      {selectedArticle.content}
                    </p>
                  </div>
                </ScrollArea>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
