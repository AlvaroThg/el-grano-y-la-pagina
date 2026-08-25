import { useId } from 'react'
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { cn } from '@/lib/cn'

const BASE_CONTROL = cn(
  'w-full border border-cafe-claro/40 bg-crema px-3 py-2 font-body text-sm text-espresso',
  'placeholder:text-cafe-claro/50',
  'focus:border-laton focus:outline-none focus:ring-2 focus:ring-laton/30',
  'disabled:opacity-50',
)

const CONTROL_CON_ERROR = 'border-burdeos focus:border-burdeos focus:ring-burdeos/25'

interface EnvolturaProps {
  id: string
  etiqueta: string
  error?: string
  ayuda?: string
  children: ReactNode
}

function Envoltura({ id, etiqueta, error, ayuda, children }: EnvolturaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="eyebrow">
        {etiqueta}
      </label>
      {children}
      {error ? (
        <p className="font-mono text-[0.7rem] text-burdeos" role="alert">
          {error}
        </p>
      ) : ayuda ? (
        <p className="font-mono text-[0.7rem] text-cafe-claro/70">{ayuda}</p>
      ) : null}
    </div>
  )
}

interface CampoTextoProps extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string
  error?: string
  ayuda?: string
}

export function CampoTexto({ etiqueta, error, ayuda, className, ...props }: CampoTextoProps) {
  const id = useId()
  return (
    <Envoltura id={id} etiqueta={etiqueta} error={error} ayuda={ayuda}>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={cn(BASE_CONTROL, error && CONTROL_CON_ERROR, className)}
        {...props}
      />
    </Envoltura>
  )
}

interface CampoAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  etiqueta: string
  error?: string
  ayuda?: string
}

export function CampoArea({ etiqueta, error, ayuda, className, ...props }: CampoAreaProps) {
  const id = useId()
  return (
    <Envoltura id={id} etiqueta={etiqueta} error={error} ayuda={ayuda}>
      <textarea
        id={id}
        rows={3}
        aria-invalid={Boolean(error)}
        className={cn(BASE_CONTROL, 'resize-y', error && CONTROL_CON_ERROR, className)}
        {...props}
      />
    </Envoltura>
  )
}

interface CampoSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  etiqueta: string
  opciones: readonly string[]
  error?: string
  ayuda?: string
}

export function CampoSelect({
  etiqueta,
  opciones,
  error,
  ayuda,
  className,
  ...props
}: CampoSelectProps) {
  const id = useId()
  return (
    <Envoltura id={id} etiqueta={etiqueta} error={error} ayuda={ayuda}>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        className={cn(BASE_CONTROL, 'appearance-none pr-8', error && CONTROL_CON_ERROR, className)}
        {...props}
      >
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {opcion}
          </option>
        ))}
      </select>
    </Envoltura>
  )
}

interface CampoInterruptorProps {
  etiqueta: string
  descripcion?: string
  checked: boolean
  onChange: (valor: boolean) => void
}

export function CampoInterruptor({
  etiqueta,
  descripcion,
  checked,
  onChange,
}: CampoInterruptorProps) {
  const id = useId()
  return (
    <div className="flex items-start gap-3 border border-cafe-claro/30 bg-crema/60 px-3 py-2.5">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(evento) => onChange(evento.target.checked)}
        className="mt-0.5 size-4 accent-[var(--color-laton)]"
      />
      <div className="flex flex-col gap-0.5">
        <label htmlFor={id} className="cursor-pointer font-mono text-xs uppercase tracking-[0.14em]">
          {etiqueta}
        </label>
        {descripcion ? (
          <span className="text-xs text-cafe-claro/80">{descripcion}</span>
        ) : null}
      </div>
    </div>
  )
}
