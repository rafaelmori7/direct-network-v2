import { getCortesia } from '../../../lib/contentful'
import { notFound } from 'next/navigation'
import CortesiaSlugClient from './CortesiaSlugClient'
import MarkdownContent from '../../components/MarkdownContent'

export const revalidate = 86400

export async function generateMetadata({ params }) {
  try {
    const cortesia = await getCortesia(params.slug)
    if (!cortesia) return { title: 'Cortesia não encontrada | Direct Network', robots: { index: false, follow: false } }
    const f = cortesia.fields
    const ativo = f.ativo !== false
    const title = ativo
      ? `Cortesia — ${f.nome} | Direct Network`
      : `${f.nome} — Cortesia Encerrada | Direct Network`
    const description = ativo
      ? `Garanta sua cortesia para ${f.nome}${f.local ? ` em ${f.local}` : ''}. Informe seu e-mail e libere o link exclusivo Direct Network.`
      : `As cortesias para ${f.nome} foram encerradas. Veja outras cortesias disponíveis na Direct Network.`
    const url = `https://www.directnw.com.br/cortesia/${params.slug}`
    const imagemUrl = f.imagem?.fields?.file?.url
    const images = imagemUrl
      ? [{ url: `https:${imagemUrl}?w=1200&fm=jpg&q=80`, width: 1200, height: 630, alt: f.nome }]
      : [{ url: '/logo.png', alt: 'Direct Network' }]
    return {
      title,
      description,
      alternates: { canonical: `/cortesia/${params.slug}` },
      openGraph: { title, description, type: 'website', siteName: 'Direct Network', url, images },
      twitter: { card: imagemUrl ? 'summary_large_image' : 'summary', title, description, images: images.map(i => i.url) },
    }
  } catch (e) {
    console.error('generateMetadata cortesia falhou', params.slug, e)
    throw e
  }
}

export default async function CortesiaSlugPage({ params }) {
  let cortesia
  cortesia = await getCortesia(params.slug) // erro do CMS propaga (500, nao cacheado) em vez de virar 404 falso
  if (!cortesia) notFound()

  const f = cortesia.fields
  const imagemUrl = f.imagem?.fields?.file?.url ? `https:${f.imagem.fields.file.url}` : null

  const dados = {
    nome: f.nome || '',
    data: f.data || '',
    horario: f.horrio || '',
    local: f.local || '',
    endereco: f.endereo || '',
    imagemUrl,
    linkCortesia: f.linkCortesia || '',
    appsScriptUrl: f.appsScriptUrl || '',
    linkCortesiaMasc: f.linkCortesiaMasc || '',
    appsScriptUrlMasc: f.appsScriptUrlMasc || '',
    ativo: f.ativo !== false,
    mensagemEncerrada: f.mensagemEncerrada || 'As cortesias para este evento foram encerradas.',
    linkWhatsApp: f.linkWhatsApp || '',
    quiz: Array.isArray(f.quiz)
      ? f.quiz
          .map(entry => entry?.fields)
          .filter(p => p?.pergunta && Array.isArray(p.opcoes) && p.opcoes.length >= 2 && p.respostaCorreta)
          .map(p => ({ pergunta: p.pergunta, opcoes: p.opcoes, resposta: p.respostaCorreta }))
      : [],
  }

  const descricaoNode = f.descricao
    ? <MarkdownContent fontSize={14} lineHeight={1.7}>{f.descricao}</MarkdownContent>
    : null

  return <CortesiaSlugClient cortesia={dados} descricaoNode={descricaoNode} />
}
