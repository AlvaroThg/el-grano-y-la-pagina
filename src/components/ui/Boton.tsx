import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variante = 'principal' | 'contorno' | 'fantasma' | 'peligro'
type Tamano = 'sm' | 'md'

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  tamano?: Tamano
  children: ReactNode
}

const VARIANTES: Record<Variante, string> = {
  principal:
    'bg-espresso text-crema border-espresso hover:bg-cafe hover:border-cafe shadow-[3px_3px_0_0_var(--color-laton)]',
  contorno:
    'bg-transparent text-espresso border-cafe-claro/50 hover:border-espresso hover:bg-pergamino/60',
  fantasma: 'bg-transparent text-cafe-claro border-transparent hover:text-espresso hover:bg-pergamino/60',
  peligro: 'bg-transparent text-burdeos border-burdeos/40 hover:bg-burdeos hover:text-crema hover:border-burdeos',
}

const TAMANOS: Record<Tamano, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
}

export function Boton({
  variante = 'principal',
  tamano = 'md',
  className,
  children,
  ...props
}: BotonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 border font-mono uppercase tracking-[0.14em]',
        'transition-all duration-150 active:translate-y-px',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laton',
        'disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none',
        VARIANTES[variante],
        TAMANOS[tamano],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
