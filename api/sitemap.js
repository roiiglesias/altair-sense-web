// Sitemap dinámico bilingüe: cada página en español (raíz) y en inglés (/en/...),
// con alternates hreflang. Incluye noticias y artículos de Knowledge Base publicados.

import { buildUrl, SERVICE_EN_SLUGS } from '../src/lib/urls.js'

const BASE = 'https://www.nuvsense.com'
const enPath = (p) => buildUrl(p, 'en')

const STATIC = [
  ['/', '1.0'], ['/soluciones', '0.9'], ['/sectores', '0.9'], ['/servicios', '0.9'], ['/lumen', '0.9'],
  ['/noticias', '0.7'], ['/knowledge-base', '0.7'], ['/knowledge-base/descargables', '0.6'], ['/partners', '0.7'], ['/seguridad', '0.7'], ['/nosotros', '0.7'], ['/contacto', '0.7'],
  ['/aviso-legal', '0.2'], ['/privacidad', '0.2'], ['/cookies', '0.2']
]

const SECTOR_SLUGS = [
  'fashion-retail', 'supermercados', 'sports-apparel', 'farmacias', 'clinicas',
  'hospitales', 'hoteles', 'automocion', 'comunicacion-corporativa', 'viajes',
  'restauracion', 'inmobiliarias'
]

async function fetchSlugs(table, dateField) {
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return []
  try {
    const r = await fetch(`${url}/rest/v1/${table}?select=slug,${dateField}&is_published=eq.true`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` }
    })
    if (!r.ok) return []
    return (await r.json()).filter((x) => x.slug).map((x) => [x.slug, x[dateField] ? String(x[dateField]).slice(0, 10) : null])
  } catch {
    return []
  }
}

// ¿Hay algún caso de éxito publicado? Solo entonces existe su apartado.
async function hasCaseStudies() {
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return false
  try {
    const r = await fetch(`${url}/rest/v1/kb_articles?select=slug&category=eq.caso-exito&is_published=eq.true&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } })
    return r.ok && (await r.json()).length > 0
  } catch { return false }
}

export default async function handler(req, res) {
  const [news, kb, cases] = await Promise.all([fetchSlugs('news_posts', 'published_at'), fetchSlugs('kb_articles', 'published_at'), hasCaseStudies()])

  const urls = [
    ...STATIC,
    ...(cases ? [['/knowledge-base/casos-de-exito', '0.6']] : []),
    ...SECTOR_SLUGS.map((s) => [`/sectores/${s}`, '0.8']),
    ...Object.keys(SERVICE_EN_SLUGS).map((s) => [`/servicios/${s}`, '0.8']),
    ...news.map(([s, d]) => [`/noticias/${s}`, '0.6', d]),
    ...kb.map(([s, d]) => [`/knowledge-base/${s}`, '0.6', d])
  ]

  const entry = (loc, p, pr, d) => `  <url>
    <loc>${loc}</loc>${d ? `\n    <lastmod>${d}</lastmod>` : ''}
    <xhtml:link rel="alternate" hreflang="es" href="${BASE}${p === '/' ? '/' : p}" />
    <xhtml:link rel="alternate" hreflang="en" href="${BASE}${enPath(p)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}${p === '/' ? '/' : p}" />
    <priority>${pr}</priority>
  </url>`

  const body = urls.flatMap(([p, pr, d]) => [
    entry(`${BASE}${p === '/' ? '/' : p}`, p, pr, d),
    entry(`${BASE}${enPath(p)}`, p, pr, d)
  ]).join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>`

  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
  res.status(200).send(xml)
}
