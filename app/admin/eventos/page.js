import { ehAdmin, senhaConfigurada } from '../../../lib/admin-auth'
import { camposEvento } from '../../../lib/contentful-cma'
import CadastroEventoClient, { LoginAdmin } from './CadastroEventoClient'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Cadastrar evento | Direct Network', robots: { index: false, follow: false } }

export default async function CadastroEventoPage() {
  if (!senhaConfigurada()) {
    return <Aviso texto="Falta configurar a senha do admin (ADMIN_PASSWORD) na Vercel." />
  }
  if (!ehAdmin()) return <LoginAdmin />

  let generos = null
  let erroContentful = null
  try {
    generos = (await camposEvento()).find(c => c.id === 'gnero')?.opcoes || null
  } catch (error) {
    erroContentful = String(error?.message || error)
  }
  return <CadastroEventoClient generos={generos} erroContentful={erroContentful} iaConfigurada={!!process.env.ANTHROPIC_API_KEY} />
}

function Aviso({ texto }) {
  return (
    <main style={{ maxWidth: '560px', margin: '60px auto', padding: '0 var(--px)' }}>
      <p style={{ color: 'var(--text-muted)' }}>{texto}</p>
    </main>
  )
}
