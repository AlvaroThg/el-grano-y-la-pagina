import { useState } from 'react'
import { cn } from '@/lib/cn'

interface FotografiaProps {
  src: string
  alt: string
  /** Texto al pie, en tipografía de máquina de escribir. */
  pie?: string
  /** Clase de proporción de Tailwind, por ejemplo `aspect-[16/9]`. */
  proporcion?: string
  /** La primera imagen visible no debe diferirse: perjudica el tiempo de pintado. */
  prioritaria?: boolean
  className?: string
}

/**
 * Fotografía con tratamiento vintage: marco de latón, viñeta cálida y un leve
 * virado sepia que la integra con la paleta de papel envejecido.
 *
 * Si el archivo no existe, el componente se retira en lugar de dejar el icono
 * de imagen rota. Así la página sigue siendo presentable aunque falte un activo.
 */
export function Fotografia({
  src,
  alt,
  pie,
  proporcion = 'aspect-[16/9]',
  prioritaria = false,
  className,
}: FotografiaProps) {
  const [fallo, setFallo] = useState(false)

  if (fallo) return null

  return (
    <figure className={cn('group', className)}>
      <div className={cn('relative overflow-hidden border border-laton/45 bg-pergamino', proporcion)}>
        <img
          src={src}
          alt={alt}
          loading={prioritaria ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFallo(true)}
          className="size-full object-cover transition-[transform,filter] duration-700 sepia-[0.12] group-hover:scale-[1.02] group-hover:sepia-0"
        />
        {/* Viñeta: asienta la foto sobre el papel en lugar de recortarla en seco. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_18px_rgba(36,24,17,0.22)]"
        />
      </div>
      {pie ? (
        <figcaption className="mt-2.5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cafe-claro">
          {pie}
        </figcaption>
      ) : null}
    </figure>
  )
}
