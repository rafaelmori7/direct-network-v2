import Link from 'next/link'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import GoogleAdsCoupon from '../components/GoogleAdsCoupon'
import { REVEILLONS_SP } from '../../lib/reveillons-sp'

const TITLE = 'Virada Estaiada 2027 | 20% OFF com o Cupom DIRECT20'
const DESCRIPTION = 'Virada Estaiada 2027 com 20% OFF: réveillon open air com vista para a Ponte Estaiada, open bar premium, open food e queima de fogos. Bruninho e Davi, Odds e DJ Will. 31/12 a partir das 19h.'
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
    images: [{ url: IMAGE_PATH, width: 1200, height: 630, alt: 'Virada Estaiada — o maior réveillon de São Paulo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE_PATH],
  },
}

const LINK_GOOGLE_ADS = 'https://cart.ingresse.com/3d4b6ddf-c1ec-4d81-804c-cb89320d6795/tickets?coupon=VIRADA20'
const LINK_PIX = 'https://curt.link/pix-virada'
const LINK_AFILIADO = 'https://cart.ingresse.com/3d4b6ddf-c1ec-4d81-804c-cb89320d6795/tickets?cod=DIRECT20'

const LINEUP = [
  { nome: 'Bruninho e Davi', detalhe: 'BED', img: '/virada-estaiada-2027-bed.jpg' },
  { nome: 'ODDS', detalhe: 'Atração confirmada', img: '/virada-estaiada-2027-odds.jpg' },
  { nome: 'DJ Will', detalhe: '+ Live Sax', img: '/virada-estaiada-2027-dj-will.jpg' },
]

const INCLUSO = [
  ['Open air', 'Festa ao ar livre, com a Ponte Estaiada de cenário para a virada.'],
  ['Open bar premium', 'Gin, vodka e whisky premium, vinhos e espumante a noite toda.'],
  ['Open food', 'Ceia completa e antepastos assinados pela Frimesa.'],
  ['Queima de fogos', 'Contagem regressiva com fogos à meia-noite e vista da ponte.'],
]

const OPEN_BAR = [
  ['Destilados', 'Gin premium, vodka premium, whisky premium e cerveja premium'],
  ['Vinhos', 'Branco, rosé, tinto e espumante'],
  ['Shots', 'Licores e tequilas'],
  ['Softs', 'Água com e sem gás, refrigerantes (normal e zero), tônica (normal e zero) e sucos'],
]

const OPEN_FOOD = [
  ['Antepastos', 'Caponata, sardella, homus, mix de azeitonas, tuile de tapioca com carne seca e coalho, saladas e cuscuz marroquino'],
  ['Quentinhos', 'Brie folhado com mel, coxinhas gourmet (frango, mortadela com queijo e pernil com pimenta biquinho), croquete de bacalhau e folhado de frango com nozes'],
  ['Mesa de frios', 'Salames, copas, mortadela defumada e seleção de queijos, com pães, focaccia e grissinis'],
  ['Ceia', 'Bombom de mignon ao molho de vinho do Porto, mignon suíno com frutas vermelhas, bacalhau com natas, arroz cremoso com linguiça, torteline de brie e nhoque ao molho de queijo azul. Tem opções vegetarianas'],
  ['Sobremesas', 'Cocada cremosa e duo de brigadeiros com doce de leite'],
  ['Lanchinho da madrugada', 'Mini hot dog, mini hambúrguer, snack de porco e lanchinho de pernil'],
]

const MENU_IMGS = [
  ['/virada-estaiada-2027-menu-open-bar.jpg', 'Menu open bar da Virada Estaiada 2027'],
  ['/virada-estaiada-2027-menu-antepastos.jpg', 'Menu food da Virada Estaiada 2027: antepastos, quentinhos e mesa de frios'],
  ['/virada-estaiada-2027-menu-ceia.jpg', 'Menu food da Virada Estaiada 2027: ceia, sobremesas e lanchinho da madrugada'],
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Virada Estaiada 2027',
  description: 'Réveillon 2027 no Varanda Estaiada, em São Paulo, com BED (Bruninho e Davi), ODDS e DJ Will + Live Sax, open bar premium, open food e queima de fogos à meia-noite.',
  startDate: '2026-12-31T19:00:00-03:00',
  endDate: '2027-01-01T03:00:00-03:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  image: [IMAGE_URL],
  performer: [
    { '@type': 'MusicGroup', name: 'BED (Bruninho e Davi)' },
    { '@type': 'MusicGroup', name: 'ODDS' },
    { '@type': 'Person', name: 'DJ Will' },
  ],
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
}

const H2 = {fontFamily:'var(--font-display)',fontSize:'clamp(22px,4vw,28px)',fontWeight:700,letterSpacing:'-0.02em',marginBottom:'20px'}
const P = {fontSize:'15px',color:'var(--text-muted)',lineHeight:1.8}
const SECTION = {maxWidth:'800px',margin:'0 auto',padding:'0 var(--px) 56px',scrollMarginTop:'90px'}

function OffBadge({ size = 'md' }) {
  const big = size === 'lg'
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:'8px',background:'var(--pink)',color:'#fff',fontFamily:'var(--font-display)',fontWeight:700,fontSize:big?'22px':'14px',padding:big?'10px 20px':'6px 14px',borderRadius:'999px',letterSpacing:'-0.01em'}}>
      20% OFF <span style={{fontWeight:500,fontSize:big?'14px':'12px',opacity:0.9}}>cupom DIRECT20</span>
    </span>
  )
}

function PixButton({ full = false }) {
  return (
    <a href={LINK_PIX} target="_blank" rel="noopener noreferrer" style={{display:full?'flex':'inline-flex',alignItems:'center',justifyContent:'center',gap:'8px',width:full?'100%':'auto',maxWidth:full?'380px':'none',margin:full?'0 auto 10px':'0',background:'transparent',color:'#32BCAD',border:'2px solid #32BCAD',fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:700,padding:'14px 24px',borderRadius:'10px'}}>
      Pix sem taxa com 20% de desconto
    </a>
  )
}

function ConversionBlock() {
  return (
    <div style={{background:'rgba(233,30,140,0.05)',border:'1px solid rgba(233,30,140,0.25)',borderRadius:'var(--radius)',padding:'28px 24px',textAlign:'center'}}>
      <div style={{marginBottom:'14px'}}><OffBadge size="lg" /></div>
      <div style={{fontFamily:'var(--font-display)',fontSize:'18px',fontWeight:700,marginBottom:'8px'}}>Ingressos e mesas com 20% OFF</div>
      <p style={{fontSize:'14px',color:'var(--text-muted)',lineHeight:1.7,marginBottom:'18px',maxWidth:'520px',marginLeft:'auto',marginRight:'auto'}}>
        Compre pelo nosso link e o cupom <strong>DIRECT20</strong> já vem aplicado no ingresso e nas mesas para 4 e 6 pessoas. Também funciona digitando <strong>DIRECT20</strong> no checkout.
      </p>
      <a href={LINK_AFILIADO} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',background:'var(--pink)',color:'#fff',fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:600,padding:'16px 28px',borderRadius:'8px'}}>
        Comprar com 20% OFF
      </a>
      <div style={{marginTop:'12px'}}><PixButton /></div>
    </div>
  )
}

function MenuList({ items }) {
  return (
    <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
      {items.map(([titulo, texto]) => (
        <div key={titulo} style={{padding:'16px 18px',borderBottom:'1px solid var(--border)'}}>
          <div style={{fontFamily:'var(--font-display)',fontSize:'13px',fontWeight:700,letterSpacing:'0.06em',textTransform:'uppercase',color:'#C8963C',marginBottom:'6px'}}>{titulo}</div>
          <div style={{fontSize:'14px',color:'var(--text-muted)',lineHeight:1.7}}>{texto}</div>
        </div>
      ))}
    </div>
  )
}

const FICHA = [
  ['Evento', 'Virada Estaiada 2027'],
  ['Data', '31 de dezembro de 2026'],
  ['Horário', 'A partir das 19h'],
  ['Local', 'Varanda Estaiada — Av. Dr. Chucri Zaidan, 155, Vila Cordeiro, São Paulo/SP'],
  ['Line-up', 'BED (Bruninho e Davi), ODDS e DJ Will + Live Sax. Mais atrações divulgadas em breve'],
  ['Open bar', 'Premium: gin, vodka, whisky, cerveja, vinhos, espumante, shots e softs'],
  ['Open food', 'Antepastos, quentinhos, mesa de frios, ceia, sobremesas e lanchinho da madrugada'],
  ['Espaço', 'Open air, com vista para a Ponte Estaiada'],
  ['Queima de fogos', 'À meia-noite, com vista para a Ponte Estaiada'],
  ['Mesas', 'Para 4 e 6 pessoas'],
  ['Estacionamento', 'Vendido junto no checkout da Ingresse'],
  ['Desconto', '20% OFF com o cupom DIRECT20'],
]

const OUTROS = REVEILLONS_SP.filter(r => r.slug !== 'virada-estaiada-2027')

const FAQ = [
  ['Quando é a Virada Estaiada 2027?', 'Dia 31 de dezembro de 2026, a partir das 19h.'],
  ['Onde é a Virada Estaiada?', 'No Varanda Estaiada, na Av. Dr. Chucri Zaidan, 155, Vila Cordeiro, São Paulo.'],
  ['Quem toca na Virada Estaiada 2027?', 'BED (Bruninho e Davi), ODDS e DJ Will com Live Sax. Mais atrações serão divulgadas em breve.'],
  ['Tem cupom de desconto para a Virada Estaiada?', 'Sim. O cupom DIRECT20 dá 20% OFF no ingresso e nas mesas. Pelo link da Direct ele já vem aplicado, e também funciona digitado no checkout.'],
  ['O que tem no open bar?', 'Gin, vodka, whisky e cerveja premium, vinhos branco, rosé e tinto, espumante, licores, tequilas, água, refrigerantes, tônica e sucos.'],
  ['O que tem no open food?', 'Antepastos, quentinhos, mesa de frios, ceia completa com opções vegetarianas, sobremesas e lanchinho da madrugada, com cardápio da Frimesa.'],
  ['Tem mesa?', 'Sim. Há mesas para 4 e 6 pessoas, também com 20% OFF pelo cupom DIRECT20.'],
  ['Tem estacionamento?', 'Sim. O estacionamento é vendido no mesmo checkout da Ingresse, junto com o ingresso.'],
  ['O preço muda?', 'Sim, o valor sobe a cada virada de lote. O preço atualizado, já com o desconto, aparece no checkout.'],
]

export default function ViradaEstaiada2027Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav />
      <main>
        {/* HERO */}
        <section style={{background:'linear-gradient(180deg,#05070f 0%, #0a0a0a 100%)',borderBottom:'1px solid var(--border)',marginBottom:'40px'}}>
          <div style={{maxWidth:'1040px',margin:'0 auto',padding:'24px var(--px) 44px'}}>
            <img src="/virada-estaiada-2027-banner.jpg" alt="Virada Estaiada — o maior réveillon de São Paulo, com vista para a Ponte Estaiada" width="1201" height="737" fetchPriority="high" style={{width:'100%',height:'auto',maxHeight:'440px',objectFit:'cover',objectPosition:'center 45%',display:'block',borderRadius:'14px',border:'1px solid rgba(200,150,60,0.3)',boxShadow:'0 24px 60px rgba(0,0,0,0.55)',marginBottom:'28px'}} />
            <div style={{maxWidth:'640px',margin:'0 auto',textAlign:'center'}}>
              <h1 style={{fontFamily:'var(--font-display)',fontSize:'clamp(24px,4vw,36px)',fontWeight:700,lineHeight:1.15,letterSpacing:'-0.02em',marginBottom:'12px'}}>
                Virada Estaiada 2027: réveillon com <span style={{color:'#C8963C'}}>vista para a Ponte Estaiada</span>
              </h1>
              <div style={{fontSize:'15px',fontWeight:600,color:'var(--text)',marginBottom:'18px',letterSpacing:'0.02em'}}>
                31/12 · a partir das 19h · Varanda Estaiada, SP
              </div>
              <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'8px',marginBottom:'22px'}}>
                {['Open air', 'Vista da Ponte Estaiada', 'Open bar premium', 'Open food', 'Queima de fogos'].map(t => (
                  <span key={t} style={{fontSize:'12px',fontWeight:600,color:'var(--text-muted)',border:'1px solid var(--border)',background:'rgba(255,255,255,0.03)',padding:'6px 12px',borderRadius:'999px'}}>{t}</span>
                ))}
              </div>
              <div style={{marginBottom:'14px'}}><OffBadge size="lg" /></div>
              <a href={LINK_AFILIADO} target="_blank" rel="noopener noreferrer" style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',maxWidth:'380px',margin:'0 auto 10px',background:'var(--pink)',color:'#fff',fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:700,padding:'17px 28px',borderRadius:'10px'}}>
                Comprar com 20% OFF
              </a>
              <PixButton full />
              <div style={{fontSize:'12px',color:'var(--text-faint)'}}>Cupom DIRECT20 já aplicado no link · ingressos e mesas</div>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section style={{...SECTION,paddingBottom:'32px'}}>
          <p style={{...P,fontSize:'16px',marginBottom:'16px'}}>
            Virada ao ar livre, com a Ponte Estaiada de moldura. Open bar premium e open food a noite toda, queima de fogos à meia-noite e trilha de Bruninho e Davi, Odds e DJ Will com Live Sax. 31 de dezembro, a partir das 19h.
          </p>
          <p style={{...P,fontSize:'16px'}}>
            Com o cupom <strong style={{color:'var(--text)'}}>DIRECT20</strong> você garante <strong style={{color:'var(--text)'}}>20% OFF</strong> no ingresso e nas mesas.
          </p>
        </section>

        {/* TUDO INCLUSO */}
        <section id="incluso" style={{...SECTION,paddingBottom:'40px'}}>
          <h2 style={H2}>Tudo incluso no ingresso</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:'10px'}}>
            {INCLUSO.map(([titulo, texto]) => (
              <div key={titulo} style={{background:'var(--bg2)',border:'1px solid rgba(200,150,60,0.3)',borderRadius:'var(--radius)',padding:'16px'}}>
                <div style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:700,color:'#C8963C',marginBottom:'6px'}}>{titulo}</div>
                <div style={{fontSize:'13px',color:'var(--text-muted)',lineHeight:1.6}}>{texto}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CONVERSÃO */}
        <section id="ingressos" style={{...SECTION,paddingBottom:'48px'}}>
          <ConversionBlock />
        </section>

        {/* CARDÁPIO */}
        <section id="cardapio" style={SECTION}>
          <hr style={{border:'none',borderTop:'1px solid var(--border)',marginBottom:'40px'}} />
          <h2 style={H2}>Cardápio do open bar e open food</h2>
          <h3 id="openbar" style={{fontFamily:'var(--font-display)',fontSize:'18px',fontWeight:700,marginBottom:'12px',scrollMarginTop:'90px'}}>Menu open bar</h3>
          <div style={{marginBottom:'28px'}}><MenuList items={OPEN_BAR} /></div>

          <h3 id="openfood" style={{fontFamily:'var(--font-display)',fontSize:'18px',fontWeight:700,marginBottom:'4px',scrollMarginTop:'90px'}}>Menu open food</h3>
          <p style={{fontSize:'13px',color:'var(--text-faint)',marginBottom:'12px'}}>Cardápio by Frimesa</p>
          <div style={{marginBottom:'24px'}}><MenuList items={OPEN_FOOD} /></div>

          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'10px'}}>
            {MENU_IMGS.map(([src, alt]) => (
              <img key={src} src={src} alt={alt} loading="lazy" style={{width:'100%',height:'auto',display:'block',borderRadius:'var(--radius)',border:'1px solid var(--border)'}} />
            ))}
          </div>
        </section>

        {/* LINE-UP */}
        <section id="lineup" style={SECTION}>
          <h2 style={H2}>Line-up</h2>
          <p style={{...P,marginBottom:'20px'}}>A trilha da virada, enquanto o open bar e o open food rolam a noite toda.</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'10px'}}>
            {LINEUP.map(a => (
              <div key={a.nome} style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
                <img src={a.img} alt={`${a.nome} na Virada Estaiada 2027`} loading="lazy" style={{width:'100%',height:'auto',display:'block'}} />
                <div style={{padding:'10px 10px'}}>
                  <div style={{fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:700}}>{a.nome}</div>
                  <div style={{fontSize:'12px',color:'var(--text-muted)'}}>{a.detalhe}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{marginTop:'14px',textAlign:'center',fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:600,color:'#C8963C',background:'rgba(200,150,60,0.08)',border:'1px dashed rgba(200,150,60,0.4)',borderRadius:'var(--radius)',padding:'14px'}}>
            + atrações divulgadas em breve
          </div>
        </section>

        {/* MESAS */}
        <section id="mesas" style={SECTION}>
          <h2 style={H2}>Mesas para 4 e 6 pessoas</h2>
          <p style={{...P,marginBottom:'24px'}}>
            Vai em grupo? A Virada Estaiada tem mesas para 4 e 6 pessoas, também com 20% OFF pelo cupom DIRECT20. Escolha a mesa no mesmo checkout do ingresso.
          </p>
          <ConversionBlock />
        </section>

        {/* FICHA DA FESTA */}
        <section style={SECTION}>
          <h2 style={H2}>Ficha da festa</h2>
          <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'var(--radius)',overflow:'hidden'}}>
            {FICHA.map(([label, value]) => (
              <div key={label} style={{display:'flex',alignItems:'center',gap:'12px',padding:'14px 18px',borderBottom:'1px solid var(--border)'}}>
                <div style={{width:'140px',flexShrink:0,fontSize:'12px',color:'var(--text-faint)'}}>{label}</div>
                <div style={{fontSize:'14px',fontWeight:500}}>{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ESTACIONAMENTO */}
        <section id="estacionamento" style={SECTION}>
          <h2 style={H2}>Estacionamento</h2>
          <p style={P}>
            O estacionamento é vendido no checkout da Ingresse, junto com o ingresso. Garanta a vaga na mesma compra.
          </p>
        </section>

        {/* LOCALIZAÇÃO */}
        <section style={SECTION}>
          <h2 style={H2}>Onde fica o Varanda Estaiada</h2>
          <p style={{...P,marginBottom:'16px'}}>
            O Varanda Estaiada fica na Av. Dr. Chucri Zaidan, 155, na Vila Cordeiro, zona sul de São Paulo, a poucos minutos do Morumbi, Brooklin e Berrini, com acesso pela Marginal Pinheiros.
          </p>
          <p style={P}>
            É um dos endereços com a vista mais reconhecível da cidade: a Ponte Octávio Frias de Oliveira fica bem à frente, o que faz da casa um dos pontos mais procurados para ver a virada do ano em São Paulo.
          </p>
        </section>

        {/* FAQ */}
        <section style={SECTION}>
          <h2 style={{...H2,marginBottom:'24px'}}>Perguntas frequentes</h2>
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
        <section style={SECTION}>
          <h2 style={{...H2,fontSize:'clamp(20px,4vw,24px)',marginBottom:'16px'}}>Outros Réveillons em São Paulo</h2>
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
        <section style={{...SECTION,paddingBottom:'72px'}}>
          <hr style={{border:'none',borderTop:'1px solid var(--border)',marginBottom:'40px'}} />
          <p style={{...P,marginBottom:'24px',textAlign:'center'}}>
            O preço sobe a cada virada de lote. Garanta o seu com 20% OFF pelo cupom DIRECT20.
          </p>
          <ConversionBlock />
        </section>
      </main>
      <Footer />
      <GoogleAdsCoupon storageKey="gads-virada-estaiada" fromCode="DIRECT20" toCode="VIRADA20" linkMatch="3d4b6ddf-c1ec-4d81-804c-cb89320d6795" toHref={LINK_GOOGLE_ADS} />
    </>
  )
}
