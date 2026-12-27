const NOMOR_WA = '6282373183670'

const teksWa = (pesan) => `text=${encodeURIComponent(pesan)}`

export const waMe = (pesan) => `https://wa.me/${NOMOR_WA}?${teksWa(pesan)}`

// wa.me menampilkan halaman perantara di Android dan komputer, jadi keduanya dibuka lewat jalur langsung.
export function linkWa(pesan, { userAgent, maxTouchPoints } = navigator) {
  const kirim = `send?phone=${NOMOR_WA}&${teksWa(pesan)}`

  if (/Instagram|FBAN|FBAV/.test(userAgent)) return waMe(pesan)
  if (/Android/.test(userAgent))
    return `intent://${kirim}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(waMe(pesan))};end`
  // iPad mengaku sebagai Macintosh, tetapi punya layar sentuh.
  if (/iPhone|iPad/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) return waMe(pesan)
  return `https://web.whatsapp.com/${kirim}`
}

// Di HP tautan membuka aplikasi, jadi tidak perlu tab baru yang tertinggal kosong.
export const tabBaru = (url) => (url.startsWith('https://web.') ? '_blank' : undefined)
