import { linkDesistencia, precoBRL } from '../../lib/desistencia'

function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', weekday: 'short', timeZone: 'America/Sao_Paulo' }).replace(/\./g, '')
}

// Seção da home: ingressos de quem desistiu, à venda na Desistência (revenda segura parceira).
export default function RevendaSegura({ eventos }) {
  if (!eventos || eventos.length === 0) return null
  return (
    <section aria-labelledby="revenda-segura" style={{ margin: '0 var(--px) 40px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
        <h2 id="revenda-segura" style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, letterSpacing: '-0.01em' }}>
          Revenda segura: ingressos de quem desistiu
        </h2>
        <a href={linkDesistencia('/')} target="_blank" rel="noopener" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--pink)', whiteSpace: 'nowrap' }}>
          Ver todos →
        </a>
      </div>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px', maxWidth: '640px' }}>
        Esgotou? Na Desistência, parceira da Direct, você compra de quem não vai mais: o pagamento fica protegido até o evento e o
        ingresso chega pelo app oficial da ticketeira. Não é o canal oficial de venda dos eventos; o preço pode estar acima do valor de face.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
        {eventos.map(e => (
          <a key={e.slug} href={e.link} target="_blank" rel="noopener" style={{ display: 'flex', flexDirection: 'column', gap: '6px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 16px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--pink)' }}>{formatarData(e.startsAt)}</span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 600, lineHeight: 1.25 }}>{e.name}</strong>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{e.venue} · {e.city}</span>
            <span style={{ fontSize: '13px', fontWeight: 600, marginTop: 'auto', paddingTop: '6px' }}>
              {e.ticketsForSale > 0 && e.fromPriceCents
                ? <>A partir de {precoBRL(e.fromPriceCents)} <span style={{ fontWeight: 400, color: 'var(--text-faint)' }}>com taxa</span></>
                : <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Avise-me quando aparecer ingresso</span>}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

// Bloco na página de um evento da Direct que também está na Desistência.
export function RevendaSeguraEvento({ evento }) {
  if (!evento) return null
  const temIngresso = evento.ticketsForSale > 0 && evento.fromPriceCents
  return (
    <a href={evento.link} target="_blank" rel="noopener" style={{ display: 'block', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '16px 18px', margin: '20px 0' }}>
      <strong style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
        {temIngresso ? `Esgotou? Tem ingresso de revenda a partir de ${precoBRL(evento.fromPriceCents)}` : 'Esgotou? Peça aviso de revenda segura'}
      </strong>
      <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, display: 'block' }}>
        Na Desistência, parceira da Direct, o pagamento fica protegido até o evento e o ingresso chega pelo app oficial. Revenda entre
        pessoas, não é o canal oficial; o preço pode estar acima do valor de face.
      </span>
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--pink)', display: 'inline-block', marginTop: '8px' }}>Ver na Desistência →</span>
    </a>
  )
}
