import { supabase } from './supabaseClient.js'
import { attributionString } from './attribution.js'
import { CONSENT_VERSION } from '../data/legal.js'

// Alta en los avisos de Knowledge Base y guías. Requiere consentimiento explícito; se guarda la versión
// del texto aceptado (la fecha es created_at). Un correo ya suscrito se trata como éxito para no revelar
// quién está en la lista. Devuelve { ok: boolean }.
export async function submitSubscription({ email, website }, { lang, source = 'web', consent = false }) {
  if (!consent) return { ok: false }
  if (website) return { ok: true } // campo trampa relleno: un bot
  const clean = String(email || '').trim().toLowerCase()
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean) || clean.length > 254) return { ok: false }
  if (!supabase) { await new Promise((r) => setTimeout(r, 500)); return { ok: true } }

  const { error } = await supabase.from('kb_subscribers').insert({
    email: clean,
    locale: lang === 'en' ? 'en' : 'es',
    interests: ['knowledge-base'],
    consent_version: `${CONSENT_VERSION}+suscripcion`,
    source: `${source}${attributionString()}`.slice(0, 300)
  })
  if (error && error.code !== '23505') { console.error(error); return { ok: false } }
  return { ok: true }
}
