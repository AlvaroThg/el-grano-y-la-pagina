/** Une clases condicionales sin arrastrar una dependencia extra. */
export const cn = (...clases: Array<string | false | null | undefined>): string =>
  clases.filter(Boolean).join(' ')
