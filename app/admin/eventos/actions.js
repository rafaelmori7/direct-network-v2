'use server'

import { revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { ehAdmin, entrarComoAdmin, senhaConfere } from '../../../lib/admin-auth'
import { camposEvento, criarEvento, slugExiste } from '../../../lib/contentful-cma'
import { extrairEvento } from '../../../lib/importar-evento'

const TIPOS_IMAGEM = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_IMAGEM = 4 * 1024 * 1024

export async function entrar(_prev, formData) {
  if (!senhaConfere(formData.get('senha'))) return { erro: 'Senha incorreta.' }
  entrarComoAdmin()
  redirect('/admin/eventos')
}

function arquivo(formData, nome) {
  const f = formData.get(nome)
  return f && typeof f === 'object' && f.size > 0 ? f : null
}

/** "Preencher com a IA": lê o texto colado ou o print e devolve os campos do formulário. */
export async function preencherComIA(_prev, formData) {
  if (!ehAdmin()) return { erro: 'Sessão expirada. Entre de novo.' }
  if (!process.env.ANTHROPIC_API_KEY) return { erro: 'Falta configurar a chave da IA (ANTHROPIC_API_KEY) na Vercel.' }
  const print = arquivo(formData, 'print')
  let imagem = null
  if (print) {
    if (!TIPOS_IMAGEM.includes(print.type)) return { erro: 'Envie o print em JPG, PNG ou WebP.' }
    if (print.size > MAX_IMAGEM) return { erro: 'O print pode ter até 4 MB.' }
    imagem = { mediaType: print.type, base64: Buffer.from(await print.arrayBuffer()).toString('base64') }
  }
  let generos = null
  try {
    generos = (await camposEvento()).find(c => c.id === 'gnero')?.opcoes || null
  } catch {
    // Sem a chave do Contentful a IA ainda preenche; o gênero fica livre.
  }
  const r = await extrairEvento(String(formData.get('texto') || ''), imagem, generos)
  if (!r.ok) return { erro: r.erro }
  const d = r.dados
  return {
    ok: true,
    nonce: Date.now(),
    valores: {
      nome: d.nome || '',
      data: d.data || '',
      local: d.local || '',
      cidade: d.cidade || 'São Paulo, SP',
      gnero: d.genero || '',
      plataforma: d.plataforma || '',
      precoDe: d.precoDe ? String(d.precoDe).replace('.', ',') : '',
      lineup: (d.lineup || []).join(', '),
      descrio: d.descricao || '',
    },
    observacoes: d.observacoes || '',
  }
}

function slugify(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)
}

/** Converte o que veio do formulário para o tipo de cada campo no Contentful. */
function paraTipo(campo, valor) {
  const v = String(valor ?? '').trim()
  if (!v) return null
  if (campo.type === 'Number' || campo.type === 'Integer') {
    const n = Number(v.replace(/\./g, '').replace(',', '.'))
    return Number.isFinite(n) ? (campo.type === 'Integer' ? Math.round(n) : n) : null
  }
  if (campo.type === 'Date') return /T\d{2}:\d{2}$/.test(v) ? `${v}:00-03:00` : v
  if (campo.type === 'Array') return v.split(',').map(s => s.trim()).filter(Boolean)
  return v
}

/** Publica o evento no Contentful (o webhook atualiza o site em seguida). */
export async function publicarEvento(_prev, formData) {
  if (!ehAdmin()) return { erro: 'Sessão expirada. Entre de novo.' }
  const nome = String(formData.get('nome') || '').trim()
  const data = String(formData.get('data') || '').trim()
  const linkAfiliado = String(formData.get('linkAfiliado') || '').trim()
  const erros = []
  if (!nome) erros.push('Informe o nome do evento.')
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(data)) erros.push('Informe a data e a hora de início.')
  if (!/^https:\/\//.test(linkAfiliado)) erros.push('Informe o link de afiliado (com o cupom), começando com https://')
  if (erros.length) return { erro: erros.join(' ') }

  try {
    const campos = await camposEvento()
    let slug = slugify(`${nome} ${data.slice(0, 10)}`)
    if (await slugExiste(slug)) slug = `${slug}-${Date.now().toString(36).slice(-4)}`
    const valores = { slug }
    for (const c of campos) {
      if (c.id === 'slug' || c.id === 'flyer') continue
      const v = paraTipo(c, formData.get(c.id))
      if (v !== null) valores[c.id] = v
    }
    const flyer = arquivo(formData, 'flyer')
    if (flyer && !TIPOS_IMAGEM.includes(flyer.type)) return { erro: 'O flyer precisa ser JPG, PNG ou WebP.' }
    const faltando = campos.filter(c => c.required && c.id !== 'flyer' && valores[c.id] === undefined).map(c => c.name)
    if (faltando.length) return { erro: `Campos obrigatórios no Contentful: ${faltando.join(', ')}.` }
    await criarEvento(valores, flyer)
    revalidateTag('evento')
    return { ok: true, url: `/eventos/${slug}`, nome }
  } catch (error) {
    return { erro: String(error?.message || error).slice(0, 500) }
  }
}
