import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tono = 'neutro' | 'exito' | 'alerta' | 'apagado'

const TONOS: Record<Tono, string> = {
  neutro: 'border-laton/50 bg-laton/12 text-cafe',
  exito: 'border-salvia/50 bg-salvia/15 text-salvia',
  alerta: 'border-burdeos/40 bg-burdeos/10 text-burdeos',
  apagado: 'border-cafe-claro/30 bg-cafe-claro/8 text-cafe-claro',
}

export function Etiqueta({ tono = 'neutro', children }: { tono?: Tono; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.16em]',
        TONOS[tono],
      )}
    >
      {children}
    </span>
  )
}
