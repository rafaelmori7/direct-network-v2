// Eventos à venda na Desistência (revenda segura de ingressos, desistencia.com.br),
// lidos do feed público dela. Aparecem na seção "Revenda segura" da home e,
// quando o mesmo evento está nos dois sites, na página do evento.
// O link leva o apelido de parceiro da Direct (?ref=), para as vendas contarem
// como indicação da Direct.

const FEED_URL = process.env.DESISTENCIA_FEED_URL || 'https://www.desistencia.com.br/api/feed/eventos'
const REF = process.env.DESISTENCIA_REF || 'direct'

// Mesmo intervalo do cache do feed na Desistência: não adianta buscar mais vezes.
const REVALIDATE = 600

export async function getEventosDesistencia() {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: REVALIDATE, tags: ['desistencia'] } })
    if (!res.ok) return []
    const data = await res.json()
    return (data.events || [])
      .filter(e => e.sale === 'ABERTA' || e.sale === 'EM_BREVE')
      .map(e => ({ ...e, link: linkComRef(e.url) }))
  } catch {
    // Desistência fora do ar não pode derrubar a home da Direct.
    return []
  }
}

/** Link para a Desistência com o apelido de parceiro da Direct. */
export function linkDesistencia(path = '/') {
  return linkComRef(new URL(path, FEED_URL).toString())
}

function linkComRef(url) {
  try {
    const u = new URL(url)
    if (REF) u.searchParams.set('ref', REF)
    u.searchParams.set('utm_source', 'directnw')
    u.searchParams.set('utm_medium', 'parceiro')
    return u.toString()
  } catch {
    return url
  }
}

// Para a seção da home: primeiro quem tem ingresso à venda, depois os destaques, depois a data.
export function ordenarParaVitrine(eventos) {
  return [...eventos].sort((a, b) =>
    (b.ticketsForSale > 0) - (a.ticketsForSale > 0) ||
    (a.featuredRank ?? 99) - (b.featuredRank ?? 99) ||
    new Date(a.startsAt) - new Date(b.startsAt))
}

function normalizar(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

const diaSP = iso => new Date(new Date(iso).getTime() - 3 * 3600 * 1000).toISOString().slice(0, 10)

// O mesmo evento nos dois sites: mesmo dia (horário de SP) e nomes parecidos
// (um contém o outro, ou as duas primeiras palavras batem).
export function eventoCorrespondente(eventosDesistencia, nome, dataISO) {
  const alvo = normalizar(nome)
  const dia = diaSP(dataISO)
  return eventosDesistencia.find(e => {
    if (diaSP(e.startsAt) !== dia) return false
    const n = normalizar(e.name)
    if (!n || !alvo) return false
    if (n.includes(alvo) || alvo.includes(n)) return true
    const p1 = n.split(' ').slice(0, 2).join(' ')
    const p2 = alvo.split(' ').slice(0, 2).join(' ')
    return p1.length >= 4 && p1 === p2
  }) || null
}

export function precoBRL(cents) {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: cents % 100 ? 2 : 0 })
}
