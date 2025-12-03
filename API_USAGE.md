# Guía de Uso de la API - FitConnect Argentina

## Introducción

FitConnect implementa un sistema completo de backend simulado con todas las capacidades de un servidor Node.js/Express/MongoDB tradicional, pero optimizado para el entorno Spark con persistencia KV.

## Instalación y Configuración

### Importar el Hook de API

```typescript
import { useAPI } from '@/hooks/use-api'
```

### Usar en un Componente

```typescript
function MyComponent() {
  const {
    profiles,
    reviews,
    articles,
    createProfile,
    updateProfile,
    deleteProfile,
    searchProfiles,
    createReview,
    updateReview,
    deleteReview,
    getProfileReviews,
    createArticle,
    getPublishedArticles,
    getAvailableCities,
    getProfileStats
  } = useAPI()
  
  // Tu lógica aquí
}
```

## Autenticación

### Login

```typescript
import { useAuth } from '@/lib/auth-context'

function LoginComponent() {
  const { login } = useAuth()
  
  const handleLogin = async () => {
    const result = await login('usuario@example.com', 'password123')
    
    if (result.success) {
      console.log('Login exitoso')
    } else {
      console.error(result.error) // "Credenciales inválidas" o "Demasiados intentos..."
    }
  }
}
```

### Registro

```typescript
const { register } = useAuth()

const handleRegister = async () => {
  const result = await register(
    'nuevo@example.com',
    'password123',
    'Juan Pérez',
    'trainer' // 'user' | 'trainer' | 'gym' | 'admin'
  )
  
  if (result.success) {
    console.log('Registro exitoso, sesión iniciada automáticamente')
  } else {
    console.error(result.error) // "El email ya está registrado" o "Email inválido", etc.
  }
}
```

### Logout

```typescript
const { logout } = useAuth()

logout() // Simple, sin confirmación
```

### Obtener Usuario Actual

```typescript
const { currentUser, authToken } = useAuth()

if (currentUser) {
  console.log(`Usuario: ${currentUser.name}, Rol: ${currentUser.role}`)
  console.log(`Token: ${authToken}`) // JWT-like token
}
```

## Gestión de Perfiles

### Crear Perfil

```typescript
const { createProfile } = useAPI()

const handleCreateProfile = async () => {
  const result = await createProfile({
    type: 'trainer', // o 'gym'
    name: 'María Fitness',
    bio: 'Entrenadora personal certificada con 10 años de experiencia...',
    services: ['Entrenamiento Personalizado', 'Nutrición', 'Online'],
    priceRange: {
      min: 8000,
      max: 15000
    },
    location: {
      city: 'Buenos Aires',
      province: 'Buenos Aires',
      address: 'Av. Santa Fe 2450'
    },
    contactEmail: 'maria@fitness.com',
    contactPhone: '+54 11 4567-8901',
    images: [],
    verified: false // Solo admin puede verificar
  })
  
  if (result.success) {
    console.log('Perfil creado:', result.data)
    console.log(result.message) // "Perfil creado exitosamente"
  } else {
    console.error(result.error) 
    // Posibles errores:
    // - "No autenticado"
    // - "No tienes permisos para crear perfiles"
    // - "Ya tienes un perfil creado"
    // - "Datos de perfil inválidos"
  }
}
```

### Actualizar Perfil

```typescript
const { updateProfile } = useAPI()

const handleUpdateProfile = async (profileId: string) => {
  const result = await updateProfile(profileId, {
    bio: 'Nueva descripción actualizada...',
    services: ['Nuevo Servicio', 'Otro Servicio'],
    priceRange: { min: 9000, max: 16000 }
    // Solo campos que quieres actualizar
  })
  
  if (result.success) {
    console.log('Perfil actualizado:', result.data)
  } else {
    console.error(result.error)
    // Posibles errores:
    // - "No autenticado"
    // - "Perfil no encontrado"
    // - "No tienes permisos para editar este perfil"
  }
}
```

### Eliminar Perfil

```typescript
const { deleteProfile } = useAPI()

const handleDeleteProfile = async (profileId: string) => {
  const confirmed = window.confirm('¿Estás seguro?')
  
  if (confirmed) {
    const result = await deleteProfile(profileId)
    
    if (result.success) {
      console.log(result.message) // "Perfil eliminado exitosamente"
    } else {
      console.error(result.error)
    }
  }
}
```

### Obtener Todos los Perfiles

```typescript
const { profiles } = useAPI()

// 'profiles' es un array siempre actualizado con todos los perfiles
profiles.forEach(profile => {
  console.log(profile.name, profile.type, profile.location.city)
})
```

## Búsqueda Avanzada

### Búsqueda con Filtros

```typescript
const { searchProfiles } = useAPI()

const handleSearch = async () => {
  const result = await searchProfiles({
    query: 'crossfit', // Busca en nombre, bio, servicios, ciudad
    type: 'all', // 'all' | 'trainer' | 'gym'
    city: 'Buenos Aires', // Filtro por ciudad específica
    minPrice: 5000,
    maxPrice: 20000,
    minRating: 4.0, // Solo perfiles con rating promedio >= 4
    sortBy: 'rating' // 'recent' | 'rating' | 'name'
  })
  
  if (result.success) {
    console.log(`Encontrados ${result.data.length} perfiles:`)
    result.data.forEach(profile => {
      console.log(`- ${profile.name} (${profile.location.city})`)
    })
  }
}
```

### Búsqueda Simple (Solo Texto)

```typescript
const result = await searchProfiles({
  query: 'entrenamiento funcional',
  type: 'all',
  city: '',
  minPrice: 0,
  maxPrice: 100000,
  minRating: 0,
  sortBy: 'recent'
})
```

### Filtro Solo por Tipo y Ciudad

```typescript
const result = await searchProfiles({
  query: '',
  type: 'gym',
  city: 'Córdoba',
  minPrice: 0,
  maxPrice: 100000,
  minRating: 0,
  sortBy: 'name'
})
```

### Obtener Ciudades Disponibles

```typescript
const { getAvailableCities } = useAPI()

const cities = getAvailableCities()
console.log('Ciudades con perfiles:', cities) // ['Buenos Aires', 'Córdoba', 'Rosario', ...]
```

## Sistema de Reviews

### Crear Review

```typescript
const { createReview } = useAPI()

const handleCreateReview = async (profileId: string) => {
  const result = await createReview(
    profileId,
    5, // rating 1-5
    'Excelente entrenador, muy profesional y atento. Recomendado 100%!'
  )
  
  if (result.success) {
    console.log('Review creada:', result.data)
    console.log(result.message)
    // Si contiene palabras inapropiadas:
    // "Reseña enviada. Será revisada antes de publicarse."
    // Si pasa moderación:
    // "Reseña publicada exitosamente"
  } else {
    console.error(result.error)
    // Posibles errores:
    // - "Debes iniciar sesión para dejar una reseña"
    // - "Los invitados no pueden dejar reseñas"
    // - "Demasiadas reseñas. Intenta de nuevo más tarde."
    // - "La calificación debe estar entre 1 y 5"
    // - "El comentario debe tener al menos 10 caracteres"
    // - "Ya has dejado una reseña en este perfil"
  }
}
```

### Actualizar Review

```typescript
const { updateReview } = useAPI()

const handleUpdateReview = async (reviewId: string) => {
  const result = await updateReview(
    reviewId,
    'Comentario actualizado con más detalles...',
    4 // nuevo rating
  )
  
  if (result.success) {
    console.log('Review actualizada')
    // Si el nuevo contenido necesita moderación, se marcará como no moderada
  } else {
    console.error(result.error)
    // - "No autenticado"
    // - "Reseña no encontrada"
    // - "No tienes permisos para editar esta reseña"
  }
}
```

### Eliminar Review

```typescript
const { deleteReview } = useAPI()

const handleDeleteReview = async (reviewId: string) => {
  const result = await deleteReview(reviewId)
  
  if (result.success) {
    console.log('Review eliminada')
  }
}
```

### Obtener Reviews de un Perfil

```typescript
const { getProfileReviews } = useAPI()

const handleGetReviews = async (profileId: string) => {
  const result = await getProfileReviews(profileId)
  
  if (result.success) {
    console.log(`Rating promedio: ${result.data.stats.average.toFixed(1)}`)
    console.log(`Total de reviews: ${result.data.stats.total}`)
    
    result.data.reviews.forEach(review => {
      console.log(`${review.userName}: ${review.rating}⭐ - ${review.comment}`)
    })
  }
}
```

### Obtener Estadísticas de un Perfil

```typescript
const { getProfileStats } = useAPI()

const stats = getProfileStats(profileId)

console.log(`Rating promedio: ${stats.averageRating.toFixed(1)}`)
console.log(`Total de reviews: ${stats.totalReviews}`)
console.log('Distribución:')
console.log(`5⭐: ${stats.ratingDistribution[5]}`)
console.log(`4⭐: ${stats.ratingDistribution[4]}`)
console.log(`3⭐: ${stats.ratingDistribution[3]}`)
console.log(`2⭐: ${stats.ratingDistribution[2]}`)
console.log(`1⭐: ${stats.ratingDistribution[1]}`)
```

### Acceso Directo a Todas las Reviews

```typescript
const { reviews } = useAPI()

// Filtrar reviews por usuario actual
const myReviews = reviews.filter(r => r.userId === currentUser?.id)

// Filtrar reviews pendientes de moderación
const pendingReviews = reviews.filter(r => !r.moderated)

// Filtrar reviews flaggeadas
const flaggedReviews = reviews.filter(r => r.flagged)
```

## Sistema de Artículos

### Crear Artículo (Solo Admin)

```typescript
const { createArticle } = useAPI()

const handleCreateArticle = async () => {
  const result = await createArticle({
    title: '5 Consejos para Comenzar en el Gimnasio',
    excerpt: 'Guía completa para principiantes...',
    content: 'Contenido completo del artículo en Markdown...',
    author: 'Admin FitConnect',
    published: true // false para guardar como draft
  })
  
  if (result.success) {
    console.log('Artículo creado:', result.data)
  } else {
    console.error(result.error) // "Solo los administradores pueden crear artículos"
  }
}
```

### Obtener Artículos Publicados

```typescript
const { getPublishedArticles } = useAPI()

const handleGetArticles = async () => {
  const result = await getPublishedArticles()
  
  if (result.success) {
    result.data.forEach(article => {
      console.log(`${article.title} - por ${article.author}`)
    })
  }
}
```

### Acceso Directo a Todos los Artículos

```typescript
const { articles } = useAPI()

// Incluye drafts y publicados (si eres admin)
const publishedArticles = articles.filter(a => a.published)
const draftArticles = articles.filter(a => !a.published)
```

## Estadísticas en Tiempo Real

### Obtener Stats de Visitantes

```typescript
import { useKV } from '@github/spark/hooks'

function StatsComponent() {
  const [stats] = useKV<{ totalVisitors: number; onlineUsers: string[] }>(
    'visitorStats',
    { totalVisitors: 0, onlineUsers: [] }
  )
  
  return (
    <div>
      <p>Visitantes totales: {stats.totalVisitors}</p>
      <p>Usuarios en línea: {stats.onlineUsers.length}</p>
    </div>
  )
}
```

## Ejemplos Completos

### Componente de Búsqueda Completo

```typescript
import { useState } from 'react'
import { useAPI } from '@/hooks/use-api'
import type { Profile } from '@/lib/types'

function SearchPage() {
  const { searchProfiles, getAvailableCities } = useAPI()
  const [results, setResults] = useState<Profile[]>([])
  const [filters, setFilters] = useState({
    query: '',
    type: 'all' as const,
    city: '',
    minPrice: 0,
    maxPrice: 100000,
    minRating: 0,
    sortBy: 'recent' as const
  })
  
  const handleSearch = async () => {
    const result = await searchProfiles(filters)
    if (result.success) {
      setResults(result.data || [])
    }
  }
  
  const cities = getAvailableCities()
  
  return (
    <div>
      <input
        value={filters.query}
        onChange={(e) => setFilters({ ...filters, query: e.target.value })}
        placeholder="Buscar..."
      />
      
      <select
        value={filters.city}
        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
      >
        <option value="">Todas las ciudades</option>
        {cities.map(city => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      
      <button onClick={handleSearch}>Buscar</button>
      
      <div>
        {results.map(profile => (
          <div key={profile.id}>
            <h3>{profile.name}</h3>
            <p>{profile.bio}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
```

### Componente de Review Form

```typescript
import { useState } from 'react'
import { useAPI } from '@/hooks/use-api'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'

interface ReviewFormProps {
  profileId: string
  onSuccess?: () => void
}

function ReviewForm({ profileId, onSuccess }: ReviewFormProps) {
  const { currentUser } = useAuth()
  const { createReview } = useAPI()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!currentUser) {
      toast.error('Debes iniciar sesión')
      return
    }
    
    if (comment.length < 10) {
      toast.error('El comentario debe tener al menos 10 caracteres')
      return
    }
    
    setIsLoading(true)
    const result = await createReview(profileId, rating, comment)
    setIsLoading(false)
    
    if (result.success) {
      toast.success(result.message || 'Review creada')
      setComment('')
      setRating(5)
      onSuccess?.()
    } else {
      toast.error(result.error || 'Error al crear review')
    }
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Calificación</label>
        <select
          value={rating}
          onChange={(e) => setRating(parseInt(e.target.value))}
        >
          {[5, 4, 3, 2, 1].map(r => (
            <option key={r} value={r}>{r} estrellas</option>
          ))}
        </select>
      </div>
      
      <div>
        <label>Comentario</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Comparte tu experiencia... (mínimo 10 caracteres)"
          rows={4}
        />
      </div>
      
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Enviando...' : 'Publicar Reseña'}
      </button>
    </form>
  )
}
```

## Manejo de Errores

Todas las operaciones de la API retornan un objeto con esta estructura:

```typescript
interface APIResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
```

Ejemplo de manejo robusto:

```typescript
const result = await createProfile(profileData)

if (result.success && result.data) {
  // Operación exitosa
  console.log('Perfil creado:', result.data)
  if (result.message) {
    toast.success(result.message)
  }
} else {
  // Error
  console.error('Error:', result.error)
  toast.error(result.error || 'Error desconocido')
}
```

## Rate Limiting

La API implementa rate limiting automático:
- **Límite:** 100 peticiones por minuto por operación
- **Ventana:** 60 segundos
- **Respuesta al exceder:** `{ success: false, error: 'Demasiados intentos. Intenta de nuevo más tarde.' }`

Operaciones con rate limiting:
- `authenticate()` - por email
- `register()` - por email
- `createReview()` - por usuario

## Moderación de Contenido

Las reviews son automáticamente moderadas:

**Palabras Detectadas (lista parcial):**
- Spam, estafa, fraude
- Lenguaje ofensivo
- Contenido inapropiado

**Comportamiento:**
- Si se detecta contenido inapropiado: `moderated = false`, requiere revisión manual
- Si pasa la moderación: `moderated = true`, se publica inmediatamente

**Sanitización:**
- Se remueven tags HTML
- Se remueven scripts (prevención XSS)
- Se hace trim del contenido

## Seguridad

### Tokens JWT-like

```typescript
// Estructura del token
{
  id: 'user_id',
  email: 'user@email.com',
  role: 'trainer',
  iat: 1234567890, // Issued at
  exp: 1235172690  // Expiration (7 días después)
}

// Verificación
import { apiService } from '@/lib/api-service'

const verification = apiService.verifyToken(token)
if (verification.valid) {
  console.log('Token válido:', verification.payload)
} else {
  console.log('Token inválido o expirado')
}
```

### Contraseñas

Las contraseñas son hasheadas antes de almacenar (Base64 en este ejemplo, en producción usar bcrypt):

```typescript
// No hacer esto directamente, usar register()
const hashedPassword = btoa(plainPassword)
```

### Permisos

Cada operación verifica permisos:

```typescript
// Crear perfil: Solo trainers/gyms
// Editar perfil: Solo el dueño
// Eliminar perfil: Solo el dueño
// Crear review: Solo users/trainers/gyms (no guests)
// Editar review: Solo el autor
// Eliminar review: Solo el autor
// Crear artículo: Solo admin
```

## Persistencia

Todos los datos se almacenan en `spark.kv`:

```typescript
// Claves usadas
'users' // Array<User>
'profiles' // Array<Profile>
'reviews' // Array<Review>
'articles' // Array<Article>
'currentUserId' // string | null
'authToken' // string | null
'visitorId' // string
'visitorStats' // { totalVisitors, onlineUsers }
'dataSeed' // boolean
```

## Troubleshooting

### "No autenticado"
- Verifica que `currentUser` no sea null
- Verifica que el token no haya expirado (7 días)

### "No tienes permisos"
- Verifica el rol del usuario actual
- Trainers/gyms: pueden crear perfiles
- Users/trainers/gyms: pueden crear reviews
- Admin: puede crear artículos

### "Ya tienes un perfil creado"
- Un usuario solo puede tener un perfil
- Usa `updateProfile()` en lugar de `createProfile()`

### "Demasiados intentos"
- Espera 60 segundos antes de reintentar
- No abuses de las operaciones sensibles

### Reviews no aparecen
- Verifica que `moderated = true` y `flagged = false`
- Contenido inapropiado requiere moderación manual

## Conclusión

Este sistema proporciona todas las capacidades de un backend completo con:

✅ Autenticación JWT
✅ CRUD completo con validación
✅ Búsqueda avanzada
✅ Sistema de reviews con moderación
✅ Rate limiting
✅ Seguridad y sanitización
✅ Estadísticas en tiempo real

Para más detalles, consulta `BACKEND_ARCHITECTURE.md`.
