'use client'

import { useEffect } from 'react'

// Troca o cupom padrão pelo cupom exclusivo da campanha do Google Ads,
// só para quem chegou pelo anúncio (gclid, utm_source=google ou origem=google).
// Quem vem do WhatsApp, e-mail ou orgânico continua vendo o cupom padrão.
export default function GoogleAdsCoupon({ storageKey, fromCode, toCode, linkMatch, toHref }) {
  useEffect(() => {
    let fromAds = false
    try {
      const p = new URLSearchParams(window.location.search)
      fromAds = p.has('gclid') || p.has('gbraid') || p.has('wbraid') ||
        p.get('utm_source') === 'google' || p.get('origem') === 'google'
      if (fromAds) sessionStorage.setItem(storageKey, '1')
      else fromAds = sessionStorage.getItem(storageKey) === '1'
    } catch (e) {}
    if (!fromAds) return

    document.querySelectorAll('a[href]').forEach(a => {
      if (a.href.includes(linkMatch)) a.href = toHref
    })

    const root = document.querySelector('main') || document.body
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.includes(fromCode)) nodes.push(walker.currentNode)
    }
    nodes.forEach(n => { n.nodeValue = n.nodeValue.split(fromCode).join(toCode) })
  }, [storageKey, fromCode, toCode, linkMatch, toHref])

  return null
}
