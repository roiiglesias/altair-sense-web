import test from 'node:test'
import assert from 'node:assert/strict'
import { buildLumenPayload, interpretLumenStatus } from './lumenLead.js'

const base = { name: 'Marta', email: 'm@c.es', message: '[Ubicaciones: 10] Hola', rawMessage: 'Hola', size: '10', timing: 'Q1', company: 'C', phone: '', sector: 'Retail', website: '' }

test('envía el mensaje sin las etiquetas de cualificación y las manda aparte', () => {
  const p = buildLumenPayload(base, { lang: 'es', consent: true, consentVersion: 'v2', attribution: { landing: '/contacto' } })
  assert.equal(p.message, 'Hola')
  assert.equal(p.size, '10')
  assert.equal(p.timing, 'Q1')
  assert.deepEqual(p.attribution, { landing: '/contacto' })
  assert.equal(p.consent, true)
  assert.equal(p.consent_version, 'v2')
})

test('sin rawMessage usa el mensaje tal cual (formulario rápido)', () => {
  const p = buildLumenPayload({ name: 'A', email: 'a@b.es', message: 'Hola' }, { lang: 'en', consent: true, consentVersion: 'v2', attribution: {} })
  assert.equal(p.message, 'Hola')
  assert.equal(p.locale, 'en')
})

test('el consentimiento solo cuenta si es exactamente true', () => {
  assert.equal(buildLumenPayload(base, { lang: 'es', consent: 'yes', consentVersion: 'v2', attribution: {} }).consent, false)
})

test('el campo trampa viaja tal cual para que Lumen lo descarte', () => {
  assert.equal(buildLumenPayload({ ...base, website: 'spam' }, { lang: 'es', consent: true, consentVersion: 'v2', attribution: {} }).website, 'spam')
})

test('respuestas: 2xx ok; 400/413/429 rechazo (no se reintenta); resto o sin red → respaldo', () => {
  assert.equal(interpretLumenStatus(200), 'ok')
  for (const s of [400, 413, 429]) assert.equal(interpretLumenStatus(s), 'rejected')
  for (const s of [0, 500, 502, 503, 404]) assert.equal(interpretLumenStatus(s), 'fallback')
})
