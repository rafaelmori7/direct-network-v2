import PesquisaClient from './PesquisaClient'

// Página enviada só pelos grupos: não deve aparecer no Google (noindex de propósito)
// e por isso não está no sitemap nem no menu.
export const metadata = {
  title: 'Pesquisa Direct Network — ajude a melhorar',
  description: 'Responda em 2 minutos e ajude a Direct a melhorar as festas e os benefícios.',
  alternates: { canonical: '/pesquisa' },
  robots: { index: false, follow: false },
}

export default function Pesquisa() {
  return <PesquisaClient />
}
