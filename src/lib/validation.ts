export const validation = {
  email: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'El email es requerido' }
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      return { valid: false, error: 'Email inválido' }
    }
    return { valid: true }
  },

  password: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'La contraseña es requerida' }
    }
    if (value.length < 6) {
      return { valid: false, error: 'La contraseña debe tener al menos 6 caracteres' }
    }
    if (value.length > 100) {
      return { valid: false, error: 'La contraseña es demasiado larga' }
    }
    return { valid: true }
  },

  name: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'El nombre es requerido' }
    }
    if (value.length < 2) {
      return { valid: false, error: 'El nombre debe tener al menos 2 caracteres' }
    }
    if (value.length > 100) {
      return { valid: false, error: 'El nombre es demasiado largo' }
    }
    return { valid: true }
  },

  bio: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'La biografía es requerida' }
    }
    if (value.length < 20) {
      return { valid: false, error: 'La biografía debe tener al menos 20 caracteres' }
    }
    if (value.length > 1000) {
      return { valid: false, error: 'La biografía es demasiado larga (máximo 1000 caracteres)' }
    }
    return { valid: true }
  },

  price: (value: number, min: number = 0, max: number = 1000000): { valid: boolean; error?: string } => {
    if (value < min) {
      return { valid: false, error: `El precio debe ser al menos $${min}` }
    }
    if (value > max) {
      return { valid: false, error: `El precio no puede superar $${max}` }
    }
    return { valid: true }
  },

  priceRange: (minPrice: number, maxPrice: number): { valid: boolean; error?: string } => {
    if (minPrice < 0) {
      return { valid: false, error: 'El precio mínimo debe ser mayor o igual a 0' }
    }
    if (maxPrice > 1000000) {
      return { valid: false, error: 'El precio máximo no puede superar $1,000,000' }
    }
    if (minPrice >= maxPrice) {
      return { valid: false, error: 'El precio mínimo debe ser menor al precio máximo' }
    }
    return { valid: true }
  },

  phone: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'El teléfono es requerido' }
    }
    const phoneRegex = /^[\d\s\-\+\(\)]+$/
    if (!phoneRegex.test(value)) {
      return { valid: false, error: 'Teléfono inválido' }
    }
    if (value.length < 8) {
      return { valid: false, error: 'El teléfono debe tener al menos 8 dígitos' }
    }
    return { valid: true }
  },

  address: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'La dirección es requerida' }
    }
    if (value.length < 5) {
      return { valid: false, error: 'La dirección debe tener al menos 5 caracteres' }
    }
    return { valid: true }
  },

  rating: (value: number): { valid: boolean; error?: string } => {
    if (value < 1 || value > 5) {
      return { valid: false, error: 'La calificación debe estar entre 1 y 5' }
    }
    return { valid: true }
  },

  comment: (value: string): { valid: boolean; error?: string } => {
    if (!value || value.trim() === '') {
      return { valid: false, error: 'El comentario es requerido' }
    }
    if (value.length < 10) {
      return { valid: false, error: 'El comentario debe tener al menos 10 caracteres' }
    }
    if (value.length > 500) {
      return { valid: false, error: 'El comentario es demasiado largo (máximo 500 caracteres)' }
    }
    return { valid: true }
  },

  url: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: true }
    }
    try {
      new URL(value)
      return { valid: true }
    } catch {
      return { valid: false, error: 'URL inválida' }
    }
  },

  arrayNotEmpty: (value: any[]): { valid: boolean; error?: string } => {
    if (!value || value.length === 0) {
      return { valid: false, error: 'Debe seleccionar al menos una opción' }
    }
    return { valid: true }
  },

  contentModeration: (text: string): { flagged: boolean; reason?: string } => {
    const inappropriateWords = [
      'spam', 'scam', 'fake', 'fraud', 'cheat',
      'idiot', 'stupid', 'hate', 'kill', 'die'
    ]
    
    const lowerText = text.toLowerCase()
    
    const hasProfanity = inappropriateWords.some(word => lowerText.includes(word))
    if (hasProfanity) {
      return { flagged: true, reason: 'Contenido inapropiado detectado' }
    }

    const urlRegex = /(https?:\/\/[^\s]+)/g
    const urls = text.match(urlRegex)
    if (urls && urls.length > 2) {
      return { flagged: true, reason: 'Demasiados enlaces (posible spam)' }
    }

    const repeatedCharsRegex = /(.)\1{5,}/
    if (repeatedCharsRegex.test(text)) {
      return { flagged: true, reason: 'Texto sospechoso detectado' }
    }

    const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length
    if (capsRatio > 0.7 && text.length > 20) {
      return { flagged: true, reason: 'Exceso de mayúsculas (posible spam)' }
    }

    return { flagged: false }
  }
}

export type ValidationResult = { valid: boolean; error?: string }
