// Escrita no Contentful (Content Management API) para o cadastro de eventos do
// admin. Só roda no servidor. Precisa de CONTENTFUL_MANAGEMENT_TOKEN (token pessoal
// do Contentful, com acesso ao espaço) além do CONTENTFUL_SPACE_ID de sempre.
// A leitura do site continua pela Content Delivery API (lib/contentful.js); quando
// o evento é publicado, o webhook de sempre chama /api/revalidate.

// Os endereços só mudam em teste local (servidor falso do Contentful).
const API = process.env.CONTENTFUL_MANAGEMENT_API || 'https://api.contentful.com'
const UPLOAD = process.env.CONTENTFUL_UPLOAD_API || 'https://upload.contentful.com'

function config() {
  const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN
  const space = process.env.CONTENTFUL_SPACE_ID
  const env = process.env.CONTENTFUL_ENVIRONMENT || 'master'
  if (!token || !space) throw new Error('Falta CONTENTFUL_MANAGEMENT_TOKEN (ou CONTENTFUL_SPACE_ID) na Vercel.')
  return { token, base: `${API}/spaces/${space}/environments/${env}`, space }
}

async function cma(path, { method = 'GET', body, headers = {} } = {}) {
  const { token, base } = config()
  const res = await fetch(`${base}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/vnd.contentful.management.v1+json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const detalhe = data?.details?.errors?.map(e => `${e.path?.join('.') || ''} ${e.details || e.name || ''}`.trim()).join('; ')
    throw new Error(`Contentful respondeu ${res.status}: ${data?.message || 'erro'}${detalhe ? ` (${detalhe})` : ''}`)
  }
  return data
}

/** Idioma padrão do espaço (os campos são gravados nele). */
export async function localePadrao() {
  const locales = await cma('/locales')
  return locales.items?.find(l => l.default)?.code || 'en-US'
}

/**
 * Campos do tipo "evento" no Contentful: id, nome, tipo e, quando houver,
 * a lista de valores permitidos (ex.: gêneros). O formulário se ajusta a isso.
 */
export async function camposEvento() {
  const ct = await cma('/content_types/evento')
  return (ct.fields || []).map(f => ({
    id: f.id,
    name: f.name,
    type: f.type,
    linkType: f.linkType,
    required: !!f.required,
    opcoes: f.validations?.find(v => Array.isArray(v.in))?.in || null,
  }))
}

/** Envia a imagem (flyer) como Asset publicado e devolve o link para o campo. */
async function criarFlyer(arquivo, locale, titulo) {
  const { token, space } = config()
  const bytes = Buffer.from(await arquivo.arrayBuffer())
  const up = await fetch(`${UPLOAD}/spaces/${space}/uploads`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/octet-stream' },
    body: bytes,
    cache: 'no-store',
  })
  const upload = await up.json()
  if (!up.ok) throw new Error(`Contentful não aceitou a imagem (${up.status}).`)
  const asset = await cma('/assets', {
    method: 'POST',
    body: {
      fields: {
        title: { [locale]: titulo.slice(0, 200) },
        file: { [locale]: { contentType: arquivo.type || 'image/jpeg', fileName: arquivo.name || 'flyer.jpg', uploadFrom: { sys: { type: 'Link', linkType: 'Upload', id: upload.sys.id } } } },
      },
    },
  })
  await cma(`/assets/${asset.sys.id}/files/${locale}/process`, { method: 'PUT', headers: { 'X-Contentful-Version': String(asset.sys.version) } })
  // O processamento é assíncrono: espera a URL aparecer (alguns segundos).
  let atual = asset
  for (let i = 0; i < 15; i++) {
    await new Promise(r => setTimeout(r, 1000))
    atual = await cma(`/assets/${asset.sys.id}`)
    if (atual.fields?.file?.[locale]?.url) break
  }
  await cma(`/assets/${asset.sys.id}/published`, { method: 'PUT', headers: { 'X-Contentful-Version': String(atual.sys.version) } })
  return { sys: { type: 'Link', linkType: 'Asset', id: asset.sys.id } }
}

/**
 * Cria e publica o evento. `valores` usa os ids dos campos do Contentful
 * (nome, slug, data, ...); campos que não existem no tipo são ignorados.
 */
export async function criarEvento(valores, flyer) {
  const [locale, campos] = await Promise.all([localePadrao(), camposEvento()])
  const ids = new Set(campos.map(c => c.id))
  const fields = {}
  for (const [id, valor] of Object.entries(valores)) {
    if (!ids.has(id) || valor === undefined || valor === null || valor === '') continue
    fields[id] = { [locale]: valor }
  }
  if (flyer && ids.has('flyer')) fields.flyer = { [locale]: await criarFlyer(flyer, locale, String(valores.nome || 'Flyer')) }
  const entry = await cma('/entries', { method: 'POST', body: { fields }, headers: { 'X-Contentful-Content-Type': 'evento' } })
  await cma(`/entries/${entry.sys.id}/published`, { method: 'PUT', headers: { 'X-Contentful-Version': String(entry.sys.version) } })
  return { id: entry.sys.id, slug: valores.slug }
}

/** Já existe evento com esse slug? (evita duplicar ao salvar duas vezes) */
export async function slugExiste(slug) {
  const r = await cma(`/entries?content_type=evento&fields.slug=${encodeURIComponent(slug)}&limit=1`)
  return (r.items || []).length > 0
}
