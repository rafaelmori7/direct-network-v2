'use client'
import { useFormState, useFormStatus } from 'react-dom'
import { entrar, preencherComIA, publicarEvento } from './actions'

const box = { background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px', marginBottom: '20px' }
const input = { width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', padding: '11px 12px', fontSize: '14px', fontFamily: 'inherit' }
const label = { display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }
const botao = { background: 'var(--pink)', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-display)' }

function Enviar({ texto, enviando }) {
  const { pending } = useFormStatus()
  return <button type="submit" disabled={pending} style={{ ...botao, opacity: pending ? 0.6 : 1 }}>{pending ? enviando : texto}</button>
}

export function LoginAdmin() {
  const [estado, acao] = useFormState(entrar, {})
  return (
    <main style={{ maxWidth: '420px', margin: '60px auto', padding: '0 var(--px)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '16px' }}>Cadastrar evento</h1>
      <form action={acao} style={box}>
        <label style={label} htmlFor="senha">Senha do admin</label>
        <input id="senha" name="senha" type="password" autoComplete="current-password" style={{ ...input, marginBottom: '12px' }} />
        {estado?.erro && <p style={{ color: '#ff6b6b', fontSize: '13px', marginBottom: '10px' }}>{estado.erro}</p>}
        <Enviar texto="Entrar" enviando="Entrando..." />
      </form>
    </main>
  )
}

function Campo({ id, titulo, valores, tipo = 'text', dica, ...props }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={label} htmlFor={id}>{titulo}</label>
      <input id={id} name={id} type={tipo} defaultValue={valores?.[id] ?? ''} style={input} {...props} />
      {dica && <p style={{ fontSize: '12px', color: 'var(--text-faint)', marginTop: '4px' }}>{dica}</p>}
    </div>
  )
}

export default function CadastroEventoClient({ generos, erroContentful, iaConfigurada }) {
  const [ia, acaoIA] = useFormState(preencherComIA, {})
  const [pub, acaoPublicar] = useFormState(publicarEvento, {})
  const v = ia?.ok ? ia.valores : null

  return (
    <main style={{ maxWidth: '720px', margin: '40px auto 80px', padding: '0 var(--px)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', marginBottom: '6px' }}>Cadastrar evento</h1>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
        O evento é criado e publicado no Contentful e aparece no site em seguida.
      </p>
      {erroContentful && (
        <p style={{ ...box, borderColor: '#ff6b6b', color: '#ff6b6b', fontSize: '13px' }}>Contentful: {erroContentful}</p>
      )}

      <form action={acaoIA} style={box}>
        <label style={label} htmlFor="texto">1. Cole o texto da página do evento (ou envie um print)</label>
        <textarea id="texto" name="texto" rows={6} placeholder="Na página do evento na ticketeira: Ctrl+A, Ctrl+C e cole aqui." style={{ ...input, resize: 'vertical', marginBottom: '10px' }} />
        <input name="print" type="file" accept="image/jpeg,image/png,image/webp" style={{ ...input, marginBottom: '12px' }} />
        {ia?.erro && <p style={{ color: '#ff6b6b', fontSize: '13px', marginBottom: '10px' }}>{ia.erro}</p>}
        {!iaConfigurada && <p style={{ color: '#ff6b6b', fontSize: '13px', marginBottom: '10px' }}>Falta configurar a chave da IA (ANTHROPIC_API_KEY) na Vercel.</p>}
        <Enviar texto="Preencher com a IA" enviando="Lendo a página..." />
      </form>

      {ia?.ok && (
        <p style={{ ...box, borderColor: 'rgba(37,211,102,0.4)', fontSize: '13px', color: 'var(--text-muted)' }}>
          Preenchido pela IA. Confira tudo e coloque o <b>link de afiliado com o cupom</b> antes de publicar.{ia.observacoes ? ` Atenção: ${ia.observacoes}` : ''}
        </p>
      )}

      {pub?.ok ? (
        <div style={{ ...box, borderColor: 'rgba(37,211,102,0.4)' }}>
          <strong style={{ display: 'block', marginBottom: '6px' }}>Evento publicado: {pub.nome}</strong>
          <a href={pub.url} style={{ color: 'var(--pink)', fontWeight: 600 }}>Ver no site →</a>
          <span style={{ fontSize: '12px', color: 'var(--text-faint)', display: 'block', marginTop: '6px' }}>Pode levar alguns segundos até aparecer na agenda.</span>
        </div>
      ) : (
        // key: um formulário novo a cada preenchimento da IA, para os campos pegarem os valores.
        <form key={ia?.nonce || 'vazio'} action={acaoPublicar} style={box}>
          <div style={{ ...label, marginBottom: '14px' }}>2. Confira e publique</div>
          <Campo id="nome" titulo="Nome do evento" valores={v} required />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0 14px' }}>
            <Campo id="data" titulo="Início (horário de Brasília)" tipo="datetime-local" valores={v} required />
            <Campo id="plataforma" titulo="Ticketeira" valores={v} placeholder="Sympla, Ingresse, Ticketmaster..." />
            <Campo id="local" titulo="Local" valores={v} />
            <Campo id="cidade" titulo="Cidade" valores={v} />
          </div>
          <div style={{ marginBottom: '14px' }}>
            <label style={label} htmlFor="gnero">Gênero</label>
            {generos ? (
              <select id="gnero" name="gnero" defaultValue={v?.gnero || ''} style={input}>
                <option value="">Escolha</option>
                {generos.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            ) : (
              <input id="gnero" name="gnero" defaultValue={v?.gnero || ''} style={input} placeholder="Eletrônica, Pagode, Sertanejo..." />
            )}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0 14px' }}>
            <Campo id="precoDe" titulo="Ingressos a partir de (R$)" valores={v} inputMode="decimal" />
            <Campo id="linkAfiliado" titulo="Link de afiliado (com o cupom)" tipo="url" valores={v} required placeholder="https://..." />
          </div>
          <Campo id="linkPix" titulo="Link do Pix sem taxa (opcional)" tipo="url" valores={v} placeholder="https://..." />
          <Campo id="lineup" titulo="Line-up (separado por vírgula)" valores={v} />
          <div style={{ marginBottom: '14px' }}>
            <label style={label} htmlFor="descrio">Descrição (markdown)</label>
            <textarea id="descrio" name="descrio" rows={8} defaultValue={v?.descrio || ''} style={{ ...input, resize: 'vertical' }} />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={label} htmlFor="flyer">Flyer (imagem do evento)</label>
            <input id="flyer" name="flyer" type="file" accept="image/jpeg,image/png,image/webp" style={input} />
          </div>
          {pub?.erro && <p style={{ color: '#ff6b6b', fontSize: '13px', marginBottom: '10px' }}>{pub.erro}</p>}
          <Enviar texto="Publicar evento" enviando="Publicando no Contentful..." />
        </form>
      )}
    </main>
  )
}
