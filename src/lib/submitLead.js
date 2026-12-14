import { supabase } from './supabaseClient.js'
import { attributionString, attributionObject } from './attribution.js'
import { LUMEN_WEB_LEAD_URL, buildLumenPayload, interpretLumenStatus } from './lumenLead.js'
import { CONSENT_VERSION } from '../data/legal.js'

// Envía el mensaje a Lumen (CRM): crea el lead y avisa al responsable. Solo si Lumen no responde bien se usa el
// guardado de respaldo (Supabase de la web + aviso por email), para no perder ningún contacto.
// Devuelve { ok: boolean }.
export async function submitLead(form, { lang, source = 'web', consent = false }) {
  // Sin consentimiento explícito no se envía nada. La versión del texto aceptado se
  // guarda al inicio de `source` como prueba del consentimiento (la fecha es created_at).
  if (!consent) return { ok: false }
  if (form.website) return { ok: true } // campo trampa relleno: un bot; se descarta sin avisar
  source = `consent=${CONSENT_VERSION} | ${source}${attributionString()}`.slice(0, 300)
  if (!supabase) {
    await new Promise((r) => setTimeout(r, 600))
    return { ok: true }
  }

  // 1) Lumen primero
  let status = 0
  try {
    const res = await fetch(LUMEN_WEB_LEAD_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildLumenPayload(form, { lang, consent, consentVersion: CONSENT_VERSION, attribution: attributionObject() }))
    })
    status = res.status
  } catch (err) {
    console.error('lumen web-lead failed', err)
  }
  const outcome = interpretLumenStatus(status)
  if (outcome === 'ok') return { ok: true }
  if (outcome === 'rejected') return { ok: false }

  // 2) Respaldo: guardado anterior en Supabase de la web
  const { error } = await supabase.from('contact_messages').insert({
    name: form.name,
    email: form.email,
    company: form.company || null,
    phone: form.phone || null,
    sector: form.sector || null,
    message: form.message,
    locale: lang,
    source
  })

  if (error) {
    console.error(error)
    return { ok: false }
  }

  fetch('/api/notify-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...form, locale: lang, source })
  }).catch((err) => console.error('notify-lead failed', err))

  return { ok: true }
}
