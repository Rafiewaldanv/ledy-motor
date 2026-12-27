import test from 'node:test'
import assert from 'node:assert/strict'
import { linkWa, waMe } from './wa.js'

const PESAN = 'Motor brebet #1 & mogok'
const TEKS = 'text=Motor%20brebet%20%231%20%26%20mogok'
const di = (userAgent, maxTouchPoints = 5) => linkWa(PESAN, { userAgent, maxTouchPoints })

test('Android membuka aplikasi langsung, dengan cadangan wa.me', () => {
  const url = di('Mozilla/5.0 (Linux; Android 14; SM-A145F) Chrome/143.0 Mobile Safari/537.36')
  assert.ok(url.startsWith(`intent://send?phone=6282373183670&${TEKS}#Intent;scheme=whatsapp;`))
  assert.ok(url.endsWith(';end'))
  const cadangan = decodeURIComponent(url.match(/browser_fallback_url=([^;]+)/)[1])
  assert.equal(cadangan, `https://wa.me/6282373183670?${TEKS}`)
})

test('iPhone dan iPad memakai wa.me, yang langsung dibuka aplikasi', () => {
  for (const ua of ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'])
    assert.equal(di(ua), `https://wa.me/6282373183670?${TEKS}`)
})

test('browser di dalam Instagram dan Facebook memakai wa.me', () => {
  for (const app of ['Instagram 350.0', '[FBAN/FB4A;FBAV/480.0]'])
    assert.equal(di(`Mozilla/5.0 (Linux; Android 14; wv) ${app}`), `https://wa.me/6282373183670?${TEKS}`)
})

test('cadangan selalu wa.me', () => {
  assert.equal(waMe(PESAN), `https://wa.me/6282373183670?${TEKS}`)
})

test('komputer langsung ke WhatsApp Web', () => {
  for (const ua of ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'])
    assert.equal(di(ua, 0), `https://web.whatsapp.com/send?phone=6282373183670&${TEKS}`)
})
