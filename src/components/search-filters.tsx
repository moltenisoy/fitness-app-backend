import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MagnifyingGlass, FunnelSimple } from '@phosphor-icons/react'
import type { SearchFilters } from '@/lib/types'

interface SearchFiltersProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
}

const argentineCities = [
  'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata',
  'San Miguel de Tucumán', 'Mar del Plata', 'Salta', 'Santa Fe', 'San Juan'
]

export function SearchFiltersComponent({ filters, onFiltersChange }: SearchFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FunnelSimple weight="fill" />
          Filtros de Búsqueda
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="search-query">
            <MagnifyingGlass className="inline mr-2" />
            Buscar
          </Label>
          <Input
            id="search-query"
            placeholder="Nombre, servicio..."
            value={filters.query}
            onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="filter-type">Tipo</Label>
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
          <Label htmlFor="filter-city">Ciudad</Label>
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

        <div className="space-y-3">
          <Label>
            Rango de Precio (ARS/mes): ${filters.minPrice.toLocaleString()} - ${filters.maxPrice.toLocaleString()}
          </Label>
          <Slider
            value={[filters.minPrice]}
            onValueChange={([value]) => onFiltersChange({ ...filters, minPrice: value })}
            min={0}
            max={50000}
            step={1000}
            className="mb-2"
          />
          <Slider
            value={[filters.maxPrice]}
            onValueChange={([value]) => onFiltersChange({ ...filters, maxPrice: value })}
            min={0}
            max={100000}
            step={1000}
          />
        </div>

        <div className="space-y-3">
          <Label>
            Calificación Mínima: {filters.minRating} {filters.minRating === 1 ? 'estrella' : 'estrellas'}
          </Label>
          <Slider
            value={[filters.minRating]}
            onValueChange={([value]) => onFiltersChange({ ...filters, minRating: value })}
            min={0}
            max={5}
            step={1}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="filter-sort">Ordenar por</Label>
          <Select
            value={filters.sortBy}
            onValueChange={(value) => onFiltersChange({ ...filters, sortBy: value as SearchFilters['sortBy'] })}
          >
            <SelectTrigger id="filter-sort">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Más recientes</SelectItem>
              <SelectItem value="rating">Mejor calificados</SelectItem>
              <SelectItem value="name">Nombre (A-Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
