import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Camera, Upload, Trash, User } from '@phosphor-icons/react'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'

export function ProfilePhotoUpload() {
  const { currentUser, updateUser } = useAuth()
  const [open, setOpen] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!currentUser) return null

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Por favor selecciona un archivo de imagen')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('La imagen debe ser menor a 5MB')
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleUpload = async () => {
    if (!previewUrl) return

    setUploading(true)
    
    setTimeout(() => {
      updateUser({ profilePhoto: previewUrl })
      toast.success('Foto de perfil actualizada')
      setOpen(false)
      setPreviewUrl(null)
      setUploading(false)
    }, 500)
  }

  const handleRemove = () => {
    updateUser({ profilePhoto: undefined })
    toast.success('Foto de perfil eliminada')
    setOpen(false)
    setPreviewUrl(null)
  }

  const handleTriggerClick = () => {
    fileInputRef.current?.click()
  }

  const initials = currentUser.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="relative group">
          <Avatar className="h-10 w-10 border-2 border-primary/20 transition-all group-hover:border-primary">
            <AvatarImage src={currentUser.profilePhoto} alt={currentUser.name} />
            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="absolute inset-0 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Camera size={16} weight="fill" className="text-white" />
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Foto de Perfil
          </DialogTitle>
          <DialogDescription>
            Sube o actualiza tu foto de perfil. La imagen debe ser menor a 5MB.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center gap-6 py-4">
          <Avatar className="h-32 w-32 border-4 border-primary/20">
            <AvatarImage src={previewUrl || currentUser.profilePhoto} alt={currentUser.name} />
            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground font-semibold text-4xl">
              {initials}
            </AvatarFallback>
          </Avatar>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="flex flex-col gap-2 w-full">
            {previewUrl ? (
              <>
                <Button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                >
                  {uploading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Guardando...
                    </>
                  ) : (
                    <>
                      <Upload size={18} weight="bold" className="mr-2" />
                      Guardar Foto
                    </>
                  )}
                </Button>
                <Button
                  onClick={() => setPreviewUrl(null)}
                  variant="outline"
                  className="w-full"
                >
                  Cancelar
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={handleTriggerClick}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                >
                  <Upload size={18} weight="bold" className="mr-2" />
                  {currentUser.profilePhoto ? 'Cambiar Foto' : 'Subir Foto'}
                </Button>
                {currentUser.profilePhoto && (
                  <Button
                    onClick={handleRemove}
                    variant="outline"
                    className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash size={18} weight="bold" className="mr-2" />
                    Eliminar Foto
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
