// Buscador interno: sin servicios externos. Indexa las páginas fijas de la web (se construye con
// los mismos datos que las muestran) y, al abrir el buscador, las guías y noticias publicadas.
import { getSectors } from '../data/sectors.js'
import { solutionSections } from '../data/solutions.js'
import { serviceDetails } from '../data/serviceDetail.js'
import { partnerNotes } from '../data/partnerNotes.js'

export const SEARCH_EVENT = 'as:open-search'
export const openSearch = () => window.dispatchEvent(new CustomEvent(SEARCH_EVENT))

// Minúsculas, sin acentos ni signos: «Cartelería» == «carteleria».
export const norm = (s = '') =>
  String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()

const strip = (s = '') => String(s).replace(/[#*_`>\[\]()!]/g, ' ').replace(/\s+/g, ' ').trim()

// Recorta en el último espacio antes del límite para no partir palabras.
const clip = (s = '', n = 130) => {
  const t = strip(s)
  if (t.length <= n) return t
  const cut = t.slice(0, n)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 40)).replace(/[,.;:]$/, '')}…`
}

export function buildStaticIndex(pick) {
  const out = []
  // kw: palabras clave con peso de título; body: texto largo que solo puntúa como descripción.
  const add = (type, title, desc, to, kw = '', body = '') =>
    out.push({ type, title, desc: desc || '', to, hay: norm(`${title} ${kw}`), hayDesc: norm(`${desc || ''} ${body}`) })

  const pages = [
    ['/soluciones', pick('Soluciones', 'Solutions'), pick('Digital signage, CMS, retail tech, retail media y retail analytics', 'Digital signage, CMS, retail tech, retail media and retail analytics')],
    ['/sectores', pick('Sectores', 'Sectors'), pick('Soluciones por sector: moda, supermercados, salud, hoteles y más', 'Solutions by sector: fashion, supermarkets, health, hotels and more')],
    ['/servicios', pick('Líneas y niveles de servicio', 'Service lines and levels'), pick('Operación, soporte, inventario, conectividad e instalación y mantenimiento', 'Operations, support, inventory, connectivity, installation and maintenance')],
    ['/lumen', 'Lumen', pick('La capa que integra CMS, inventario, incidencias y datos', 'The layer that brings together CMS, inventory, incidents and data')],
    ['/partners', 'Partners', pick('Soluciones contrastadas y homologadas, con enfoque agnóstico', 'Proven, vetted solutions with an agnostic approach'), 'homologados agnostico proveedores marcas fabricantes'],
    ['/seguridad', pick('Seguridad y confianza', 'Security and trust'), pick('RGPD, AI Act, controles de calidad de la IA y seguridad de la información', 'GDPR, AI Act, AI quality and information security controls'), 'rgpd gdpr ai act privacidad ciberseguridad nis2 proteccion de datos'],
    ['/nosotros', pick('Nosotros', 'About us'), pick('Quiénes somos y cómo trabajamos', 'Who we are and how we work'), 'equipo empresa'],
    ['/contacto', pick('Contacto', 'Contact'), pick('Hablemos de tu proyecto', "Let's talk about your project"), 'telefono email llamar presupuesto'],
    ['/noticias', pick('Noticias', 'News'), pick('Novedades de RetailConnect y NUVsense', 'RetailConnect and NUVsense updates')],
    ['/knowledge-base', 'Knowledge Base', pick('Guías, casos de éxito y descargables', 'Guides, case studies and downloads')],
    ['/knowledge-base/casos-de-exito', pick('Casos de éxito', 'Case studies'), pick('Proyectos reales y resultados', 'Real projects and results'), 'knowledge base'],
    ['/knowledge-base/descargables', pick('Descargables', 'Downloads'), pick('Checklists y material para descargar', 'Checklists and material to download'), 'knowledge base pdf'],
    ['/privacidad', pick('Política de privacidad', 'Privacy policy'), '', 'rgpd datos personales'],
    ['/cookies', pick('Política de cookies', 'Cookie policy'), ''],
    ['/aviso-legal', pick('Aviso legal', 'Legal notice'), '']
  ]
  pages.forEach(([to, t, d, x]) => add(pick('Página', 'Page'), t, d, to, x))

  solutionSections(pick).forEach((s) => add(pick('Solución', 'Solution'), s.navLabel, clip(s.body), `/soluciones#${s.id}`, s.title, `${s.body} ${(s.points || []).join(' ')}`))
  getSectors(pick).forEach((s) => add(pick('Sector', 'Sector'), s.title, s.tagline, `/sectores/${s.slug}`, '', `${s.hero} ${(s.useCases || []).join(' ')}`))
  serviceDetails(pick).forEach((s) => add(pick('Servicio', 'Service'), s.title, s.group, `/servicios/${s.slug}`, '', `${s.summary || ''} ${s.lead || ''}`))
  partnerNotes(pick).forEach(([name, text]) => add('Partner', name, clip(text), '/partners', '', text))
  return out
}

export function articlesToIndex(rows, kind, lang, pick) {
  return (rows || []).map((a) => {
    const es = lang === 'es'
    const title = (es ? a.title_es : a.title_en || a.title_es) || a.title || ''
    const summary = (es ? a.summary_es : a.summary_en || a.summary_es) || a.summary || ''
    const body = strip((es ? a.body_es : a.body_en || a.body_es) || '').slice(0, 1500)
    const caseStudy = kind === 'kb' && /caso|case/i.test(a.category || '')
    const type = kind === 'news' ? pick('Noticia', 'News') : caseStudy ? pick('Caso de éxito', 'Case study') : pick('Guía', 'Guide')
    return {
      type, title, desc: clip(summary, 150),
      to: kind === 'news' ? `/noticias/${a.slug}` : `/knowledge-base/${a.slug}`,
      hay: norm(`${title} ${a.category || ''}`), hayDesc: norm(`${summary} ${body}`)
    }
  }).filter((e) => e.title)
}

// Puntúa cada palabra de la consulta (todas deben aparecer). Título > descripción/texto; prefijos valen.
export function searchIndex(index, query, limit = 24) {
  const words = norm(query).split(' ').filter(Boolean)
  if (!words.length) return []
  const scored = []
  for (const e of index) {
    let score = 0
    let ok = true
    for (const w of words) {
      const inTitle = e.hay.includes(w)
      const inDesc = e.hayDesc.includes(w)
      if (!inTitle && !inDesc) { ok = false; break }
      score += inTitle ? (e.hay.startsWith(w) || e.hay.includes(` ${w}`) ? 6 : 4) : 1
    }
    if (ok) scored.push([score + (norm(e.title) === norm(query) ? 10 : 0), e])
  }
  return scored.sort((a, b) => b[0] - a[0]).slice(0, limit).map((x) => x[1])
}
