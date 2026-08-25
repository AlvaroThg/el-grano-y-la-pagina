import { Link } from 'react-router-dom'
import { Boton } from '@/components/ui/Boton'

export function NoEncontrada() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-32 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-6xl text-espresso">Página descatalogada</h1>
      <p className="mt-5 leading-relaxed text-cafe-claro">
        Buscamos en los tres estantes y detrás de la barra, pero esta página no figura en el
        catálogo. Quizá alguien se la llevó prestada.
      </p>
      <Link to="/" className="mt-9">
        <Boton>Volver al salón</Boton>
      </Link>
    </div>
  )
}
