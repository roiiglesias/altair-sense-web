import { supabase } from './supabaseClient.js'
import { attributionString } from './attribution.js'
import { CONSENT_VERSION } from '../data/legal.js'
import { interpretLumenStatus } from './lumenLead.js'

export const LUMEN_SUBSCRIBE_URL = 'https://wgwteywybonpbprckcfq.supabase.co/functions/v1/web-subscribe'

// Alta en los avisos de Knowledge Base y guías. Requiere consentimiento explícito; se guarda la versión
// del texto aceptado (la fecha es created_at). Un correo ya suscrito se trata como éxito para no revelar
// quién está en la lista. Lumen (Marketing cloud) primero; solo si no responde se guarda en la tabla de respaldo
// de la web (kb_subscribers). Devuelve { ok: boolean }.
export async function submitSubscription({ email, website }, { lang, source = 'web', consent = false }) {
  if (!consent) return { ok: false }
  if (website) return { ok: true } // campo trampa relleno: un bot
  const clean = String(email || '').trim().toLowerCase()
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean) || clean.length > 254) return { ok: false }
  if (!supabase) { await new Promise((r) => setTimeout(r, 500)); return { ok: true } }

  const src = `${source}${attributionString()}`.slice(0, 300)
  const consentVersion = `${CONSENT_VERSION}+suscripcion`

  // 1) Lumen primero: contacto en el Marketing cloud (+ propuesta de lead potencial si procede)
  let status = 0
  try {
    const res = await fetch(LUMEN_SUBSCRIBE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: clean, consent: true, consent_version: consentVersion, locale: lang === 'en' ? 'en' : 'es', source: src, website: '' })
    })
    status = res.status
  } catch (err) {
    console.error('lumen web-subscribe failed', err)
  }
  const outcome = interpretLumenStatus(status)
  if (outcome === 'ok') return { ok: true }
  if (outcome === 'rejected') return { ok: false }

  // 2) Respaldo: tabla de la web
  const { error } = await supabase.from('kb_subscribers').insert({
    email: clean,
    locale: lang === 'en' ? 'en' : 'es',
    interests: ['knowledge-base'],
    consent_version: consentVersion,
    source: src
  })
  if (error && error.code !== '23505') { console.error(error); return { ok: false } }
  return { ok: true }
}
