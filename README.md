# ☕ El Grano y la Página

Aplicación web para una **cafetería vintage con comunidad lectora**. Además del sitio público, incluye un **sistema de gestión de información (ABM en memoria)** sobre tres áreas del negocio.

> «Aquí nadie te apura la taza. Si terminas el capítulo antes que el café, algo hicimos mal.»

---

## Tabla de contenidos

- [Concepto](#concepto)
- [Áreas del ABM](#áreas-del-abm)
- [Stack](#stack)
- [Puesta en marcha](#puesta-en-marcha)
- [Arquitectura](#arquitectura)
- [Estructura de carpetas](#estructura-de-carpetas)
- [Flujo de trabajo con Git](#flujo-de-trabajo-con-git)
- [Estado del proyecto](#estado-del-proyecto)

---

## Concepto

*El Grano y la Página* no es solo un lugar donde se come: es un salón de 1948 con estanterías hasta el techo, café de altura y un club de lectura activo. La aplicación refleja esas tres facetas — **lo que se sirve, lo que se lee y lo que se comparte** — y le da a la administración una herramienta para mantenerlas al día.

## Áreas del ABM

El requisito pide al menos dos áreas con altas, bajas y modificaciones. El sistema implementa **tres**, elegidas porque cada una representa una faceta distinta del negocio:

| # | Área | Entidad | Campos principales | Por qué existe |
|---|------|---------|--------------------|----------------|
| 01 | **Menú** | `Producto` | nombre, categoría, descripción, precio, origen, disponible | El corazón comercial: la carta cambia con la temporada y con lo que llega del tostador |
| 02 | **Biblioteca** | `Libro` | título, autor, género, año, estante, estado, notas | La identidad lectora: hay que saber qué ejemplar está en la estantería, cuál prestado y cuál en restauración |
| 03 | **Eventos** | `Evento` | título, tipo, fecha, hora, facilitador, cupo, inscritos, descripción | La comunidad: los círculos de lectura, catas y talleres necesitan agenda y control de cupo |

Las tres áreas comparten el mismo contrato (`Repositorio<T>`) y las mismas operaciones:

- **Alta** — formulario validado que crea el registro con `id` y marcas de tiempo.
- **Baja** — eliminación con confirmación previa.
- **Modificación** — edición sobre el mismo formulario, actualizando `actualizadoEn`.
- **Consulta** — listado con búsqueda y filtros por los campos relevantes de cada área.

> **Persistencia:** los datos viven **en memoria** durante la sesión del navegador. Al recargar la página se vuelve a los datos semilla. Es el comportamiento pedido, y la arquitectura está preparada para cambiarlo sin tocar la interfaz (ver [Arquitectura](#arquitectura)).

## Stack

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| Librería UI | **React 19** | Modelo de componentes maduro y `useSyncExternalStore` para leer del repositorio sin duplicar estado |
| Lenguaje | **TypeScript 5** (modo estricto) | El dominio del negocio queda tipado y verificado en tiempo de compilación |
| Empaquetador | **Vite 7** | Arranque instantáneo en desarrollo y build optimizado |
| Estilos | **TailwindCSS 4** | Sistema de diseño por tokens (`@theme`) sin archivos CSS dispersos |
| Ruteo | **React Router 7** | Navegación declarativa entre el sitio público y las áreas de gestión |

No hay base de datos ni backend **a propósito**: el enunciado pide un ABM en memoria.

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo (http://localhost:5173)
npm run dev

# 3. Compilar para producción
npm run build

# 4. Previsualizar el build
npm run preview
```

Requiere **Node.js 20.19+** (probado con Node 22).

## Arquitectura

El proyecto sigue una **arquitectura por capas con inversión de dependencias**. La regla es simple: las capas de adentro no conocen a las de afuera.

```
┌─────────────────────────────────────────────────────┐
│  ui / features        Páginas, formularios, tablas  │  ← React
├─────────────────────────────────────────────────────┤
│  hooks                useRepositorio()              │  ← puente React ↔ datos
├─────────────────────────────────────────────────────┤
│  data                 RepositorioEnMemoria<T>       │  ← implementación
├─────────────────────────────────────────────────────┤
│  domain               Entidades + validaciones      │  ← TypeScript puro
│                       Repositorio<T> (interfaz)     │
└─────────────────────────────────────────────────────┘
```

**Piezas clave:**

- **`domain/`** — TypeScript puro, sin React ni DOM. Define las entidades (`Producto`, `Libro`, `Evento`), sus reglas de validación y la **interfaz** `Repositorio<T>`. Es la capa que sobreviviría a un cambio de framework.
- **`data/RepositorioEnMemoria.ts`** — implementación genérica del puerto: guarda los registros en un arreglo privado, genera `id` y marcas de tiempo, y **notifica a sus suscriptores** en cada mutación.
- **`hooks/useRepositorio.ts`** — conecta cualquier repositorio con React vía `useSyncExternalStore`, con caché de instantáneas para evitar renders infinitos.
- **`features/`** — un módulo por área del ABM. Todos consumen el mismo hook y los mismos componentes de UI, así que agregar una cuarta área cuesta muy poco.

**Consecuencia práctica:** migrar a una API REST o a `localStorage` significa escribir una nueva clase que implemente `Repositorio<T>` y cambiar una línea en `data/repositorios.ts`. Ni las páginas ni los formularios se enteran.

## Estructura de carpetas

```
src/
├── app/                    # Composición raíz: App y mapa de rutas
├── components/
│   ├── layout/             # Encabezado, pie y marco compartido
│   └── ui/                 # Botón, campos, modal, etiqueta, estados
├── config/
│   └── areas.ts            # Definición de las áreas del ABM (navegación + tablero)
├── data/
│   ├── RepositorioEnMemoria.ts
│   ├── repositorios.ts     # Instancias únicas de cada almacén
│   └── semillas.ts         # Datos de arranque
├── domain/
│   ├── shared/             # Entidad, Repositorio<T>, utilidades de validación
│   ├── menu/producto.ts
│   ├── biblioteca/libro.ts
│   └── eventos/evento.ts
├── features/
│   ├── menu/               # ABM de la carta
│   ├── biblioteca/         # ABM del acervo
│   └── eventos/            # ABM de encuentros
├── hooks/
├── lib/                    # Utilidades de formato y clases
├── pages/                  # Inicio y 404
└── styles/                 # Tokens del sistema de diseño
```

## Flujo de trabajo con Git

El repositorio sigue un flujo **casi Gitflow**:

| Rama | Rol |
|------|-----|
| `main` | Rama principal. Solo recibe versiones estables desde `develop`. |
| `develop` | Rama de integración. Es la base de toda rama de funcionalidad. |
| `feature/xxxx` | Una rama por funcionalidad, nacida de `develop` y fusionada de vuelta a `develop`. |

```
main ────●─────────────────────────────●───────▶
          \                           /
develop ───●──────●──────●──────●────●─────────▶
            \    / \    / \    /
feature/     ●──●   ●──●   ●──●
```

**Convención de ramas de funcionalidad usadas en este proyecto:**

- `feature/abm-menu`
- `feature/abm-biblioteca`
- `feature/abm-eventos`

**Ciclo de trabajo:**

```bash
git checkout develop
git pull origin develop

git checkout -b feature/abm-menu
# ... trabajo y commits ...
git push -u origin feature/abm-menu

git checkout develop
git merge --no-ff feature/abm-menu
git push origin develop
```

Se usa `--no-ff` en las fusiones para que el histórico conserve la forma de cada funcionalidad en lugar de aplanarla.

## Estado del proyecto

- [x] Estructura inicial, arquitectura por capas y sistema de diseño
- [x] Sitio público (inicio, navegación, pie)
- [x] Modelo de dominio y repositorio genérico en memoria
- [x] ABM de Menú — `feature/abm-menu`
- [ ] ABM de Biblioteca — `feature/abm-biblioteca`
- [ ] ABM de Eventos — `feature/abm-eventos`

---

Proyecto académico · Sistemas Inteligentes
