// Gera o "Pix copia e cola" (BR Code estático) no navegador. Sem API, sem taxa.
const CHAVE_PIX = '46181529000150' // CNPJ da conta da Direct (Skin Soluções em Eventos)
const NOME = 'SKIN SOLUCOES EM EVENTOS' // máx. 25 caracteres, sem acento
const CIDADE = 'SAO PAULO' // máx. 15 caracteres, sem acento

function campo(id, valor) {
  return id + String(valor.length).padStart(2, '0') + valor
}

function crc16(str) {
  let crc = 0xffff
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

// valor em reais (número). Sem valor => a pessoa digita no app do banco.
export function gerarPix(valor) {
  const conta = campo('00', 'br.gov.bcb.pix') + campo('01', CHAVE_PIX)
  let p =
    campo('00', '01') +
    campo('01', '11') +
    campo('26', conta) +
    campo('52', '0000') +
    campo('53', '986')
  if (valor) p += campo('54', Number(valor).toFixed(2))
  p += campo('58', 'BR') + campo('59', NOME) + campo('60', CIDADE) + campo('62', campo('05', '***'))
  p += '6304'
  return p + crc16(p)
}
