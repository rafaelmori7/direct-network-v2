import Link from 'next/link'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { REVEILLONS_SP } from '../../lib/reveillons-sp'

const TITLE = 'Virada Estaiada 2027 | 20% OFF com o Cupom DIRECT20'
const DESCRIPTION = 'Ingressos e mesas para a Virada Estaiada 2027 com 20% OFF pelo cupom DIRECT20. Open bar, open food e queima de fogos no Varanda Estaiada, 31 de dezembro, a partir das 19h.'
const IMAGE_PATH = '/virada-estaiada-2027.jpg'
const IMAGE_URL = `https://www.directnw.com.br${IMAGE_PATH}`
const PAGE_PATH = '/virada-estaiada-2027'
const PAGE_URL = `https://www.directnw.com.br${PAGE_PATH}`

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    siteName: 'Direct Network',
    url: PAGE_URL,
    images: [{ url: IMAGE_PATH, width: 1200, height: 630, alt: 'Virada Estaiada' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE_PATH],
  },
}

const VENDAS_ABERTAS = true
const LINK_GRUPO_WHATSAPP = 'https://curt.link/grupo-direct' // TODO: trocar pelo link do grupo específico da Virada Estaiada (pendência Rafael)
const LINK_AFILIADO = 'https://cart.ingresse.com/3d4b6ddf-c1ec-4d81-804c-cb89320d6795/tickets?cod=DIRECT20'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Virada Estaiada 2027',
  description: 'Réveillon 2027 no Varanda Estaiada, em São Paulo, com open bar, open food, banda, DJs e queima de fogos à meia-noite.',
  startDate: '2026-12-31T19:00:00-03:00',
  endDate: '2027-01-01T03:00:00-03:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  image: [IMAGE_URL],
  location: {
    '@type': 'Place',
    name: 'Varanda Estaiada',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Dr. Chucri Zaidan, 155',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      postalCode: '04583-110',
      addressCountry: 'BR',
    },
  },
  // offers: pendência — preço ainda não confirmado (declarar preço inexistente
  // gera erro no Search Console); venda já está aberta pelo LINK_AFILIADO acima.
}

function ConversionBlock() {
  if (!VENDAS_ABERTAS) {
    return (
      <div style={{background:'rgba(233,30,140,0.05)',border:'1px solid rgba(233,30,140,0.25)',borderRadius:'var(--radius)',padding:'24px',textAlign:'center'}}>
        <div style={{fontFamily:'var(--font-display)',fontSize:'18px',fontWeight:700,marginBottom:'8px'}}>As vendas abrem em 10 de setembro — com desconto Direct</div>
        <p style={{fontSize:'14px',color:'var(--text-muted)',lineHeight:1.7,marginBottom:'18px',maxWidth:'520px',marginLeft:'auto',marginRight:'auto'}}>
          A pré-venda é o menor valor de toda a temporada e tem quantidade limitada. Entre no nosso grupo e receba o link com desconto assim que a venda abrir.
        </p>
        <a href={LINK_GRUPO_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',background:'var(--pink)',color:'#fff',fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:600,padding:'16px 28px',borderRadius:'8px'}}>
          Quero o link com desconto
        </a>
      </div>
    )
  }

  return (
    <div style={{background:'rgba(233,30,140,0.05)',border:'1px solid rgba(233,30,140,0.25)',borderRadius:'var(--radius)',padding:'24px',textAlign:'center'}}>
      <div style={{fontFamily:'var(--font-display)',fontSize:'18px',fontWeight:700,marginBottom:'8px'}}>20% OFF em ingressos e mesas com o cupom DIRECT20</div>
      <p style={{fontSize:'14px',color:'var(--text-muted)',lineHeight:1.7,marginBottom:'18px',maxWidth:'520px',marginLeft:'auto',marginRight:'auto'}}>
        Compre pelo nosso link e o cupom <strong>DIRECT20</strong> já vem aplicado no ingresso e nas mesas para 4 e 6 pessoas. Também funciona digitando <strong>DIRECT20</strong> no checkout.
      </p>
      <a href={LINK_AFILIADO} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',background:'var(--pink)',color:'#fff',fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:600,padding:'16px 28px',borderRadius:'8px'}}>
        Comprar com desconto
      </a>
    </div>
  )
}

const FICHA = [
  ['Evento', 'Virada Estaiada 2027'],
  ['Data', '31 de dezembro de 2026'],
  ['Horário', 'A partir das 19h'],
  ['Local', 'Varanda Estaiada — Av. Dr. Chucri Zaidan, 155, Vila Cordeiro, São Paulo/SP'],
  ['Open bar', 'Premium, durante toda a festa'],
  ['Open food', 'Premium, incluso'],
  ['Queima de fogos', 'À meia-noite, com vista para a Ponte Estaiada'],
  ['Música', 'Banda, DJs e atrações especiais'],
  ['Ingresso', 'Lote 4: de R$ 650 por R$ 520 com o cupom (+ taxa de serviço de R$ 65)'],
  ['Mesas', 'Para 4 e 6 pessoas, também com 20% OFF'],
  ['Estacionamento', 'Vendido junto no checkout da Ingresse'],
  ['Cupom de desconto', 'DIRECT20 — 20% OFF'],
]

const OUTROS = REVEILLONS_SP.filter(r => r.slug !== 'virada-estaiada-2027')

const FAQ = [
  ['Quando é a Virada Estaiada 2027?', 'Dia 31 de dezembro de 2026, a partir das 19h.'],
  ['Onde é a Virada Estaiada?', 'No Varanda Estaiada, na Av. Dr. Chucri Zaidan, 155, Vila Cordeiro, São Paulo.'],
  ['As vendas já estão abertas?', 'Sim. A venda está no 4º lote, e o preço sobe a cada virada de lote.'],
  ['Quanto custa o ingresso?', 'No 4º lote, o ingresso sai de R$ 650 por R$ 520 com o cupom DIRECT20, mais taxa de serviço de R$ 65. O valor atualizado aparece no checkout.'],
  ['Tem mesa?', 'Sim. Há mesas para 4 e 6 pessoas, também com 20% OFF pelo cupom DIRECT20.'],
  ['Tem estacionamento?', 'Sim. O estacionamento é vendido no mesmo checkout da Ingresse, junto com o ingresso.'],
  ['Tem open bar?', 'Sim, open bar e open food durante toda a festa, além de queima de fogos à meia-noite.'],
  ['Qual é o line-up?', 'A festa tem banda, DJs e atrações especiais.'],
  ['Tem cupom de desconto para a Virada Estaiada?', 'Sim. O cupom DIRECT20 dá 20% OFF no ingresso e nas mesas. Pelo link da Direct ele já vem aplicado, e também funciona digitado no checkout.'],
]

export default function ViradaEstaiada2027Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav />
      <main>
        {/* HERO */}
        <section style={{padding:'56px var(--px) 32px',maxWidth:'800px',margin:'0 auto'}}>
          <div style={{display:'inline-block',fontSize:'11px',fontWeight:600,letterSpacing:'0.14em',textTransform:'uppercase',color:'#C8963C',background:'rgba(200,150,60,0.1)',border:'1px solid rgba(200,150,60,0.3)',padding:'5px 14px',borderRadius:'20px',marginBottom:'20px'}}>
            🎆 Réveillon 2027 — São Paulo
          </div>
          <h1 style={{fontFamily:'var(--font-display)',fontSize:'clamp(28px,5vw,44px)',fontWeight:700,lineHeight:1.15,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            Virada Estaiada 2027: réveillon no Varanda Estaiada, em São Paulo
          </h1>
          <div style={{width:'100%',borderRadius:'12px',overflow:'hidden',border:'1px solid var(--border)',marginBottom:'24px'}}>
            <img src={IMAGE_PATH} alt="Virada Estaiada — réveillon no Varanda Estaiada, em São Paulo" style={{width:'100%',height:'auto',display:'block'}} />
          </div>
          <p style={{fontSize:'16px',color:'var(--text-muted)',lineHeight:1.75,marginBottom:'16px'}}>
            A Virada Estaiada volta em 31 de dezembro de 2026 para receber 2027 do melhor ângulo da cidade, com a Ponte Estaiada de moldura. Open bar, open food, banda, DJs e queima de fogos à meia-noite, a partir das 19h.
          </p>
          <p style={{fontSize:'16px',color:'var(--text-muted)',lineHeight:1.75}}>
            Com o cupom DIRECT20 você garante 20% OFF no ingresso e nas mesas. Abaixo você encontra tudo o que está incluso e como comprar.
          </p>
        </section>

        {/* CONVERSÃO */}
        <section id="ingressos" style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 48px',scrollMarginTop:'90px'}}>
          <ConversionBlock />
        </section>

        {/* FICHA DA FESTA */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px'}}>
          <hr style={{border:'none',borderTop:'1px solid var(--border)',marginBottom:'40px'}} />
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            Ficha da festa
          </h2>
          <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
            {FICHA.map(([label, value]) => (
              <div key={label} style={{display:'flex',alignItems:'center',gap:'12px',padding:'14px 18px',borderBottom:'1px solid var(--border)'}}>
                <div style={{width:'160px',flexShrink:0,fontSize:'12px',color:'var(--text-faint)'}}>{label}</div>
                <div style={{fontSize:'14px',fontWeight:500}}>{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* LOCALIZAÇÃO */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            Onde fica o Varanda Estaiada
          </h2>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'16px'}}>
            O Varanda Estaiada fica na Av. Dr. Chucri Zaidan, 155, na Vila Cordeiro, zona sul de São Paulo, a poucos minutos do Morumbi, Brooklin e Berrini, com acesso pela Marginal Pinheiros.
          </p>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8}}>
            É um dos endereços com a vista mais reconhecível da cidade: a Ponte Octávio Frias de Oliveira fica bem à frente, o que faz da casa um dos pontos mais procurados para ver a virada do ano em São Paulo.
          </p>
        </section>

        {/* PREÇO */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            Quanto custa
          </h2>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'16px'}}>
            A venda está no 4º lote: o ingresso sai de <strong style={{color:'var(--text)'}}>R$ 650 por R$ 520</strong> com o cupom DIRECT20, mais taxa de serviço de R$ 65 e as taxas do meio de pagamento.
          </p>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8}}>
            O preço sobe a cada virada de lote. Comprando pelo link da Direct, o cupom DIRECT20 aplica 20% OFF sobre o lote que estiver aberto, e o valor atualizado aparece no checkout.
          </p>
        </section>

        {/* MESAS */}
        <section id="mesas" style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px',scrollMarginTop:'90px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            Mesas para 4 e 6 pessoas
          </h2>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'24px'}}>
            Vai em grupo? A Virada Estaiada tem mesas para 4 e 6 pessoas, também com 20% OFF pelo cupom DIRECT20. Escolha a mesa no mesmo checkout do ingresso.
          </p>
          <ConversionBlock />
        </section>

        {/* ESTACIONAMENTO */}
        <section id="estacionamento" style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px',scrollMarginTop:'90px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            Estacionamento
          </h2>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8}}>
            O estacionamento é vendido no checkout da Ingresse, junto com o ingresso. Garanta a vaga na mesma compra.
          </p>
        </section>

        {/* O QUE ESTÁ INCLUSO */}
        <section id="incluso" style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px',scrollMarginTop:'90px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            O que está incluso
          </h2>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'16px'}}>
            <strong style={{color:'var(--text)'}}>Open bar.</strong> Bebida liberada durante toda a festa, a partir das 19h.
          </p>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'16px'}}>
            <strong style={{color:'var(--text)'}}>Open food.</strong> Comida inclusa no ingresso, sem consumação à parte.
          </p>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8}}>
            <strong style={{color:'var(--text)'}}>Música e fogos.</strong> Banda, DJs e atrações especiais, com queima de fogos à meia-noite e vista para a Ponte Estaiada.
          </p>
        </section>

        {/* A FESTA */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}}>
            A festa
          </h2>
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8}}>
            A Virada Estaiada não é evento novo. A casa já realizou as edições de 2025 e 2026, e a festa aparece nas listas de réveillon de São Paulo publicadas pela imprensa desde a virada de 2022. É uma das viradas que consolidaram o formato open bar premium com vista para a ponte.
          </p>
        </section>

        {/* FAQ */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'24px'}}>
            Perguntas frequentes
          </h2>
          <div style={{display:'flex',flexDirection:'column',gap:'24px'}}>
            {FAQ.map(([pergunta, resposta]) => (
              <div key={pergunta}>
                <h3 style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:600,marginBottom:'8px'}}>{pergunta}</h3>
                <p style={{fontSize:'14px',color:'var(--text-muted)',lineHeight:1.75}}>{resposta}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OUTROS RÉVEILLONS */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(20px,4vw,24px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'16px'}}>
            Outros Réveillons em São Paulo
          </h2>
          <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
            {OUTROS.map(r => (
              <Link key={r.slug} href={`/${r.slug}`} style={{display:'block',background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'14px 16px'}}>
                <div style={{fontFamily:'var(--font-display)',fontSize:'14px',fontWeight:600,marginBottom:'2px'}}>{r.nome}</div>
                <div style={{fontSize:'12px',color:'var(--text-muted)'}}>{r.local}</div>
              </Link>
            ))}
            <Link href="/reveillon-sao-paulo" style={{fontSize:'13px',fontWeight:600,color:'var(--pink)'}}>Ver guia completo do Réveillon em São Paulo →</Link>
          </div>
        </section>

        {/* ENCERRAMENTO */}
        <section style={{maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 72px'}}>
          <hr style={{border:'none',borderTop:'1px solid var(--border)',marginBottom:'40px'}} />
          <p style={{fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'24px',textAlign:'center'}}>
            O preço sobe a cada virada de lote. Garanta o seu com 20% OFF pelo cupom DIRECT20.
          </p>
          <ConversionBlock />
        </section>
      </main>
      <Footer />
    </>
  )
}
