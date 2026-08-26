import { useMemo, useState } from 'react'
import { Boton } from '@/components/ui/Boton'
import { Buscador } from '@/components/ui/Buscador'
import { DialogoConfirmacion } from '@/components/ui/DialogoConfirmacion'
import { EncabezadoSeccion } from '@/components/ui/EncabezadoSeccion'
import { EstadoVacio } from '@/components/ui/EstadoVacio'
import { Fotografia } from '@/components/ui/Fotografia'
import { Modal } from '@/components/ui/Modal'
import { PanelDeCifras } from '@/components/ui/PanelDeCifras'
import { FormularioEvento } from '@/features/eventos/FormularioEvento'
import { TarjetaEvento } from '@/features/eventos/TarjetaEvento'
import { FOTOS } from '@/config/imagenes'
import { repositorioEventos } from '@/data/repositorios'
import {
  hayLugar,
  ocupacion,
  porFechaAscendente,
  TIPOS_EVENTO,
  yaOcurrio,
} from '@/domain/eventos/evento'
import type { BorradorEvento, Evento, TipoEvento } from '@/domain/eventos/evento'
import { aBorrador } from '@/domain/shared/entidad'
import { useGestionAbm } from '@/hooks/useGestionAbm'
import { useRepositorio } from '@/hooks/useRepositorio'
import { cn } from '@/lib/cn'
import { mesYAnio } from '@/lib/formato'

const TODOS_TIPOS = 'Todos los tipos'
type FiltroTipo = typeof TODOS_TIPOS | TipoEvento

/** ABM de la agenda: alta, baja, modificación y consulta de los encuentros. */
export function PaginaEventos() {
  const { items: eventos, crear, actualizar, eliminar } = useRepositorio(repositorioEventos)
  const gestion = useGestionAbm<Evento>()

  const [busqueda, setBusqueda] = useState('')
  const [tipo, setTipo] = useState<FiltroTipo>(TODOS_TIPOS)
  const [soloProximos, setSoloProximos] = useState(false)

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()

    const filtrados = eventos.filter((evento) => {
      if (tipo !== TODOS_TIPOS && evento.tipo !== tipo) return false
      if (soloProximos && yaOcurrio(evento)) return false
      if (!termino) return true

      return [evento.titulo, evento.facilitador, evento.descripcion]
        .join(' ')
        .toLowerCase()
        .includes(termino)
    })

    return [...filtrados].sort(porFechaAscendente)
  }, [busqueda, eventos, soloProximos, tipo])

  /** La agenda se lee por meses; el listado ya viene ordenado por fecha. */
  const porMes = useMemo(() => {
    const grupos: Array<{ mes: string; encuentros: Evento[] }> = []

    for (const evento of visibles) {
      const mes = mesYAnio(evento.fecha)
      const ultimo = grupos.at(-1)

      if (ultimo?.mes === mes) ultimo.encuentros.push(evento)
      else grupos.push({ mes, encuentros: [evento] })
    }

    return grupos
  }, [visibles])

  const cifras = useMemo(() => {
    const proximos = eventos.filter((evento) => !yaOcurrio(evento))
    const inscritos = eventos.reduce((suma, evento) => suma + evento.inscritos, 0)
    const promedio = proximos.length
      ? Math.round(
          proximos.reduce((suma, evento) => suma + ocupacion(evento), 0) / proximos.length,
        )
      : 0

    return [
      { etiqueta: 'Encuentros', valor: String(eventos.length) },
      { etiqueta: 'Próximos', valor: String(proximos.length) },
      { etiqueta: 'Inscritos', valor: String(inscritos) },
      { etiqueta: 'Ocupación media', valor: `${promedio} %` },
    ]
  }, [eventos])

  const guardar = (borrador: BorradorEvento) => {
    if (gestion.enEdicion) {
      actualizar(gestion.enEdicion.id, borrador)
    } else {
      crear(borrador)
    }
    gestion.cerrarFormulario()
  }

  /** Inscripción y liberación de un lugar, respetando el cupo del encuentro. */
  const inscribir = (evento: Evento) => {
    if (!hayLugar(evento)) return
    actualizar(evento.id, { inscritos: evento.inscritos + 1 })
  }

  const liberar = (evento: Evento) => {
    if (evento.inscritos === 0) return
    actualizar(evento.id, { inscritos: evento.inscritos - 1 })
  }

  const hayFiltrosActivos = Boolean(busqueda.trim()) || tipo !== TODOS_TIPOS || soloProximos

  const limpiarFiltros = () => {
    setBusqueda('')
    setTipo(TODOS_TIPOS)
    setSoloProximos(false)
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <EncabezadoSeccion
        eyebrow="Área de gestión · 03"
        titulo="Los encuentros"
        descripcion="Círculos de lectura, catas y talleres: fecha, facilitador, cupo y cuánta gente ya reservó su silla."
        acciones={<Boton onClick={gestion.abrirAlta}>+ Nuevo encuentro</Boton>}
      />

      <Fotografia
        src={FOTOS.salaEventos.src}
        alt={FOTOS.salaEventos.alt}
        proporcion="aspect-[16/5]"
        className="mt-8"
      />

      <div className="mt-8">
        <PanelDeCifras cifras={cifras} />
      </div>

      {/* -------------------------------------------------------- Filtros */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Buscador
          valor={busqueda}
          onCambiar={setBusqueda}
          placeholder="Buscar por título, facilitador o descripción…"
          etiqueta="Buscar en la agenda"
        />

        <select
          value={tipo}
          aria-label="Filtrar por tipo de encuentro"
          onChange={(evento) => setTipo(evento.target.value as FiltroTipo)}
          className="border border-cafe-claro/40 bg-crema px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-espresso focus:border-laton focus:ring-2 focus:ring-laton/30 focus:outline-none"
        >
          {[TODOS_TIPOS, ...TIPOS_EVENTO].map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>

        <button
          type="button"
          aria-pressed={soloProximos}
          onClick={() => setSoloProximos((previo) => !previo)}
          className={cn(
            'border px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors',
            soloProximos
              ? 'border-salvia bg-salvia/15 text-salvia'
              : 'border-cafe-claro/40 text-cafe-claro hover:border-espresso hover:text-espresso',
          )}
        >
          Solo próximos
        </button>

        {hayFiltrosActivos ? (
          <Boton tamano="sm" variante="fantasma" onClick={limpiarFiltros}>
            Limpiar filtros
          </Boton>
        ) : null}
      </div>

      <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cafe-claro/70">
        Mostrando {visibles.length} de {eventos.length} encuentros
      </p>

      {/* --------------------------------------------------------- Agenda */}
      <div className="mt-6">
        {porMes.length === 0 ? (
          <EstadoVacio
            titulo={eventos.length === 0 ? 'La agenda está vacía' : 'Sin coincidencias'}
            mensaje={
              eventos.length === 0
                ? 'Todavía no hay ningún encuentro agendado. Convoca el primer círculo de lectura de la temporada.'
                : 'Ningún encuentro coincide con la búsqueda o los filtros aplicados. Prueba con otros términos.'
            }
            accion={
              eventos.length === 0 ? (
                <Boton onClick={gestion.abrirAlta}>+ Nuevo encuentro</Boton>
              ) : (
                <Boton variante="contorno" onClick={limpiarFiltros}>
                  Limpiar filtros
                </Boton>
              )
            }
          />
        ) : (
          <div className="space-y-10">
            {porMes.map((grupo) => (
              <section key={grupo.mes}>
                <div className="flex items-center gap-4">
                  <h2 className="font-display text-2xl text-espresso first-letter:uppercase">
                    {grupo.mes}
                  </h2>
                  <span aria-hidden className="h-px flex-1 bg-laton/40" />
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-cafe-claro/70">
                    {grupo.encuentros.length}
                  </span>
                </div>
                <div className="mt-4 space-y-4">
                  {grupo.encuentros.map((evento) => (
                    <TarjetaEvento
                      key={evento.id}
                      evento={evento}
                      onEditar={gestion.abrirEdicion}
                      onEliminar={gestion.pedirBaja}
                      onInscribir={inscribir}
                      onLiberar={liberar}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* ------------------------------------------------ Alta / modificación */}
      <Modal
        abierto={gestion.formularioAbierto}
        titulo={gestion.enEdicion ? 'Modificar encuentro' : 'Nuevo encuentro'}
        subtitulo={
          gestion.enEdicion
            ? `Editando «${gestion.enEdicion.titulo}»`
            : 'Los campos marcados se validan antes de guardar.'
        }
        onCerrar={gestion.cerrarFormulario}
      >
        {/* La `key` remonta el formulario al cambiar de registro y recarga sus valores. */}
        <FormularioEvento
          key={gestion.enEdicion?.id ?? 'alta'}
          inicial={gestion.enEdicion ? aBorrador(gestion.enEdicion) : undefined}
          onGuardar={guardar}
          onCancelar={gestion.cerrarFormulario}
        />
      </Modal>

      {/* ------------------------------------------------------------- Baja */}
      <DialogoConfirmacion
        abierto={gestion.pendienteDeBaja !== null}
        titulo="Dar de baja"
        mensaje="Vas a cancelar este encuentro. Desaparecerá de la agenda junto con el registro de sus inscritos."
        detalle={gestion.pendienteDeBaja?.titulo}
        textoConfirmar="Cancelar encuentro"
        onCancelar={gestion.cancelarBaja}
        onConfirmar={() => gestion.confirmarBaja(eliminar)}
      />
    </div>
  )
}
