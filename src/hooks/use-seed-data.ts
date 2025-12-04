import { useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import type { Profile, Article } from '@/lib/types'

export function useSeedData() {
  const [profiles, setProfiles] = useKV<Profile[]>('profiles', [])
  const [articles, setArticles] = useKV<Article[]>('articles', [])
  const [seeded, setSeeded] = useKV<boolean>('dataSeed', false)

  useEffect(() => {
    if (seeded || (profiles && profiles.length > 0) || (articles && articles.length > 0)) return

    const sampleProfiles: Profile[] = [
      {
        id: 'profile_sample_1',
        userId: 'system',
        userName: 'Sistema',
        type: 'trainer',
        name: 'María Rodríguez',
        bio: 'Entrenadora personal certificada con 10 años de experiencia. Especializada en entrenamiento funcional y pérdida de peso. Mi enfoque es personalizado y basado en objetivos reales.',
        services: ['Entrenamiento Personalizado', 'Planes Nutricionales', 'Entrenamiento Online', 'Preparación Física'],
        specialties: ['Entrenamiento Personal', 'Funcional', 'Nutrición Deportiva'],
        schedule: {
          'Lunes': [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
          'Martes': [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
          'Miércoles': [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
          'Jueves': [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
          'Viernes': [{ start: '08:00', end: '12:00' }, { start: '16:00', end: '20:00' }],
          'Sábado': [{ start: '09:00', end: '13:00' }]
        },
        priceRange: { min: 8000, max: 15000 },
        location: { city: 'Buenos Aires', province: 'Buenos Aires', address: 'Av. Santa Fe 2450' },
        contactEmail: 'maria.rodriguez@fitness.com',
        contactPhone: '+54 11 4567-8901',
        images: [],
        videos: [],
        coverMedia: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=800&fit=crop&q=80'
        },
        verified: true,
        status: 'approved',
        createdAt: Date.now() - 7200000,
        updatedAt: Date.now() - 7200000
      },
      {
        id: 'profile_sample_2',
        userId: 'system',
        userName: 'Sistema',
        type: 'gym',
        name: 'PowerGym Centro',
        bio: 'Gimnasio equipado con la última tecnología en máquinas de musculación y cardio. Clases grupales todos los días. Ambiente motivador y profesional.',
        services: ['Musculación', 'Clases Grupales', 'Spinning', 'CrossFit', 'Yoga', 'Pilates'],
        specialties: ['Musculación', 'Crossfit', 'Spinning', 'Yoga', 'Pilates'],
        schedule: {
          'Lunes': [{ start: '06:00', end: '23:00' }],
          'Martes': [{ start: '06:00', end: '23:00' }],
          'Miércoles': [{ start: '06:00', end: '23:00' }],
          'Jueves': [{ start: '06:00', end: '23:00' }],
          'Viernes': [{ start: '06:00', end: '23:00' }],
          'Sábado': [{ start: '08:00', end: '20:00' }],
          'Domingo': [{ start: '09:00', end: '14:00' }]
        },
        priceRange: { min: 12000, max: 20000 },
        location: { city: 'Córdoba', province: 'Córdoba', address: 'Av. Colón 1234' },
        contactEmail: 'info@powergym.com.ar',
        contactPhone: '+54 351 456-7890',
        images: [],
        videos: [],
        coverMedia: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=800&fit=crop&q=80'
        },
        verified: true,
        status: 'approved',
        createdAt: Date.now() - 5400000,
        updatedAt: Date.now() - 5400000
      },
      {
        id: 'profile_sample_3',
        userId: 'system',
        userName: 'Sistema',
        type: 'trainer',
        name: 'Carlos Méndez',
        bio: 'Coach deportivo especializado en alto rendimiento. Trabajo con atletas de diferentes disciplinas. Enfoque en fuerza, velocidad y resistencia.',
        services: ['Entrenamiento Deportivo', 'Alto Rendimiento', 'Preparación Física', 'Rehabilitación Deportiva'],
        specialties: ['HIIT', 'Funcional', 'Rehabilitación'],
        schedule: {
          'Lunes': [{ start: '07:00', end: '11:00' }, { start: '17:00', end: '21:00' }],
          'Martes': [{ start: '07:00', end: '11:00' }, { start: '17:00', end: '21:00' }],
          'Miércoles': [{ start: '07:00', end: '11:00' }, { start: '17:00', end: '21:00' }],
          'Jueves': [{ start: '07:00', end: '11:00' }, { start: '17:00', end: '21:00' }],
          'Viernes': [{ start: '07:00', end: '11:00' }, { start: '17:00', end: '21:00' }]
        },
        priceRange: { min: 10000, max: 18000 },
        location: { city: 'Rosario', province: 'Santa Fe', address: 'Bv. Oroño 567' },
        contactEmail: 'carlos.mendez@coach.com',
        contactPhone: '+54 341 234-5678',
        images: [],
        videos: [],
        coverMedia: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=800&fit=crop&q=80'
        },
        verified: true,
        status: 'approved',
        createdAt: Date.now() - 3600000,
        updatedAt: Date.now() - 3600000
      },
      {
        id: 'profile_sample_4',
        userId: 'system',
        userName: 'Sistema',
        type: 'gym',
        name: 'FitZone Palermo',
        bio: 'Espacio moderno y amplio con todas las comodidades. Clases para todos los niveles, desde principiantes hasta avanzados. Vestuarios premium y estacionamiento.',
        services: ['Musculación', 'Cardio', 'Funcional', 'Zumba', 'Body Pump', 'Natación'],
        specialties: ['Musculación', 'Cardio', 'Funcional', 'Natación', 'Entrenamiento Grupal'],
        schedule: {
          'Lunes': [{ start: '06:00', end: '22:00' }],
          'Martes': [{ start: '06:00', end: '22:00' }],
          'Miércoles': [{ start: '06:00', end: '22:00' }],
          'Jueves': [{ start: '06:00', end: '22:00' }],
          'Viernes': [{ start: '06:00', end: '22:00' }],
          'Sábado': [{ start: '08:00', end: '18:00' }],
          'Domingo': [{ start: '09:00', end: '13:00' }]
        },
        priceRange: { min: 15000, max: 25000 },
        location: { city: 'Buenos Aires', province: 'Buenos Aires', address: 'Thames 1890' },
        contactEmail: 'contacto@fitzone.com.ar',
        contactPhone: '+54 11 5678-9012',
        images: [],
        videos: [],
        coverMedia: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&h=800&fit=crop&q=80'
        },
        verified: true,
        status: 'approved',
        createdAt: Date.now() - 1800000,
        updatedAt: Date.now() - 1800000
      },
      {
        id: 'profile_sample_5',
        userId: 'system',
        userName: 'Sistema',
        type: 'trainer',
        name: 'Laura Fernández',
        bio: 'Instructora de yoga y pilates con certificación internacional. Mi misión es ayudarte a conectar cuerpo y mente a través del movimiento consciente.',
        services: ['Yoga', 'Pilates', 'Meditación', 'Stretching'],
        specialties: ['Yoga', 'Pilates'],
        schedule: {
          'Lunes': [{ start: '09:00', end: '13:00' }, { start: '18:00', end: '21:00' }],
          'Miércoles': [{ start: '09:00', end: '13:00' }, { start: '18:00', end: '21:00' }],
          'Viernes': [{ start: '09:00', end: '13:00' }, { start: '18:00', end: '21:00' }],
          'Sábado': [{ start: '10:00', end: '12:00' }]
        },
        priceRange: { min: 6000, max: 12000 },
        location: { city: 'Mendoza', province: 'Mendoza', address: 'San Martín 789' },
        contactEmail: 'laura.fernandez@yoga.com',
        contactPhone: '+54 261 345-6789',
        images: [],
        videos: [],
        coverMedia: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=800&fit=crop&q=80'
        },
        verified: false,
        status: 'pending',
        createdAt: Date.now() - 900000,
        updatedAt: Date.now() - 900000
      }
    ]

    const sampleArticles: Article[] = [
      {
        id: 'article_sample_1',
        title: '5 Consejos para Comenzar en el Gimnasio',
        excerpt: 'Si eres nuevo en el mundo del fitness, estos consejos te ayudarán a empezar con el pie derecho.',
        content: `Comenzar en el gimnasio puede ser intimidante, pero no tiene que serlo. Aquí te comparto 5 consejos esenciales para principiantes:

1. Empieza Despacio: No intentes hacer todo el primer día. Es mejor comenzar con sesiones cortas y aumentar gradualmente la intensidad.

2. Aprende la Técnica: La forma correcta es más importante que el peso que levantes. Considera contratar un entrenador personal para las primeras sesiones.

3. Establece Objetivos Realistas: Define metas alcanzables y mide tu progreso. No esperes transformaciones de la noche a la mañana.

4. Mantén la Consistencia: La clave del éxito es la regularidad. Es mejor entrenar 3 veces por semana de forma constante que ir 7 días seguidos y luego parar.

5. Escucha a tu Cuerpo: El dolor muscular normal es diferente del dolor por lesión. Aprende a distinguirlos y descansa cuando sea necesario.

Recuerda que cada persona es diferente. Lo que funciona para otros puede no funcionar para ti. Experimenta y encuentra tu propio camino hacia una vida más saludable.`,
        author: 'Admin FitConnect',
        createdAt: Date.now() - 14400000,
        published: true
      },
      {
        id: 'article_sample_2',
        title: 'La Importancia de la Nutrición en el Fitness',
        excerpt: 'El ejercicio es solo la mitad de la ecuación. Descubre cómo la nutrición impacta tus resultados.',
        content: `Muchas personas se enfocan solo en el entrenamiento, pero la nutrición es igual de importante. De hecho, se dice que el 70% de tus resultados vienen de lo que comes.

Principios Básicos:

Proteínas: Esenciales para la recuperación y construcción muscular. Apunta a 1.6-2g por kg de peso corporal si entrenas intensamente.

Carbohidratos: Tu fuente principal de energía. No les tengas miedo, solo elige opciones integrales y naturales.

Grasas Saludables: Importantes para las hormonas y la salud general. Incluye aguacate, frutos secos y pescado.

Hidratación: El agua es fundamental. Bebe al menos 2-3 litros al día, más si entrenas intenso.

Timing: No te obsesiones con comer cada 3 horas, pero sí asegúrate de tener energía antes del entrenamiento y proteína después.

El mejor plan nutricional es aquel que puedes mantener a largo plazo. No hay dietas mágicas, solo consistencia y balance.`,
        author: 'Admin FitConnect',
        createdAt: Date.now() - 10800000,
        published: true
      },
      {
        id: 'article_sample_3',
        title: 'Cómo Elegir el Entrenador Personal Adecuado',
        excerpt: 'Encontrar el entrenador correcto puede marcar la diferencia en tu progreso. Aprende qué buscar.',
        content: `Contratar un entrenador personal es una inversión en tu salud. Aquí te ayudo a elegir correctamente:

Certificaciones: Verifica que tenga certificaciones reconocidas en educación física o entrenamiento personal.

Experiencia: Pregunta sobre su experiencia, especialmente con personas con objetivos similares a los tuyos.

Estilo de Comunicación: El mejor entrenador técnicamente no sirve si no pueden comunicarse bien contigo. La primera sesión debería darte una buena idea.

Referencias: Pide testimonios o contacta a clientes actuales. Las reseñas en plataformas como FitConnect también son muy útiles.

Especialización: Si tienes objetivos específicos (perder peso, ganar masa muscular, mejorar rendimiento deportivo), busca alguien especializado en esa área.

Química Personal: Pasarás tiempo con esta persona. Es importante que haya buena química y que te sientas cómodo.

Flexibilidad: Asegúrate de que su disponibilidad horaria y de ubicación coincida con tus necesidades.

Precio: El más caro no siempre es el mejor, ni el más barato siempre es malo. Evalúa el valor que recibes por tu inversión.

Recuerda que puedes cambiar de entrenador si no estás satisfecho. Tu progreso y bienestar son lo más importante.`,
        author: 'Admin FitConnect',
        createdAt: Date.now() - 7200000,
        published: true
      }
    ]

    setProfiles(sampleProfiles)
    setArticles(sampleArticles)
    setSeeded(true)
  }, [seeded, profiles, articles, setProfiles, setArticles, setSeeded])
}
