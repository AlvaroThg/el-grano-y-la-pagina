export interface Cifra {
  etiqueta: string
  valor: string
}

/** Fila de indicadores resumidos, al estilo de una libreta de contabilidad. */
export function PanelDeCifras({ cifras }: { cifras: Cifra[] }) {
  return (
    <dl className="grid grid-cols-2 divide-cafe-claro/25 border border-cafe-claro/30 bg-crema/60 sm:grid-cols-4 sm:divide-x">
      {cifras.map((cifra) => (
        <div key={cifra.etiqueta} className="px-5 py-4">
          <dt className="eyebrow">{cifra.etiqueta}</dt>
          <dd className="mt-1.5 font-display text-2xl text-espresso">{cifra.valor}</dd>
        </div>
      ))}
    </dl>
  )
}
