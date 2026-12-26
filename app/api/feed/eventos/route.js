import { getEventos } from '../../../../lib/contentful'
import { hrefEvento } from '../../../../lib/evento-destinos'

// Lista pública dos eventos futuros da Direct, para o script do Google Ads que
// cria um grupo de anúncios por evento (mesmo formato do feed da Desistência).
// Usa o mesmo cache de dados de lib/contentful.js: não gasta chamada extra ao Contentful.
export const revalidate = 600

const SITE = 'https://www.directnw.com.br'

export async function GET() {
  let eventos = []
  try {
    eventos = await getEventos()
  } catch {
    eventos = []
  }
  const items = eventos.map(e => {
    const f = e.fields
    return {
      slug: f.slug,
      url: `${SITE}${hrefEvento(f.slug)}`,
      name: f.nome,
      startsAt: f.data,
      venue: f.local || '',
      city: f.cidade || '',
      category: f.gnero || '',
      ticketPlatform: f.plataforma || '',
      imageUrl: f.flyer?.fields?.file?.url ? `https:${f.flyer.fields.file.url}` : null,
      sale: 'ABERTA',
      fromPriceCents: f.precoDe ? Math.round(Number(f.precoDe) * 100) : null,
    }
  })
  return Response.json({ site: SITE, generatedAt: new Date().toISOString(), events: items }, {
    headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=600' },
  })
}
