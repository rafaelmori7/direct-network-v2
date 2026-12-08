import { getTodosEventos, getTodasListas, getTodasCortesias } from '../lib/contentful'

export const revalidate = 86400

function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default async function sitemap() {
  const baseUrl = 'https://www.directnw.com.br'
  const agora = new Date()

  let eventos = []
  let listas = []
  let cortesias = []
  try { eventos = await getTodosEventos() } catch {}
  try { listas = await getTodasListas() } catch {}
  try { cortesias = await getTodasCortesias() } catch {}

  const generoUrls = Array.from(
    new Set([...eventos, ...listas].map(i => slugify(i.fields.gnero)).filter(Boolean))
  ).map(genero => ({
    url: `${baseUrl}/festas/${genero}`,
    lastModified: agora,
    changeFrequency: 'daily',
    priority: 0.6,
  }))

  const eventoUrls = eventos.map(e => {
    const passou = new Date(e.fields.data) < agora
    return {
      url: `${baseUrl}/eventos/${e.fields.slug}`,
      lastModified: new Date(e.sys.updatedAt),
      changeFrequency: passou ? 'yearly' : 'weekly',
      priority: passou ? 0.3 : 0.8,
    }
  })

  const listaUrls = listas.map(l => {
    const passou = new Date(l.fields.data) < agora
    return {
      url: `${baseUrl}/listas/${l.fields.slug}`,
      lastModified: new Date(l.sys.updatedAt),
      changeFrequency: passou ? 'yearly' : 'weekly',
      priority: passou ? 0.3 : 0.7,
    }
  })

  const cortesiaUrls = cortesias
    .filter(c => c.fields?.slug)
    .map(c => ({
      url: `${baseUrl}/cortesia/${c.fields.slug}`,
      lastModified: new Date(c.sys.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.5,
    }))

  return [
    {
      url: baseUrl,
      lastModified: agora,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/quem-somos`,
      lastModified: agora,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/listas`,
      lastModified: agora,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/carnaval`,
      lastModified: agora,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reveillon-sao-paulo`,
      lastModified: agora,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/virada-estaiada-2027`,
      lastModified: agora,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reveillon-sampa-2027`,
      lastModified: agora,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reveillon-utopic-2027`,
      lastModified: agora,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reveillon-la-nuit-2027`,
      lastModified: agora,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cortesia`,
      lastModified: agora,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/grupo`,
      lastModified: agora,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    ...generoUrls,
    ...eventoUrls,
    ...listaUrls,
    ...cortesiaUrls,
  ]
}
