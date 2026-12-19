// Página /carnaval — edite só o bloco EVENTOS abaixo (datas, links, line-up).

const WHATSAPP = 'https://chat.whatsapp.com/DYcOSP7iF8U3OYgBHpU0tG'

const EVENTOS = [
  {
    nome: 'Odisseia Carnaval',
    datas: '6, 8 e 9 de fevereiro de 2027',
    local: 'Varanda Estaiada',
    endereco: 'Av. Dr. Chucri Zaidan, 155 — Vila Cordeiro, São Paulo/SP',
    rua: 'Av. Dr. Chucri Zaidan, 155',
    flyer: '/carnaval-odisseia.jpg',
    descricao: 'Três dias de carnaval no Varanda Estaiada. Setores: pista e backstage. Limite de 6 ingressos por CPF.',
    lineup: [
      ['Sáb · 06/02', 'Max Styler, Volkoder, Lary Lima, Ragie Ban + surpresa'],
      ['Seg · 08/02', 'Beltran, Cactunes, Kesia, Malive + surpresa'],
      ['Ter · 09/02', 'Mau P, Aline Rocha, D.Marco, Viot'],
    ],
    link: 'https://cart.ingresse.com/f417f095-5b99-4e5b-975c-7211bc6368a1/tickets?cod=DIRECT',
    isoStart: '2027-02-06',
    isoEnd: '2027-02-09',
  },
  {
    nome: 'Carnaval Na Cidade CarnaUOL',
    datas: '7, 8 e 13 de fevereiro de 2027',
    local: 'Centro Esportivo Tietê',
    endereco: 'São Paulo/SP',
    flyer: '/carnaval-cnc.jpg',
    descricao: 'Festival com pop, pagode, axé e eletrônico no mesmo palco, em três dias de festa.',
    lineup: [
      ['Dom · 07/02', 'Ludmilla, Glória Groove, Dennis, Banda Eva'],
      ['Seg · 08/02', 'Vintage Culture, Léo Foguete, Felipe & Rodrigo, Jeito Moleque, Doozie'],
      ['Sáb · 13/02', 'Léo Santana, Bell Marques, Henry Freitas, Syon Trio'],
    ],
    link: 'https://curt.link/cnc-2027',
    isoStart: '2027-02-07',
    isoEnd: '2027-02-13',
  },
]

export const metadata = {
  title: 'Carnaval 2027 em São Paulo — Odisseia e Carnaval Na Cidade | Direct Network',
  description:
    'Odisseia Carnaval (Varanda Estaiada) e Carnaval Na Cidade CarnaUOL: line-up por dia, datas e ingressos com desconto Cupom DIRECT.',
  alternates: { canonical: '/carnaval' },
  openGraph: {
    title: 'Carnaval 2027 em São Paulo — Odisseia e Carnaval Na Cidade',
    description: 'Line-up por dia, datas e ingressos com desconto Cupom DIRECT.',
    type: 'website',
    siteName: 'Direct Network',
    url: 'https://www.directnw.com.br/carnaval',
    images: [{ url: '/carnaval-odisseia.jpg', width: 1080, height: 1350, alt: 'Flyer da Odisseia Carnaval 2027' }],
  },
}

export default function Carnaval() {
  const jsonLd = EVENTOS.map((e) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.nome,
    startDate: e.isoStart,
    endDate: e.isoEnd,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: `https://www.directnw.com.br${e.flyer}`,
    location: {
      '@type': 'Place',
      name: e.local,
      address: { '@type': 'PostalAddress', ...(e.rua && { streetAddress: e.rua }), addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
    },
    organizer: { '@type': 'Organization', name: 'Direct Network', url: 'https://www.directnw.com.br' },
    description: e.descricao,
    offers: { '@type': 'Offer', url: e.link, availability: 'https://schema.org/InStock' },
  }))

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 20px 72px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <p style={{ color: 'var(--pink)', fontWeight: 700, letterSpacing: '0.1em', fontSize: 12, textTransform: 'uppercase', margin: 0 }}>
        Carnaval 2027 · São Paulo
      </p>
      <h1 style={{ fontSize: 'clamp(32px, 6vw, 56px)', lineHeight: 1.05, margin: '10px 0 14px' }}>
        Os carnavais da Direct
      </h1>
      <p style={{ maxWidth: 560, opacity: 0.8, lineHeight: 1.6, margin: '0 0 32px' }}>
        Desconto já aplicado no link. Use o <strong>Cupom DIRECT</strong> e garanta o seu.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        {EVENTOS.map((e, i) => (
          <article
            key={e.nome}
            style={{ border: '1px solid #2a2a2a', borderRadius: 16, overflow: 'hidden', background: '#111', display: 'flex', flexDirection: 'column' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={e.flyer} alt={`Flyer do ${e.nome}: ${e.datas}, ${e.local}, São Paulo`} width={1080} height={1350} {...(i === 0 ? { fetchPriority: 'high' } : { loading: 'lazy' })} style={{ width: '100%', height: 'auto', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block', flexShrink: 0 }} />
            <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              <h2 style={{ margin: 0, fontSize: 24 }}>{e.nome}</h2>
              <div style={{ color: 'var(--pink)', fontWeight: 700 }}>{e.datas}</div>
              <div style={{ fontWeight: 600 }}>{e.local}</div>
              <div style={{ opacity: 0.6, fontSize: 14 }}>{e.endereco}</div>
              <p style={{ opacity: 0.85, lineHeight: 1.55, margin: '4px 0' }}>{e.descricao}</p>
              <div style={{ display: 'grid', gap: 8, margin: '6px 0 14px', flex: 1 }}>
                {e.lineup.map(([dia, nomes]) => (
                  <div key={dia} style={{ fontSize: 14, lineHeight: 1.45 }}>
                    <strong>{dia}</strong>
                    <br />
                    <span style={{ opacity: 0.85 }}>{nomes}</span>
                  </div>
                ))}
              </div>
              <a
                href={e.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', textAlign: 'center', background: 'var(--pink)', color: '#fff', fontWeight: 700, padding: 14, borderRadius: 10, textDecoration: 'none' }}
              >
                Ver evento + desconto
              </a>
            </div>
          </article>
        ))}
      </div>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', marginTop: 28, textAlign: 'center', background: '#25D366', color: '#fff', fontWeight: 700, padding: 16, borderRadius: 10, textDecoration: 'none' }}
      >
        Entrar no Grupo WhatsApp
      </a>
    </main>
  )
}
