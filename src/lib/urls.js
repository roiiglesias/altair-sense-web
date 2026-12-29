// Mapa de URLs ES <-> EN, compartido por el router (navegador), el prerender y el sitemap (Node).
// Módulo puro: sin React ni dependencias.

// Primer segmento de la ruta lógica (español) -> slug en inglés
export const EN_SLUGS = {
  soluciones: 'solutions',
  sectores: 'sectors',
  servicios: 'services',
  nosotros: 'about',
  contacto: 'contact',
  noticias: 'news',
  'aviso-legal': 'legal-notice',
  privacidad: 'privacy',
  seguridad: 'security'
}

// Slugs en inglés de los artículos de la Knowledge Base (slug en Supabase -> slug en /en/).
// Un artículo nuevo sin entrada aquí conserva su slug en /en/ hasta que se añada.
export const KB_EN_SLUGS = {
  // Apartados de Knowledge Base (URL propia cada uno)
  'casos-de-exito': 'case-studies',
  descargables: 'downloads',
  'perfumerias-belleza-despues-del-pico-black-friday-navidad-pantallas': 'perfumeries-beauty-after-the-peak-black-friday-christmas-screens',
  'que-es-connected-retail-strategy': 'what-is-connected-retail-strategy',
  'carteleria-digital-salud-clinicas-parafarmacia-perfumeria': 'digital-signage-health-clinics-parapharmacy-perfumery',
  'retail-media-en-tienda-fisica-que-demostrar': 'in-store-retail-media-what-to-prove',
  'carteleria-digital-sala-espera-clinica': 'clinic-waiting-room-digital-signage',
  'carteleria-digital-perfumerias-belleza-2026': 'digital-signage-perfumeries-beauty-2026',
  'desplegar-pantallas-decenas-tiendas-que-falla-y-como-se-prepara': 'rolling-out-screens-dozens-of-stores-what-goes-wrong-how-to-prepare',
  'pantallas-centros-salud-hospitales-experiencia-paciente-hl7': 'screens-health-centres-hospitals-patient-experience-hl7',
  'retorno-carteleria-digital-tienda': 'how-to-measure-return-on-digital-signage-in-store',
  'mantenimiento-pantallas-tienda-correctivo-preventivo-predictivo': 'maintenance-in-store-screens-corrective-preventive-predictive',
  'checklist-homologacion-pantallas-conectadas-tienda': 'qualification-checklist-connected-screens-store',
  'como-elegir-cms-digital-signage-retail': 'how-to-choose-digital-signage-cms-retail',
  'carteleria-digital-parafarmacia-farmacia-que-puede-decir': 'digital-signage-parapharmacy-pharmacy-what-can-it-say',
  'carteleria-digital-supermercados-retail-media-mantenimiento': 'digital-signage-supermarkets-retail-media-maintenance',
  'carteleria-digital-opticas-que-puede-ensenar-pantalla': 'digital-signage-opticians-what-can-a-screen-show',
  'precio-estanteria-pantalla-caja-rebajas-precio-de-referencia': 'one-price-shelf-screen-till-sales-reference-price',
  'retail-media-tienda-medicion-iab-europe-footfall-pantalla-encendida': 'in-store-retail-media-measurement-iab-europe-footfall-screen-on',
  'retail-media-parafarmacia-perfumeria-seis-preguntas-medicion': 'in-store-retail-media-parapharmacy-perfumery-six-questions-measurement',
  'carteleria-digital-moda-deporte-tienda-fisica-2027': 'digital-signage-fashion-sports-physical-stores-2027',
  'que-incluir-sla-mantenimiento-digital-signage': 'what-to-include-digital-signage-maintenance-contract-sla'
}

// Slugs de las páginas de servicio (/servicios/<slug>) ES -> EN
export const SERVICE_EN_SLUGS = {
  'cms-y-campanas': 'cms-and-campaigns',
  'contenidos-y-adaptacion': 'content-and-adaptation',
  'monitorizacion-y-soporte-remoto': 'monitoring-and-remote-support',
  'inventario-y-activos': 'inventory-and-assets',
  'hardware-reutilizar-antes-que-sustituir': 'hardware-reuse-before-replace',
  'conectividad-y-datos': 'connectivity-and-data',
  'instalacion-y-mantenimiento': 'installation-and-maintenance'
}

const ES_FROM_EN = Object.fromEntries(Object.entries(EN_SLUGS).map(([es, en]) => [en, es]))
const SERVICE_ES_FROM_EN = Object.fromEntries(Object.entries(SERVICE_EN_SLUGS).map(([es, en]) => [en, es]))
const KB_ES_FROM_EN = Object.fromEntries(Object.entries(KB_EN_SLUGS).map(([es, en]) => [en, es]))

// Las URLs antiguas /hide/... redirigen a la raíz.
const LEGACY = '/hide'

function mapFirstSegment(path, table) {
  const parts = path.split('/')
  if (parts[1] && table[parts[1]]) parts[1] = table[parts[1]]
  return parts.join('/')
}

// URL real -> { lang, logical }  (logical = ruta en español sin prefijo)
export function parseUrl(pathname) {
  let p = pathname
  if (p === LEGACY || p === `${LEGACY}/`) p = '/'
  else if (p.startsWith(`${LEGACY}/`)) p = p.slice(LEGACY.length)
  if (p === '/en' || p === '/en/') return { lang: 'en', logical: '/' }
  if (p.startsWith('/en/')) {
    const parts = mapFirstSegment(p.slice(3), ES_FROM_EN).split('/')
    if (parts[1] === 'knowledge-base' && parts[2] && KB_ES_FROM_EN[parts[2]]) parts[2] = KB_ES_FROM_EN[parts[2]]
    if (parts[1] === 'servicios' && parts[2] && SERVICE_ES_FROM_EN[parts[2]]) parts[2] = SERVICE_ES_FROM_EN[parts[2]]
    return { lang: 'en', logical: parts.join('/') }
  }
  return { lang: 'es', logical: p }
}

// ruta lógica + idioma -> URL real
export function buildUrl(logical, lang) {
  if (lang !== 'en') return logical
  if (logical === '/') return '/en'
  const parts = mapFirstSegment(logical, EN_SLUGS).split('/')
  if (parts[1] === 'knowledge-base' && parts[2] && KB_EN_SLUGS[parts[2]]) parts[2] = KB_EN_SLUGS[parts[2]]
  if (parts[1] === 'services' && parts[2] && SERVICE_EN_SLUGS[parts[2]]) parts[2] = SERVICE_EN_SLUGS[parts[2]]
  return '/en' + parts.join('/')
}

// <title> de hasta 60 caracteres: recorta el título (no la marca) en el último espacio y añade «…».
export function seoTitle(title, suffix = ' · NUVsense', max = 60) {
  const full = `${title}${suffix}`
  if (full.length <= max) return full
  const room = max - suffix.length - 1
  const cut = title.slice(0, room)
  const at = cut.lastIndexOf(' ')
  return `${(at > room * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,:;.\-–—]+$/, '')}…${suffix}`
}
