export function PieDePagina() {
  return (
    <footer className="mt-20 border-t border-cafe-claro/25 bg-pergamino/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="eyebrow">La casa</p>
          <p className="mt-3 text-sm leading-relaxed text-cafe-claro">
            Un salón con estanterías hasta el techo, tazas desparejas y la certeza de que un buen
            café dura lo que dura un capítulo.
          </p>
        </div>
        <div>
          <p className="eyebrow">Horarios</p>
          <ul className="mt-3 space-y-1 font-mono text-xs text-cafe-claro">
            <li>Lunes a viernes · 07:30 — 21:00</li>
            <li>Sábados · 08:30 — 23:00</li>
            <li>Domingos · 09:00 — 18:00</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Encuentros</p>
          <ul className="mt-3 space-y-1 font-mono text-xs text-cafe-claro">
            <li>Círculo de lectura · jueves</li>
            <li>Cata a ciegas · último sábado</li>
            <li>Micrófono abierto · viernes</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cafe-claro/20 px-5 py-5">
        <p className="mx-auto max-w-6xl text-center font-mono text-[0.65rem] uppercase tracking-[0.24em] text-cafe-claro/70">
          El Grano y la Página · Sistema de gestión en memoria
        </p>
      </div>
    </footer>
  )
}
