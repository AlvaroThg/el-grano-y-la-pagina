import { Link } from 'react-router-dom'
import { AREAS } from '@/config/areas'
import { FOTOS } from '@/config/imagenes'
import { Boton } from '@/components/ui/Boton'
import { Fotografia } from '@/components/ui/Fotografia'

export function Inicio() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="border-b border-cafe-claro/25">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-28">
          <div>
            <p className="eyebrow">Cafetería · Librería · Comunidad</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-espresso sm:text-6xl lg:text-7xl">
              Donde el café
              <br />
              <em className="text-laton">se lee</em> despacio
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cafe-claro">
              No servimos mesas: servimos sobremesas. Un salón de 1948 con estanterías hasta el
              techo, granos de altura y un club de lectura que ya va por su temporada catorce.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/menu">
                <Boton>Ver la carta</Boton>
              </Link>
              <Link to="/eventos">
                <Boton variante="contorno">Próximos encuentros</Boton>
              </Link>
            </div>
          </div>

          {/* Ficha decorativa tipo tarjeta de catálogo de biblioteca */}
          <aside className="relative">
            <div className="rotate-[-1.5deg] border border-laton/45 bg-crema p-7 shadow-[10px_10px_0_0_rgba(36,24,17,0.12)]">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-cafe-claro">
                Ficha de catálogo
              </p>
              <div className="filete my-4" aria-hidden>
                ◆
              </div>
              <dl className="space-y-3 font-mono text-xs text-cafe">
                <div className="flex justify-between gap-4 border-b border-dashed border-cafe-claro/30 pb-2">
                  <dt className="text-cafe-claro">Fundación</dt>
                  <dd>1948</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-dashed border-cafe-claro/30 pb-2">
                  <dt className="text-cafe-claro">Volúmenes</dt>
                  <dd>2 480</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-dashed border-cafe-claro/30 pb-2">
                  <dt className="text-cafe-claro">Socios lectores</dt>
                  <dd>316</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cafe-claro">Tazas al día</dt>
                  <dd>≈ 190</dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-cafe-claro/25 pt-4 font-display text-lg italic leading-snug text-espresso">
                «Un libro prestado siempre vuelve con una historia de más.»
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ------------------------------------------------------- El salón */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <Fotografia
          src={FOTOS.salon.src}
          alt={FOTOS.salon.alt}
          proporcion="aspect-[21/9]"
          prioritaria
          pie="El salón, una tarde de jueves · Fotografía de la casa"
        />
      </section>

      {/* -------------------------------------------------- Áreas de gestión */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Sistema de gestión</p>
          <h2 className="mt-3 text-4xl text-espresso">Tres libros de cuentas</h2>
          <p className="mt-4 leading-relaxed text-cafe-claro">
            La administración de la casa se lleva en tres áreas. Cada una permite altas, bajas y
            modificaciones, y todo vive en memoria mientras la sesión esté abierta.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AREAS.map((area) => (
            <Link
              key={area.clave}
              to={area.ruta}
              className="group flex flex-col border border-cafe-claro/30 bg-crema/70 transition-all hover:-translate-y-1 hover:border-laton hover:shadow-[6px_6px_0_0_rgba(185,138,75,0.35)]"
            >
              <Fotografia
                src={FOTOS[area.foto].src}
                alt={FOTOS[area.foto].alt}
                proporcion="aspect-[3/2]"
                className="[&>div]:border-0 [&>div]:border-b [&>div]:border-cafe-claro/25"
              />
              <div className="flex flex-1 flex-col p-7">
                <span aria-hidden className="text-3xl">
                  {area.icono}
                </span>
                <h3 className="mt-4 text-2xl text-espresso">{area.nombre}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cafe-claro">
                  {area.descripcion}
                </p>
                <span className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-laton transition-transform group-hover:translate-x-1">
                  Gestionar →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- Manifiesto */}
      <section className="border-y border-cafe-claro/25 bg-pergamino/35">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <div className="filete" aria-hidden>
            ◆
          </div>
          <blockquote className="mt-8 font-display text-3xl leading-snug text-espresso sm:text-4xl">
            «Aquí nadie te apura la taza. Si terminas el capítulo antes que el café, algo hicimos
            mal.»
          </blockquote>
          <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-cafe-claro">
            Regla de la casa, grabada en la barra
          </p>
        </div>
      </section>
    </>
  )
}
