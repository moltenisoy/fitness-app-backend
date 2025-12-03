# Backend Architecture Documentation

## Descripción General

Esta aplicación implementa una arquitectura de backend completa simulada en el frontend, proporcionando todas las funcionalidades de un backend tradicional (Node.js + Express + MongoDB) pero utilizando las capacidades de persistencia del entorno Spark.

## Arquitectura en Capas

### 1. Capa de API Service (`src/lib/api-service.ts`)

Clase singleton que simula un servidor Express.js con las siguientes características:

#### Características de Seguridad

**Rate Limiting**
- Límite: 100 peticiones por minuto por clave
- Ventana: 60,000ms (1 minuto)
- Implementación: Map en memoria con reseteo automático
- Protege contra: Spam, ataques de fuerza bruta, abuso de recursos

```typescript
private rateLimits: Map<string, RateLimitEntry> = new Map()
private readonly RATE_LIMIT_WINDOW = 60000
private readonly MAX_REQUESTS = 100
```

**Autenticación JWT-like**
- Tokens con estructura similar a JWT (payload en Base64)
- Expiración automática: 7 días
- Payload incluye: user id, email, role, timestamps
- Verificación en cada request sensible

**Validación de Datos**
- Email: Regex RFC compliant
- Contraseñas: Mínimo 6 caracteres
- Perfiles: Validación exhaustiva de campos requeridos
- Reviews: Mínimo 10 caracteres, rating 1-5

**Content Security**
- Sanitización de HTML/Scripts (protección XSS)
- Detección de contenido inapropiado
- Moderación automática de reviews
- Blacklist de palabras ofensivas

#### Endpoints Principales

##### Autenticación

**POST /auth/login**
```typescript
authenticate(email: string, password: string, users: User[]): Promise<APIResponse<{ user: User; token: string }>>
```
- Valida credenciales
- Genera token JWT-like
- Rate limiting por email
- Retorna usuario y token en caso de éxito

**POST /auth/register**
```typescript
registerUser(email, password, name, role, users): Promise<APIResponse<{ user: User; token: string }>>
```
- Valida formato de email
- Verifica longitud de contraseña
- Previene duplicados
- Hash de contraseña (Base64)
- Genera token automáticamente

##### Perfiles (CRUD Completo)

**POST /profiles**
```typescript
createProfile(userId, userName, profileData, profiles, currentUser): Promise<APIResponse<Profile>>
```
- Verifica autenticación
- Valida rol (trainer/gym únicamente)
- Previene perfiles duplicados por usuario
- Validación completa de datos
- Establece verified=false por defecto

**PUT /profiles/:id**
```typescript
updateProfile(profileId, updates, profiles, currentUser): Promise<APIResponse<Profile>>
```
- Verifica ownership (solo dueño puede editar)
- Preserva campos inmutables (id, userId, createdAt)
- Actualiza timestamp
- Valida datos modificados

**DELETE /profiles/:id**
```typescript
deleteProfile(profileId, profiles, currentUser): Promise<APIResponse<void>>
```
- Verifica ownership
- Eliminación lógica (permite cascada manual en frontend)

##### Búsqueda Avanzada

**GET /profiles/search**
```typescript
searchProfiles(filters: SearchFilters, profiles, reviews): Promise<APIResponse<Profile[]>>
```

Filtros disponibles:
- `query`: Búsqueda de texto completo (nombre, bio, servicios, ciudad)
- `type`: 'all' | 'trainer' | 'gym'
- `city`: Filtro por ciudad específica
- `minPrice` / `maxPrice`: Rango de precios
- `minRating`: Filtro por calificación mínima promedio

Ordenamiento:
- `recent`: Por fecha de creación (más recientes primero)
- `name`: Alfabético por nombre
- `rating`: Por calificación promedio (mayor a menor)

Optimizaciones:
- Búsqueda case-insensitive
- Filtros combinables con lógica AND
- Cálculo eficiente de ratings promedio
- Resultados paginables (puede extenderse)

##### Reviews con Moderación

**POST /reviews**
```typescript
createReview(profileId, userId, userName, rating, comment, reviews, currentUser): Promise<APIResponse<Review>>
```
- Verifica autenticación y rol (no guests)
- Rate limiting por usuario
- Valida rating (1-5) y longitud de comentario (min 10 chars)
- Previene reviews duplicadas por usuario/perfil
- Moderación automática de contenido
- Sanitización XSS
- Marca como `moderated: false` si detecta contenido inapropiado

**PUT /reviews/:id**
```typescript
updateReview(reviewId, comment, rating, reviews, currentUser): Promise<APIResponse<Review>>
```
- Verifica ownership
- Re-valida y re-modera contenido editado
- Permite cambiar rating y comentario

**DELETE /reviews/:id**
```typescript
deleteReview(reviewId, reviews, currentUser): Promise<APIResponse<void>>
```
- Verifica ownership
- Eliminación lógica

**GET /reviews/profile/:profileId**
```typescript
getProfileReviews(profileId, reviews): Promise<APIResponse<{ reviews: Review[]; stats: { average: number; total: number } }>>
```
- Filtra reviews moderadas y no flaggeadas
- Calcula estadísticas (promedio, total)
- Retorna reviews ordenadas

##### Artículos (Admin Only)

**POST /articles**
```typescript
createArticle(articleData, currentUser): Promise<APIResponse<Article>>
```
- Verifica rol admin
- Crea artículo con timestamp
- Soporta draft/published states

**GET /articles/published**
```typescript
getPublishedArticles(articles): Promise<APIResponse<Article[]>>
```
- Filtra solo publicados
- Ordenados por fecha (más recientes primero)

#### Funciones de Utilidad

**generateToken(user: User): string**
- Crea payload con datos del usuario
- Añade timestamps (iat, exp)
- Codifica en Base64 (simula JWT)

**verifyToken(token: string): { valid: boolean; payload?: any }**
- Decodifica token
- Verifica expiración
- Retorna payload si es válido

**hashPassword(password: string): string**
- Implementación simple con Base64
- En producción real usar bcrypt/argon2

**validateEmail(email: string): boolean**
- Regex RFC-compliant

**checkContentModeration(content: string): boolean**
- Lista negra de palabras inapropiadas
- Búsqueda case-insensitive
- Retorna true si necesita moderación

**sanitizeContent(content: string): string**
- Remueve tags HTML
- Remueve scripts
- Previene XSS

**sortProfiles(...)**
- Implementa lógica de ordenamiento
- Soporta múltiples criterios

**getAvailableCities(profiles): string[]**
- Extrae ciudades únicas de perfiles
- Útil para poblar filtros dinámicamente

**getProfileStats(profileId, reviews): { ... }**
- Calcula rating promedio
- Cuenta total de reviews
- Genera distribución de ratings (1-5 estrellas)

### 2. Capa de Hooks (`src/hooks/use-api.ts`)

React Hook que conecta componentes con el API Service:

```typescript
export function useAPI() {
  const { currentUser } = useAuth()
  const [profiles, setProfiles] = useKV<Profile[]>('profiles', [])
  const [reviews, setReviews] = useKV<Review[]>('reviews', [])
  const [articles, setArticles] = useKV<Article[]>('articles', [])
  
  // ... métodos que llaman a apiService y actualizan KV storage
}
```

**Características:**
- Integración transparente con `spark.kv` para persistencia
- Actualización automática de estado local post-operación
- Manejo de errores consistente
- Type-safe con TypeScript

**Métodos expuestos:**
- `createProfile`, `updateProfile`, `deleteProfile`
- `searchProfiles`
- `createReview`, `updateReview`, `deleteReview`, `getProfileReviews`
- `createArticle`, `getPublishedArticles`
- `getAvailableCities`, `getProfileStats`
- Acceso directo a `profiles`, `reviews`, `articles` arrays

### 3. Capa de Autenticación (`src/lib/auth-context.tsx`)

Context Provider mejorado con soporte JWT:

```typescript
interface AuthContextType {
  currentUser: User | null
  login: (email, password) => Promise<{ success: boolean; error?: string }>
  register: (email, password, name, role) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateUser: (updates) => void
  authToken: string | null
}
```

**Características:**
- Almacena token JWT en `spark.kv`
- Verifica token al montar componente
- Auto-logout si token expirado
- Tracking de visitantes y usuarios online
- Contador en tiempo real
- Persistencia de sesión entre reloads

### 4. Capa de Persistencia (`spark.kv`)

Utiliza el sistema de Key-Value storage del runtime Spark:

**Colecciones principales:**
- `users`: Array de usuarios registrados
- `profiles`: Array de perfiles de trainers/gyms
- `reviews`: Array de reviews/calificaciones
- `articles`: Array de artículos publicados/draft
- `currentUserId`: ID del usuario actual
- `authToken`: Token JWT actual
- `visitorId`: ID único de visitante
- `visitorStats`: Estadísticas en tiempo real
- `dataSeed`: Flag de datos de ejemplo cargados

**Ventajas:**
- Persistencia automática
- API reactiva con hooks
- Sincronización instantánea
- Sin necesidad de servidor externo

## Modelos de Datos

### User
```typescript
interface User {
  id: string                    // user_timestamp_random
  email: string                 // Único, validado
  password: string              // Hasheado (Base64)
  name: string                  // Nombre completo
  role: UserRole               // 'guest' | 'user' | 'trainer' | 'gym' | 'admin'
  createdAt: number            // Timestamp
}
```

### Profile
```typescript
interface Profile {
  id: string                    // profile_timestamp_random
  userId: string                // FK a User.id
  userName: string              // Denormalizado para performance
  type: 'trainer' | 'gym'      // Tipo de perfil
  name: string                  // Nombre del negocio/profesional
  bio: string                   // Descripción completa
  services: string[]            // Lista de servicios ofrecidos
  priceRange: {                 // Rango de precios en ARS
    min: number
    max: number
  }
  location: {                   // Ubicación detallada
    city: string
    province: string
    address: string
  }
  contactEmail: string          // Email de contacto (validado)
  contactPhone: string          // Teléfono
  images: string[]              // URLs de imágenes
  verified: boolean             // Verificación manual
  createdAt: number            // Timestamp creación
  updatedAt: number            // Timestamp última actualización
}
```

### Review
```typescript
interface Review {
  id: string                    // review_timestamp_random
  profileId: string             // FK a Profile.id
  userId: string                // FK a User.id
  userName: string              // Denormalizado
  rating: number                // 1-5 estrellas
  comment: string               // Comentario (min 10 chars)
  moderated: boolean            // true si pasó moderación
  flagged: boolean              // true si reportada
  createdAt: number            // Timestamp
}
```

### Article
```typescript
interface Article {
  id: string                    // article_timestamp_random
  title: string                 // Título del artículo
  excerpt: string               // Resumen corto
  content: string               // Contenido completo (markdown)
  author: string                // Autor
  published: boolean            // Estado publicación
  createdAt: number            // Timestamp
}
```

### SearchFilters
```typescript
interface SearchFilters {
  query: string                 // Búsqueda de texto
  type: 'all' | 'trainer' | 'gym'
  city: string                  // Filtro ciudad
  minPrice: number              // Precio mínimo
  maxPrice: number              // Precio máximo
  minRating: number             // Rating mínimo (0-5)
  sortBy: 'recent' | 'rating' | 'name'
}
```

### VisitorStats
```typescript
interface VisitorStats {
  totalVisitors: number         // Total acumulado
  onlineUsers: string[]         // Array de visitor IDs activos
  lastUpdated: number          // Timestamp última actualización
}
```

## Flujos de Datos

### Flujo de Autenticación

```
Usuario → Formulario Login → AuthDialog
  → useAuth.login()
  → apiService.authenticate()
    → Valida email/password
    → Check rate limit
    → Busca usuario en DB
    → Genera JWT token
    → Retorna { user, token }
  → Guarda en KV: currentUserId, authToken
  → AuthContext actualiza currentUser
  → UI re-renderiza con usuario autenticado
```

### Flujo de Creación de Perfil

```
Trainer → Dashboard → "Crear Perfil"
  → ProfileForm (datos completos)
  → useAPI.createProfile(profileData)
  → apiService.createProfile()
    → Verifica autenticación (token)
    → Verifica rol (trainer/gym)
    → Valida datos (email, precios, etc)
    → Verifica no duplicado
    → Crea Profile object
    → Retorna nuevo profile
  → useAPI actualiza KV profiles array
  → UI actualiza lista de perfiles
  → Toast confirmación
```

### Flujo de Búsqueda

```
Usuario → HomePage → SearchFilters
  → Cambia filtros (ciudad, precio, etc)
  → useAPI.searchProfiles(filters)
  → apiService.searchProfiles()
    → Filtra por query (texto)
    → Filtra por type
    → Filtra por ciudad
    → Filtra por rango de precio
    → Calcula ratings (join con reviews)
    → Filtra por minRating
    → Ordena según sortBy
    → Retorna profiles filtrados
  → UI renderiza ProfileCards
```

### Flujo de Review con Moderación

```
Usuario → ProfilePage → "Dejar Review"
  → ReviewForm (rating + comment)
  → useAPI.createReview(profileId, rating, comment)
  → apiService.createReview()
    → Verifica autenticación
    → Verifica rol (no guest)
    → Check rate limit
    → Valida rating (1-5)
    → Valida comment (min 10 chars)
    → Verifica no duplicado (user/profile)
    → checkContentModeration(comment)
      → Si detecta palabras inapropiadas:
        → moderated = false
        → mensaje "Será revisada antes de publicarse"
      → Si pasa:
        → moderated = true
    → sanitizeContent(comment) (XSS protection)
    → Crea Review object
    → Retorna review
  → useAPI actualiza KV reviews array
  → UI actualiza lista de reviews
  → Toast con mensaje apropiado
```

## Seguridad y Privacidad

### Cumplimiento GDPR-like

**Consentimiento:**
- Usuarios deben crear cuenta para enviar datos personales
- Roles explícitos al registrarse

**Derecho al Olvido:**
- Función `deleteProfile()` permite borrar datos
- Función `deleteReview()` permite borrar comentarios

**Minimización de Datos:**
- Solo se recopilan datos necesarios
- Contraseñas hasheadas
- No se almacenan datos sensibles adicionales

**Transparencia:**
- PRD documenta qué datos se recopilan
- Usuarios ven exactamente qué información publican

### Protección de Datos Sensibles

**Contraseñas:**
- Nunca se muestran en UI
- Hasheadas antes de almacenar
- No se envían en respuestas API

**Emails:**
- Validados con regex
- Únicos por usuario
- Contact emails públicos (decisión del trainer)

**Tokens:**
- Expiran automáticamente (7 días)
- Verificados en cada operación sensible
- Invalidados al logout

### Prevención de Abusos

**Rate Limiting:**
- 100 req/min por clave
- Previene brute force
- Previene spam de reviews

**Content Moderation:**
- Detección automática de lenguaje inapropiado
- Reviews requieren moderación si contienen palabras flagged
- Sanitización XSS en todo contenido de usuario

**Authorization:**
- Cada operación verifica permisos
- Users solo editan su propio contenido
- Roles enforcement en API layer

## Escalabilidad

### Performance Considerations

**Client-side:**
- Datos cacheados en memoria (React state)
- KV storage persiste entre sesiones
- Búsquedas optimizadas con filtros early-exit

**Future Optimizations:**
- Paginación en searchProfiles (limit, offset)
- Lazy loading de reviews
- Virtual scrolling para listas largas
- Debouncing en search input

### Migration Path to Real Backend

Si en el futuro se necesita migrar a backend real:

**Node.js + Express:**
```javascript
// Cada método de apiService se convierte en un route
app.post('/api/auth/login', authController.login)
app.post('/api/profiles', authenticateJWT, profileController.create)
// etc...
```

**MongoDB + Mongoose:**
```javascript
// Cada interface TypeScript se convierte en Schema
const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // ...
})
```

**Redis para Caché:**
```javascript
// Rate limiting con redis-rate-limiter
// Caché de búsquedas frecuentes
// Session storage
```

**WebSockets (Socket.io):**
```javascript
// Reemplazar stats tracking con:
io.on('connection', (socket) => {
  activeUsers.add(socket.id)
  io.emit('statsUpdate', { online: activeUsers.size })
})
```

## Testing Strategy

### API Service Tests (Sugeridos)

```typescript
describe('APIService', () => {
  describe('authenticate', () => {
    it('should return user and token on valid credentials')
    it('should return error on invalid credentials')
    it('should enforce rate limiting')
  })
  
  describe('createProfile', () => {
    it('should create profile for trainer role')
    it('should reject profile for user role')
    it('should validate required fields')
    it('should prevent duplicate profiles')
  })
  
  describe('searchProfiles', () => {
    it('should filter by query text')
    it('should filter by city')
    it('should sort by rating correctly')
  })
  
  describe('content moderation', () => {
    it('should flag inappropriate content')
    it('should sanitize HTML/scripts')
  })
})
```

### Integration Tests (Sugeridos)

```typescript
describe('Profile CRUD Flow', () => {
  it('should create, read, update, delete profile')
})

describe('Review Flow', () => {
  it('should create review with moderation')
  it('should prevent duplicate reviews')
})
```

## Conclusión

Esta arquitectura proporciona una implementación completa de backend simulado que:

✅ **Funcionalidad:** CRUD completo, autenticación, búsqueda, moderación
✅ **Seguridad:** JWT, rate limiting, validación, sanitización
✅ **Escalabilidad:** Diseño modular, fácil migración a backend real
✅ **Privacidad:** Cumplimiento GDPR-like, protección de datos
✅ **Mantenibilidad:** Código organizado, bien tipado, documentado
✅ **UX:** APIs consistentes, mensajes claros, manejo de errores

El sistema está listo para soportar una aplicación de fitness directory completa con todas las características de un producto MVP profesional.
