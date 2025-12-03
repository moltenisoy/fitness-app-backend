import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Badge } from '@/components/ui/badge'
import { MagnifyingGlass, FunnelSimple, CaretDown, X } from '@phosphor-icons/react'
import type { SearchFilters, Specialty, DayOfWeek } from '@/lib/types'

interface SearchFiltersProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
}

const argentineCities = [
  'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata',
  'San Miguel de Tucumán', 'Mar del Plata', 'Salta', 'Santa Fe', 'San Juan'
]

const availableSpecialties: Specialty[] = [
  'Entrenamiento Personal',
  'Crossfit',
  'Yoga',
  'Pilates',
  'Funcional',
  'Musculación',
  'Cardio',
  'HIIT',
  'Spinning',
  'Box',
  'Artes Marciales',
  'Natación',
  'Running',
  'Nutrición Deportiva',
  'Rehabilitación',
  'Entrenamiento Grupal'
]

const daysOfWeek: DayOfWeek[] = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo'
]

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleSpecialty = (specialty: Specialty) => {
    const newSpecialties = filters.specialties.includes(specialty)
      ? filters.specialties.filter(s => s !== specialty)
      : [...filters.specialties, specialty]
    onFiltersChange({ ...filters, specialties: newSpecialties })
  }

  const toggleDay = (day: DayOfWeek) => {
    const newDays = filters.availableDays.includes(day)
      ? filters.availableDays.filter(d => d !== day)
      : [...filters.availableDays, day]
    onFiltersChange({ ...filters, availableDays: newDays })
  }

  const activeFiltersCount = 
    (filters.specialties.length > 0 ? 1 : 0) +
    (filters.availableDays.length > 0 ? 1 : 0) +
    (filters.timePreference !== 'all' ? 1 : 0) +
    (filters.city ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0)

  return (
    <div className="w-full">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1">
            <Input
              id="search-query"
              placeholder="Buscar por nombre, servicio..."
              value={filters.query}
              onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
              className="h-12"
            />
          </div>
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="h-12 gap-2">
              <FunnelSimple weight="fill" />
              Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              <CaretDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent>
          <div className="space-y-6 p-6 bg-card border rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label htmlFor="filter-type" className="text-sm font-medium">Tipo</Label>
                <Select
                  value={filters.type}
                  onValueChange={(value) => onFiltersChange({ ...filters, type: value as SearchFilters['type'] })}
                >
                  <SelectTrigger id="filter-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="trainer">Entrenadores</SelectItem>
                    <SelectItem value="gym">Gimnasios</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="filter-city" className="text-sm font-medium">Ciudad</Label>
                <Select
                  value={filters.city || 'all'}
                  onValueChange={(value) => onFiltersChange({ ...filters, city: value === 'all' ? '' : value })}
                >
                  <SelectTrigger id="filter-city">
                    <SelectValue placeholder="Todas las ciudades" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las ciudades</SelectItem>
                    {argentineCities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="filter-time" className="text-sm font-medium">Horario</Label>
                <Select
                  value={filters.timePreference}
                  onValueChange={(value) => onFiltersChange({ ...filters, timePreference: value as SearchFilters['timePreference'] })}
                >
                  <SelectTrigger id="filter-time">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Cualquier horario</SelectItem>
                    <SelectItem value="morning">Mañana (6-12)</SelectItem>
                    <SelectItem value="afternoon">Tarde (12-18)</SelectItem>
                    <SelectItem value="evening">Noche (18-23)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Precio: ${filters.minPrice.toLocaleString()} - ${filters.maxPrice.toLocaleString()}
                </Label>
                <div className="space-y-2">
                  <Slider
                    value={[filters.minPrice]}
                    onValueChange={([value]) => onFiltersChange({ ...filters, minPrice: value })}
                    min={0}
                    max={50000}
                    step={1000}
                  />
                  <Slider
                    value={[filters.maxPrice]}
                    onValueChange={([value]) => onFiltersChange({ ...filters, maxPrice: value })}
                    min={0}
                    max={100000}
                    step={1000}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Rating: {filters.minRating}+ estrellas
                </Label>
                <Slider
                  value={[filters.minRating]}
                  onValueChange={([value]) => onFiltersChange({ ...filters, minRating: value })}
                  min={0}
                  max={5}
                  step={1}
                />
                <div className="mt-3">
                  <Label htmlFor="filter-sort" className="text-sm font-medium">Ordenar</Label>
                  <Select
                    value={filters.sortBy}
                    onValueChange={(value) => onFiltersChange({ ...filters, sortBy: value as SearchFilters['sortBy'] })}
                  >
                    <SelectTrigger id="filter-sort" className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Más recientes</SelectItem>
                      <SelectItem value="rating">Mejor calificados</SelectItem>
                      <SelectItem value="name">Nombre (A-Z)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Especialidades</Label>
                {filters.specialties.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onFiltersChange({ ...filters, specialties: [] })}
                    className="h-8 text-xs"
                  >
                    Limpiar
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {availableSpecialties.map((specialty) => (
                  <Badge
                    key={specialty}
                    variant={filters.specialties.includes(specialty) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/90 transition-colors"
                    onClick={() => toggleSpecialty(specialty)}
                  >
                    {specialty}
                    {filters.specialties.includes(specialty) && (
                      <X className="ml-1 h-3 w-3" weight="bold" />
                    )}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Días disponibles</Label>
                {filters.availableDays.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onFiltersChange({ ...filters, availableDays: [] })}
                    className="h-8 text-xs"
                  >
                    Limpiar
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {daysOfWeek.map((day) => (
                  <Badge
                    key={day}
                    variant={filters.availableDays.includes(day) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/90 transition-colors"
                    onClick={() => toggleDay(day)}
                  >
                    {day.substring(0, 3)}
                    {filters.availableDays.includes(day) && (
                      <X className="ml-1 h-3 w-3" weight="bold" />
                    )}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
