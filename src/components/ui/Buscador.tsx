interface BuscadorProps {
  valor: string
  onCambiar: (valor: string) => void
  placeholder?: string
  etiqueta?: string
}

/** Campo de búsqueda con botón de limpieza, usado en las barras de filtros. */
export function Buscador({
  valor,
  onCambiar,
  placeholder = 'Buscar…',
  etiqueta = 'Buscar',
}: BuscadorProps) {
  return (
    <div className="relative flex-1 sm:min-w-64">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-cafe-claro/60"
      >
        ⌕
      </span>
      <input
        type="search"
        value={valor}
        aria-label={etiqueta}
        placeholder={placeholder}
        onChange={(evento) => onCambiar(evento.target.value)}
        className="w-full border border-cafe-claro/40 bg-crema py-2 pr-9 pl-8 font-body text-sm text-espresso placeholder:text-cafe-claro/50 focus:border-laton focus:ring-2 focus:ring-laton/30 focus:outline-none"
      />
      {valor ? (
        <button
          type="button"
          onClick={() => onCambiar('')}
          aria-label="Limpiar búsqueda"
          className="absolute top-1/2 right-2 -translate-y-1/2 px-1 font-mono text-sm text-cafe-claro transition-colors hover:text-burdeos"
        >
          ×
        </button>
      ) : null}
    </div>
  )
}
