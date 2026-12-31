'use client'
import { useState } from 'react'
import QRCode from 'qrcode'
import { gerarPix } from '../../lib/pix'

// Cole aqui a URL do app da web do Google Apps Script (termina em /exec).
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzGBBF3CE6QLN_bu0vMIds8o9cO_VURPeEGu8AERsstC0KIlTDFEuwJ32ngn--eOC_LXQ/exec'
const CONTATO_OBRIGATORIO = true
const LINK_CLUB = 'https://www.directclub.com.br'

const ESTILOS = ['Pagode', 'Samba', 'Sertanejo', 'Eletrônica', 'Funk / Trap', 'Rock', 'MPB']
const CASAS = ['Varanda Estaiada', 'Motirô', 'D-Edge', 'Central 1926', 'Galleria', 'Lê Club', 'Mirante Esperia']
const FREQUENCIA = ['Toda semana', '2 a 3 vezes por mês', 'Uma vez por mês', 'Raramente']
const GASTO = ['Até R$ 100', 'R$ 100 a R$ 200', 'R$ 200 a R$ 400', 'Mais de R$ 400']
const CANAIS = ['Grupo do WhatsApp', 'Canal do WhatsApp', 'E-mail', 'Instagram']
const VALORES = [5, 10, 20]

const S = {
  wrap: { maxWidth: 560, margin: '0 auto', padding: '32px 16px 72px' },
  h1: { fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,6vw,36px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 10 },
  p: { fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.6 },
  label: { display: 'block', fontSize: 16, fontWeight: 700, color: '#fff', margin: '32px 0 12px', paddingTop: 22, borderTop: '1px solid #2a2a2a' },
  multi: { whiteSpace: 'nowrap', fontWeight: 400, color: 'var(--text-muted)', fontSize: 13 },
  area: { width: '100%', minHeight: 110, background: '#262626', border: '2px solid var(--pink)', borderRadius: 10, color: '#fff', fontSize: 16, padding: '14px', fontFamily: 'inherit', lineHeight: 1.5, resize: 'vertical' },
  hint: { fontSize: 12, color: 'var(--text-faint)', marginTop: 6 },
  input: { width: '100%', background: '#262626', border: '2px solid #6b6b6b', borderRadius: 10, color: '#fff', fontSize: 16, padding: '14px', fontFamily: 'inherit' },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  btnPink: { display: 'block', width: '100%', textAlign: 'center', background: 'var(--pink)', color: '#fff', fontWeight: 700, fontSize: 16, padding: 15, borderRadius: 10, border: 0, cursor: 'pointer', textDecoration: 'none' },
  card: { background: 'var(--bg2)', border: '1px solid var(--border-hover)', borderRadius: 14, padding: 22, marginTop: 24 },
}

function chip(ativo) {
  return {
    background: ativo ? 'var(--pink)' : '#262626',
    color: '#fff',
    border: '2px solid ' + (ativo ? 'var(--pink)' : '#6b6b6b'),
    borderRadius: 999,
    padding: '10px 16px',
    fontSize: 14,
    cursor: 'pointer',
    fontFamily: 'inherit',
  }
}

function evento(nome, params) {
  try {
    if (typeof window !== 'undefined' && window.gtag) window.gtag('event', nome, params || {})
  } catch (e) {}
}

function Opcoes({ opcoes, valor, onChange, multi }) {
  return (
    <div style={S.chips}>
      {opcoes.map((o) => {
        const ativo = multi ? valor.includes(o) : valor === o
        return (
          <button
            key={o}
            type="button"
            style={chip(ativo)}
            onClick={() =>
              onChange(multi ? (ativo ? valor.filter((x) => x !== o) : [...valor, o]) : o)
            }
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

export default function PesquisaClient() {
  const [etapa, setEtapa] = useState('form')
  const [d, setD] = useState({
    nome: '', email: '', telefone: '', estilos: [], casas: [], festas: '', frequencia: '', gasto: '',
    nps: null, gosta: '', melhorar: '', canal: [], site: '',
  })
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const set = (k) => (v) => setD((x) => ({ ...x, [k]: v }))

  const emailValido = (t) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.trim())
  const telValido = (t) => t.replace(/\D/g, '').length >= 10

  async function enviar() {
    setErro('')
    if (d.site) return // honeypot (robôs)
    if (!d.nome.trim()) {
      setErro('Informe seu primeiro nome.')
      return
    }
    if (CONTATO_OBRIGATORIO && !d.email.trim() && !d.telefone.trim()) {
      setErro('Informe pelo menos o e-mail ou o telefone.')
      return
    }
    if (d.email.trim() && !emailValido(d.email)) {
      setErro('E-mail inválido. Confira e tente de novo.')
      return
    }
    if (d.telefone.trim() && !telValido(d.telefone)) {
      setErro('Telefone inválido. Use DDD + número.')
      return
    }
    if (d.nps === null) {
      setErro('Dê uma nota de 0 a 10 para a Direct.')
      return
    }
    if (!SCRIPT_URL) {
      setErro('A pesquisa ainda não está configurada. Tente novamente mais tarde.')
      return
    }
    setEnviando(true)
    try {
      const origem = new URLSearchParams(window.location.search).get('g') || ''
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...d, site: undefined, contato: [d.email.trim(), d.telefone.trim()].filter(Boolean).join(' | '), origem, enviadoEm: new Date().toISOString() }),
      })
      evento('pesquisa_enviada', { origem })
      setEtapa('obrigado')
      window.scrollTo({ top: 0 })
    } catch (e) {
      setErro('Não foi possível enviar agora. Verifique sua conexão e tente de novo.')
    }
    setEnviando(false)
  }

  if (etapa === 'obrigado') return <Obrigado />

  return (
    <main style={S.wrap}>
      <h1 style={S.h1}>Ajude a Direct a melhorar 💜</h1>
      <p style={S.p}>São cerca de 2 minutos. Suas respostas ajudam a gente a trazer as festas e os benefícios que você realmente quer.</p>

      <label style={S.label}>Seu primeiro nome *</label>
      <input style={S.input} value={d.nome} onChange={(e) => set('nome')(e.target.value)} autoComplete="given-name" />

      <label style={S.label}>Seu e-mail{CONTATO_OBRIGATORIO ? ' *' : ''}</label>
      <input style={S.input} type="email" value={d.email} onChange={(e) => set('email')(e.target.value)} inputMode="email" autoComplete="email" placeholder="nome@email.com" />

      <label style={S.label}>Seu telefone / WhatsApp (com DDD){CONTATO_OBRIGATORIO ? ' *' : ''}</label>
      <input style={S.input} type="tel" value={d.telefone} onChange={(e) => set('telefone')(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" />
      <div style={S.hint}>Preencha pelo menos um dos dois. Usamos para enviar as novidades e ofertas que combinam com você.</div>

      <label style={S.label}>Quais estilos de música você curte? <span style={S.multi}>(uma ou mais)</span></label>
      <Opcoes multi opcoes={ESTILOS} valor={d.estilos} onChange={set('estilos')} />

      <label style={S.label}>Em quais dessas casas você já foi? <span style={S.multi}>(uma ou mais)</span></label>
      <Opcoes multi opcoes={CASAS} valor={d.casas} onChange={set('casas')} />

      <label style={S.label}>Se você lembrar, qual ou quais festas você foi e mais gostou?</label>
      <textarea style={S.area} placeholder="Escreva aqui o nome das festas…" value={d.festas} onChange={(e) => set('festas')(e.target.value)} />

      <label style={S.label}>Com que frequência você sai? <span style={S.multi}>(escolha uma)</span></label>
      <Opcoes opcoes={FREQUENCIA} valor={d.frequencia} onChange={set('frequencia')} />

      <label style={S.label}>Quanto você costuma gastar por noite? <span style={S.multi}>(escolha uma)</span></label>
      <Opcoes opcoes={GASTO} valor={d.gasto} onChange={set('gasto')} />

      <label style={S.label}>De 0 a 10, quanto você indicaria a Direct para um amigo? *</label>
      <div style={S.chips}>
        {Array.from({ length: 11 }, (_, i) => (
          <button key={i} type="button" style={{ ...chip(d.nps === i), minWidth: 46, padding: '10px 0' }} onClick={() => set('nps')(i)}>
            {i}
          </button>
        ))}
      </div>

      <label style={S.label}>O que você mais gosta na Direct?</label>
      <textarea style={S.area} placeholder="Escreva aqui…" value={d.gosta} onChange={(e) => set('gosta')(e.target.value)} />

      <label style={S.label}>O que a gente poderia melhorar?</label>
      <textarea style={S.area} placeholder="Escreva aqui…" value={d.melhorar} onChange={(e) => set('melhorar')(e.target.value)} />

      <label style={S.label}>Como prefere receber as novidades? <span style={S.multi}>(uma ou mais)</span></label>
      <Opcoes multi opcoes={CANAIS} valor={d.canal} onChange={set('canal')} />

      {/* honeypot: invisível para pessoas */}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={d.site} onChange={(e) => set('site')(e.target.value)} style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />

      {erro && <div role="alert" style={{ color: '#ff6b81', fontSize: 14, marginTop: 20 }}>{erro}</div>}

      <button type="button" onClick={enviar} disabled={enviando} style={{ ...S.btnPink, marginTop: 28, opacity: enviando ? 0.6 : 1 }}>
        {enviando ? 'Enviando…' : 'Enviar respostas'}
      </button>
      <div style={{ ...S.hint, textAlign: 'center', marginTop: 12 }}>
        Ao enviar, você aceita que a Direct use suas respostas para melhorar e para enviar novidades e ofertas por WhatsApp ou e-mail.
      </div>
    </main>
  )
}

function Obrigado() {
  const [valor, setValor] = useState(null) // 5 | 10 | 20 | 'outro'
  const [qr, setQr] = useState('')
  const [codigo, setCodigo] = useState('')
  const [copiado, setCopiado] = useState(false)

  async function escolher(v) {
    const cod = gerarPix(v === 'outro' ? 0 : v)
    setValor(v)
    setCodigo(cod)
    setCopiado(false)
    evento('contribuicao_valor', { valor: v })
    try {
      setQr(await QRCode.toDataURL(cod, { margin: 1, width: 240 }))
    } catch (e) {
      setQr('')
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo)
    } catch (e) {
      const ta = document.createElement('textarea')
      ta.value = codigo
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiado(true)
    evento('contribuicao_copiou', { valor })
  }

  return (
    <main style={S.wrap}>
      <h1 style={S.h1}>Obrigado por responder! 💜</h1>
      <p style={S.p}>Quem respondeu a pesquisa tem prioridade no nosso atendimento. Quando precisar de algo, é só avisar nosso time que você respondeu o formulário.</p>

      <div style={S.card}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Quer contribuir com a Direct?</div>
        <p style={{ ...S.p, fontSize: 14, marginBottom: 16 }}>
          A Direct é gratuita para você o ano todo. Se a Direct faz parte dos seus rolês, você pode ajudar a gente a continuar com uma contribuição voluntária de qualquer valor. É totalmente opcional e não muda nada no seu acesso nem na sua prioridade.
        </p>
        <div style={S.chips}>
          {VALORES.map((v) => (
            <button key={v} type="button" style={chip(valor === v)} onClick={() => escolher(v)}>R$ {v}</button>
          ))}
          <button type="button" style={chip(valor === 'outro')} onClick={() => escolher('outro')}>Outro valor</button>
        </div>

        {valor && (
          <div style={{ marginTop: 20, textAlign: 'center' }}>
            {qr && <img src={qr} alt="QR code do Pix para contribuir com a Direct" width={240} height={240} style={{ background: '#fff', borderRadius: 10, padding: 8, maxWidth: '100%', height: 'auto' }} />}
            <button type="button" onClick={copiar} style={{ ...S.btnPink, marginTop: 14 }}>
              {copiado ? 'Código copiado! ✓' : 'Copiar código Pix'}
            </button>
            <p style={{ ...S.hint, lineHeight: 1.5 }}>
              Abra o app do seu banco, escolha Pix → “Pix copia e cola”, cole o código{valor === 'outro' ? ' e digite o valor' : ''} e confirme. No computador, leia o QR code com o celular.
            </p>
            <p style={{ ...S.hint, lineHeight: 1.5 }}>
              O nome que aparece no seu banco é Skin Soluções em Eventos (CNPJ 46.181.529/0001-50), a conta da Direct Network.
            </p>
          </div>
        )}
      </div>

      <div style={S.card}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Quer vantagens o ano todo?</div>
        <p style={{ ...S.p, fontSize: 14, marginBottom: 14 }}>Conheça o Direct Club, o nosso acesso VIP.</p>
        <a href={LINK_CLUB} target="_blank" rel="noopener noreferrer" onClick={() => evento('pesquisa_club_click')} style={{ ...S.btnPink, background: '#C8963C' }}>
          Conhecer o Direct Club
        </a>
      </div>

      <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, textAlign: 'center', marginTop: 36, lineHeight: 1.3 }}>
        Obrigado por fazer parte da Direct. <span style={{ color: 'var(--pink)' }}>Até a próxima festa!</span>
      </p>
    </main>
  )
}
