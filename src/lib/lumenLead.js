// Envío del formulario a Lumen (CRM de NUVsense): lógica pura, sin red.
export const LUMEN_WEB_LEAD_URL = 'https://wgwteywybonpbprckcfq.supabase.co/functions/v1/web-lead'

export function buildLumenPayload(form, { lang, consent, consentVersion, attribution }) {
  return {
    name: form.name,
    email: form.email,
    phone: form.phone || '',
    company: form.company || '',
    sector: form.sector || '',
    size: form.size || '',
    timing: form.timing || '',
    message: form.rawMessage ?? form.message,
    locale: lang === 'en' ? 'en' : 'es',
    consent: consent === true,
    consent_version: consentVersion,
    website: form.website || '', // campo trampa: las personas lo dejan vacío
    attribution: attribution || {}
  }
}

// ok → guardado en Lumen. rejected → Lumen rechazó el envío (datos, tamaño o demasiados envíos): no se reintenta por otra vía.
// fallback → Lumen no respondió bien (sin red o error del servidor): se usa el guardado de respaldo.
export function interpretLumenStatus(status) {
  if (status >= 200 && status < 300) return 'ok'
  if ([400, 413, 429].includes(status)) return 'rejected'
  return 'fallback'
}
