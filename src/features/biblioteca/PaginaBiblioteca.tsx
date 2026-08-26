import { useMemo, useState } from 'react'
import { Boton } from '@/components/ui/Boton'
import { Buscador } from '@/components/ui/Buscador'
import { DialogoConfirmacion } from '@/components/ui/DialogoConfirmacion'
import { EncabezadoSeccion } from '@/components/ui/EncabezadoSeccion'
import { EstadoVacio } from '@/components/ui/EstadoVacio'
import { Fotografia } from '@/components/ui/Fotografia'
import { Modal } from '@/components/ui/Modal'
import { PanelDeCifras } from '@/components/ui/PanelDeCifras'
import { Encabezados, Tabla } from '@/components/ui/Tabla'
import { FilaLibro } from '@/features/biblioteca/FilaLibro'
import { FormularioLibro } from '@/features/biblioteca/FormularioLibro'
import { FOTOS } from '@/config/imagenes'
import { repositorioLibros } from '@/data/repositorios'
import { ESTADOS_LIBRO, GENEROS_LIBRO } from '@/domain/biblioteca/libro'
import type { BorradorLibro, EstadoLibro, GeneroLibro, Libro } from '@/domain/biblioteca/libro'
import { aBorrador } from '@/domain/shared/entidad'
import { useGestionAbm } from '@/hooks/useGestionAbm'
import { useRepositorio } from '@/hooks/useRepositorio'

const TODOS_GENEROS = 'Todos los géneros'
const TODOS_ESTADOS = 'Todos los estados'

type FiltroGenero = typeof TODOS_GENEROS | GeneroLibro
type FiltroEstado = typeof TODOS_ESTADOS | EstadoLibro

const ORDENES = {
  'Título A-Z': (a: Libro, b: Libro) => a.titulo.localeCompare(b.titulo, 'es'),
  'Autor A-Z': (a: Libro, b: Libro) => a.autor.localeCompare(b.autor, 'es'),
  'Edición reciente': (a: Libro, b: Libro) => b.anio - a.anio,
  'Edición antigua': (a: Libro, b: Libro) => a.anio - b.anio,
} as const

type ClaveOrden = keyof typeof ORDENES

const COLUMNAS = ['Ejemplar', 'Género', 'Año', 'Estante', 'Estado', 'Acciones']

/** ABM del acervo: alta, baja, modificación y consulta de los ejemplares. */
export function PaginaBiblioteca() {
  const { items: libros, crear, actualizar, eliminar } = useRepositorio(repositorioLibros)
  const gestion = useGestionAbm<Libro>()

  const [busqueda, setBusqueda] = useState('')
  const [genero, setGenero] = useState<FiltroGenero>(TODOS_GENEROS)
  const [estado, setEstado] = useState<FiltroEstado>(TODOS_ESTADOS)
  const [orden, setOrden] = useState<ClaveOrden>('Título A-Z')

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()

    const filtrados = libros.filter((libro) => {
      if (genero !== TODOS_GENEROS && libro.genero !== genero) return false
      if (estado !== TODOS_ESTADOS && libro.estado !== estado) return false
      if (!termino) return true

      return [libro.titulo, libro.autor, libro.estante, libro.notas]
        .join(' ')
        .toLowerCase()
        .includes(termino)
    })

    // `toSorted` evitaría la copia, pero mantenemos compatibilidad amplia.
    return [...filtrados].sort(ORDENES[orden])
  }, [busqueda, estado, genero, libros, orden])

  const cifras = useMemo(() => {
    const contar = (valor: EstadoLibro) => libros.filter((libro) => libro.estado === valor).length

    return [
      { etiqueta: 'Ejemplares', valor: String(libros.length) },
      { etiqueta: 'Disponibles', valor: String(contar('Disponible')) },
      { etiqueta: 'Prestados', valor: String(contar('Prestado')) },
      { etiqueta: 'En restauración', valor: String(contar('En restauración')) },
    ]
  }, [libros])

  const guardar = (borrador: BorradorLibro) => {
    if (gestion.enEdicion) {
      actualizar(gestion.enEdicion.id, borrador)
    } else {
      crear(borrador)
    }
    gestion.cerrarFormulario()
  }

  /** Préstamo o devolución sin abrir el formulario completo. */
  const mover = (libro: Libro, siguiente: EstadoLibro) => actualizar(libro.id, { estado: siguiente })

  const hayFiltrosActivos =
    Boolean(busqueda.trim()) || genero !== TODOS_GENEROS || estado !== TODOS_ESTADOS

  const limpiarFiltros = () => {
    setBusqueda('')
    setGenero(TODOS_GENEROS)
    setEstado(TODOS_ESTADOS)
  }

  const claseSelect =
    'border border-cafe-claro/40 bg-crema px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-espresso focus:border-laton focus:ring-2 focus:ring-laton/30 focus:outline-none'

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <EncabezadoSeccion
        eyebrow="Área de gestión · 02"
        titulo="El acervo"
        descripcion="Los ejemplares que la casa presta a su comunidad lectora, con autor, estante y estado de préstamo."
        acciones={<Boton onClick={gestion.abrirAlta}>+ Nuevo ejemplar</Boton>}
      />

      <Fotografia
        src={FOTOS.salon.src}
        alt={FOTOS.salon.alt}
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
          placeholder="Buscar por título, autor, estante o notas…"
          etiqueta="Buscar en el acervo"
        />

        <select
          value={genero}
          aria-label="Filtrar por género"
          onChange={(evento) => setGenero(evento.target.value as FiltroGenero)}
          className={claseSelect}
        >
          {[TODOS_GENEROS, ...GENEROS_LIBRO].map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>

        <select
          value={estado}
          aria-label="Filtrar por estado"
          onChange={(evento) => setEstado(evento.target.value as FiltroEstado)}
          className={claseSelect}
        >
          {[TODOS_ESTADOS, ...ESTADOS_LIBRO].map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>

        <select
          value={orden}
          aria-label="Ordenar el listado"
          onChange={(evento) => setOrden(evento.target.value as ClaveOrden)}
          className={claseSelect}
        >
          {Object.keys(ORDENES).map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>

        {hayFiltrosActivos ? (
          <Boton tamano="sm" variante="fantasma" onClick={limpiarFiltros}>
            Limpiar filtros
          </Boton>
        ) : null}
      </div>

      <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cafe-claro/70">
        Mostrando {visibles.length} de {libros.length} ejemplares
      </p>

      {/* -------------------------------------------------------- Listado */}
      <div className="mt-6">
        {visibles.length === 0 ? (
          <EstadoVacio
            titulo={libros.length === 0 ? 'El acervo está vacío' : 'Sin coincidencias'}
            mensaje={
              libros.length === 0
                ? 'Todavía no hay ningún ejemplar registrado. Empieza catalogando el primer libro de la casa.'
                : 'Ningún ejemplar coincide con la búsqueda o los filtros aplicados. Prueba con otros términos.'
            }
            accion={
              libros.length === 0 ? (
                <Boton onClick={gestion.abrirAlta}>+ Nuevo ejemplar</Boton>
              ) : (
                <Boton variante="contorno" onClick={limpiarFiltros}>
                  Limpiar filtros
                </Boton>
              )
            }
          />
        ) : (
          <Tabla etiqueta="Ejemplares del acervo">
            <Encabezados columnas={COLUMNAS} />
            <tbody>
              {visibles.map((libro) => (
                <FilaLibro
                  key={libro.id}
                  libro={libro}
                  onEditar={gestion.abrirEdicion}
                  onEliminar={gestion.pedirBaja}
                  onMover={mover}
                />
              ))}
            </tbody>
          </Tabla>
        )}
      </div>

      {/* ------------------------------------------------ Alta / modificación */}
      <Modal
        abierto={gestion.formularioAbierto}
        titulo={gestion.enEdicion ? 'Modificar ejemplar' : 'Nuevo ejemplar'}
        subtitulo={
          gestion.enEdicion
            ? `Editando «${gestion.enEdicion.titulo}»`
            : 'Los campos marcados se validan antes de guardar.'
        }
        onCerrar={gestion.cerrarFormulario}
      >
        {/* La `key` remonta el formulario al cambiar de registro y recarga sus valores. */}
        <FormularioLibro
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
        mensaje="Vas a retirar este ejemplar del acervo. Desaparecerá del catálogo y de las cifras del área."
        detalle={
          gestion.pendienteDeBaja
            ? `${gestion.pendienteDeBaja.titulo} — ${gestion.pendienteDeBaja.autor}`
            : undefined
        }
        textoConfirmar="Dar de baja"
        onCancelar={gestion.cancelarBaja}
        onConfirmar={() => gestion.confirmarBaja(eliminar)}
      />
    </div>
  )
}
