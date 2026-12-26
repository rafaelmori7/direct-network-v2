import { createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

// Acesso ao cadastro de eventos (/admin/eventos): senha guardada só no servidor
// (ADMIN_PASSWORD na Vercel). O cookie guarda um HMAC da senha, nunca a senha;
// trocar a senha na Vercel desloga todo mundo.

const COOKIE = 'direct_admin'

function assinatura(senha) {
  return createHmac('sha256', senha).update('direct-admin-v1').digest('hex')
}

export function senhaConfigurada() {
  return !!process.env.ADMIN_PASSWORD
}

export function senhaConfere(tentativa) {
  const senha = process.env.ADMIN_PASSWORD
  if (!senha) return false
  const a = Buffer.from(assinatura(senha))
  const b = Buffer.from(assinatura(String(tentativa || '')))
  return a.length === b.length && timingSafeEqual(a, b)
}

export function entrarComoAdmin() {
  cookies().set(COOKIE, assinatura(process.env.ADMIN_PASSWORD), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/admin',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export function ehAdmin() {
  const senha = process.env.ADMIN_PASSWORD
  const valor = cookies().get(COOKIE)?.value
  if (!senha || !valor) return false
  const a = Buffer.from(assinatura(senha))
  const b = Buffer.from(valor)
  return a.length === b.length && timingSafeEqual(a, b)
}
