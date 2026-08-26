# Fotografías de la casa

Los archivos de esta carpeta se sirven tal cual desde la raíz del sitio, sin pasar
por el empaquetador. Las rutas están centralizadas en `src/config/imagenes.ts`.

## Archivos esperados

| Archivo | Qué muestra | Dónde aparece |
|---|---|---|
| `salon.jpg` | El salón con estanterías, sillones y el cartel de la regla de la casa | Banda de la portada, tarjeta de Biblioteca, cabecera del acervo |
| `sala-eventos.jpg` | La sala de encuentros con sillas frente al atril | Tarjeta de Eventos y cabecera de la agenda |
| `pizarra-menu.jpg` | La carta impresa junto a la tetera, el capuchino y la tarta | Tarjeta de Menú y cabecera de la carta |

Los nombres deben coincidir exactamente. Si un archivo falta, el componente
`Fotografia` se retira solo en lugar de mostrar una imagen rota, así que la página
sigue siendo presentable aunque el activo no esté.

## Recomendaciones

- Formato `.jpg` con calidad 80–85, o `.webp` si prefieres (ajusta la extensión en
  `src/config/imagenes.ts`).
- Ancho de 1600 px es suficiente: la banda más grande de la portada se muestra a
  1152 px como máximo.
- Mantén el peso por debajo de 300 kB por imagen para no castigar la carga.
