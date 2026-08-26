import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

interface ModalProps {
  abierto: boolean
  titulo: string
  subtitulo?: string
  onCerrar: () => void
  children: ReactNode
}

const SELECTOR_ENFOCABLES = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Diálogo modal con cierre por Escape, bloqueo del scroll de fondo y foco
 * atrapado: mientras está abierto, el teclado no puede alcanzar los controles
 * que quedan detrás de la superposición.
 */
export function Modal({ abierto, titulo, subtitulo, onCerrar, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!abierto) return

    const panel = panelRef.current
    const enfocadoPrevio = document.activeElement as HTMLElement | null

    /** Solo los controles visibles: los ocultos no deben recibir el tabulador. */
    const enfocables = (): HTMLElement[] =>
      panel
        ? Array.from(panel.querySelectorAll<HTMLElement>(SELECTOR_ENFOCABLES)).filter(
            (elemento) => elemento.offsetParent !== null,
          )
        : []

    // Si un campo ya se autoenfocó, respetamos esa elección del formulario.
    if (panel && !panel.contains(document.activeElement)) {
      const [primero] = enfocables()
      ;(primero ?? panel).focus()
    }

    const alPresionar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        onCerrar()
        return
      }

      if (evento.key !== 'Tab' || !panel) return

      const lista = enfocables()
      if (lista.length === 0) {
        evento.preventDefault()
        panel.focus()
        return
      }

      const primero = lista[0]
      const ultimo = lista[lista.length - 1]
      const activo = document.activeElement
      const fueraDelPanel = !panel.contains(activo)

      // En los extremos el tabulador da la vuelta en lugar de salirse.
      if (evento.shiftKey && (activo === primero || fueraDelPanel)) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && (activo === ultimo || fueraDelPanel)) {
        evento.preventDefault()
        primero.focus()
      }
    }

    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', alPresionar)

    return () => {
      document.body.style.overflow = overflowPrevio
      window.removeEventListener('keydown', alPresionar)
      // Devolvemos el foco a donde estaba para no perder al usuario de teclado.
      enfocadoPrevio?.focus?.()
    }
  }, [abierto, onCerrar])

  if (!abierto) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-espresso/70 px-4 py-10 backdrop-blur-sm"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar()
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="w-full max-w-2xl border border-laton/40 bg-papel shadow-[8px_8px_0_0_rgba(36,24,17,0.35)] focus:outline-none"
      >
        <header className="flex items-start justify-between gap-4 border-b border-cafe-claro/25 bg-pergamino/50 px-6 py-4">
          <div>
            <h2 className="text-2xl text-espresso">{titulo}</h2>
            {subtitulo ? <p className="mt-0.5 text-sm text-cafe-claro">{subtitulo}</p> : null}
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="-mr-1 -mt-1 px-2 pb-1 font-mono text-xl leading-none text-cafe-claro transition-colors hover:text-burdeos"
          >
            ×
          </button>
        </header>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}
