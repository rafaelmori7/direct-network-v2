// Eventos do Contentful que têm página própria mais completa.
// O mesmo mapa está em next.config.js (redirect permanente) — manter os dois iguais.
export const EVENTO_DESTINOS = {
  'virada-estaiada-reveillon-varanda-estaiada': '/virada-estaiada-2027',
}

export function hrefEvento(slug) {
  return EVENTO_DESTINOS[slug] || `/eventos/${slug}`
}
