// Post-build: genera un HTML por ruta E IDIOMA (ES en la raíz, EN bajo /en/) con título,
// descripción, canonical, hreflang, Open Graph, JSON-LD y el texto principal DENTRO del HTML.
// Así buscadores y rastreadores de IA (que muchas veces no ejecutan JavaScript) ven contenido
// real en cada idioma. React sustituye ese bloque al arrancar: la experiencia no cambia.
import { teamMembers, teamAreas, aiBasedTitle, aiBasedText, teamIntro } from '../src/data/team.js'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { getSectors } from '../src/data/sectors.js'
import { solutionSections } from '../src/data/solutions.js'
import { serviceLevels } from '../src/data/servicios.js'
import { serviceDetails, euFramework, FRAMEWORK_NOTE } from '../src/data/serviceDetail.js'
import { partnerNotes, partnerNotesIntro } from '../src/data/partnerNotes.js'
import { partnerApproach } from '../src/data/partnerApproach.js'
import { seguridadPage } from '../src/data/seguridad.js'
import { lumenIntegrator, lumenShort } from '../src/data/lumenText.js'
import { legalPage } from '../src/data/legal.js'
import { markdownToHtml, extractFaq } from '../src/lib/markdown.js'
import { buildUrl, seoTitle } from '../src/lib/urls.js'

const SITE = 'https://www.nuvsense.com'
const DIST = 'dist'
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const urlPath = buildUrl

const template = readFileSync(join(DIST, 'index.html'), 'utf8')

// Contenido dinámico (Noticias y Knowledge Base) desde Supabase, si hay credenciales
async function fetchRows(table, fields) {
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return []
  try {
    const r = await fetch(`${url}/rest/v1/${table}?select=${fields}&is_published=eq.true`, { headers: { apikey: key, Authorization: `Bearer ${key}` } })
    return r.ok ? JSON.parse((await r.text()).replace(/\/downloads\/altair-sense-/g, '/downloads/nuvsense-').replace(/Altair Sense(?!, S\.L\.)/g, 'NUVsense').replace(/https:\/\/lumen\.galernai\.com/g, 'https://lumen.nuvsense.com').replace(/https:\/\/(www\.)?galernai\.com/g, 'https://www.nuvsense.com').replace(/Galernai(?!\.com)/g, 'NUVsense')) : []
  } catch { return [] }
}
const news = await fetchRows('news_posts', 'slug,title_es,title_en,excerpt_es,excerpt_en,body_es,body_en,published_at,cover_image_url&order=published_at.desc.nullslast')
const kb = await fetchRows('kb_articles', 'slug,title_es,title_en,summary_es,summary_en,body_es,body_en,category,author,published_at,created_at,cover_image_url,cover_alt_es,cover_alt_en&order=published_at.desc.nullslast')
const downloads = await fetchRows('downloads', 'title_es,title_en,description_es,description_en,file_url,category,sort_order&order=sort_order.asc')
const authorLd = (name) => (name && name !== 'Equipo NUVsense' ? { '@type': 'Person', name, worksFor: { '@type': 'Organization', name: 'NUVsense', url: SITE } } : { '@type': 'Organization', name: 'NUVsense', url: SITE })
const fmtDate = (d, lang, long = true) => (d ? new Date(d).toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { day: long ? 'numeric' : '2-digit', month: long ? 'long' : 'short', year: 'numeric' }) : '')
const byline = (d, name, lang) => {
  const who = name && name !== 'Equipo NUVsense' ? (lang === 'en' ? `By ${name}` : `Por ${name}`) : (lang === 'en' ? 'By the NUVsense team' : 'Por el equipo de NUVsense')
  return `<p>${d ? `<time datetime="${esc(d)}">${esc(fmtDate(d, lang))}</time> · ` : ''}${esc(who)}</p>`
}
const absImg = (u) => (!u ? null : u.startsWith('http') ? u : SITE + (u.startsWith('/') ? '' : '/') + u)

// Estructura común: cada página se define una vez con textos ES/EN
function buildPages(lang) {
  const L = (es, en) => (lang === 'en' ? en : es)
  const pick = L
  const sectors = getSectors(pick)
  const solutions = solutionSections(pick)
  const levels = serviceLevels(pick)
  const details = serviceDetails(pick)
  const fw = euFramework(pick)
  const pages = []
  const add = (path, title, description, h1, blocks = [], extraLd = [], opts = {}) => pages.push({ path, title, description, h1, blocks, extraLd, ...opts })

  add('/', null,
    L('NUVsense: digital signage, retail media, retail analytics y retail tech para construir experiencias relevantes que convierten. Instalación, mantenimiento y gestión de contenidos.',
      'NUVsense: digital signage, retail media, retail analytics and retail tech to build relevant experiences that convert. Installation, maintenance and content management.'),
    L('Nos comprometemos con tu resultado de venta', 'We are committed to your sales result'),
    [
      ['p', L('Empleamos digital signage, data, IA y retail tech para construir experiencias relevantes que convierten, en cualquier país en el que operes.', 'We use digital signage, data, AI and retail tech to build relevant experiences that convert, in any country you operate in.')],
      ['h2', L('Soluciones', 'Solutions')], ['ul', solutions.map((s) => s.title)],
      ['h2', L('Sectores', 'Sectors')], ['ul', sectors.map((s) => `${s.title}: ${s.tagline}`)],
      ['h2', L('Guías recientes', 'Latest guides')], ['html', `<ul>${kb.slice(0, 3).map((a) => `<li><a href="${urlPath('/knowledge-base/' + a.slug, lang)}">${esc(lang === 'en' ? a.title_en || a.title_es : a.title_es)}</a></li>`).join('')}</ul>`]
    ])

  add('/soluciones', L('Digital Signage, Retail Media y Retail Tech: soluciones', 'Digital Signage, Retail Media and Retail Tech solutions'),
    L('Digital signage, CMS, retail tech, retail media, retail analytics, instalación, mantenimiento y gestión de contenidos. Una plataforma para impulsar resultados de venta y experiencia de cliente.',
      'Digital signage, CMS, retail tech, retail media, retail analytics, installation, maintenance and content management. One platform to drive sales and customer experience results.'),
    L('Digital signage, retail media y retail tech, con foco en resultado', 'Digital signage, retail media and retail tech, focused on results'),
    [['p', lumenIntegrator(L)], ...solutions.flatMap((s) => [['h2', s.title], ['p', s.body], ['ul', s.points]]),
      ['h2', L('Retail media en tienda, con la pantalla encendida', 'In-store retail media, with the screen on')],
      ['p', L('Para vender espacio a marcas hace falta medir bien, y eso empieza por saber que la pantalla estaba encendida y qué se emitió. Navori comparte con Lumen, mediante API, cualquier incidencia reportable y parametrizada, lo que nos permite conocer patrones por modelo de equipamiento y entorno; por eso apostamos por Navori para proyectos de retail media, con mantenimiento y SLA como parte del servicio. Es una tesis, no un dato medido.', 'To sell space to brands you need to measure well, and that starts with knowing the screen was on and what played. Navori shares with Lumen, through an API, any reportable and configured incident, which lets us see behaviour patterns by equipment model and environment; that is why we back Navori for retail media projects, with maintenance and SLA as part of the service. It is a thesis, not a measured fact.')],
      ['html', `<p><a href="${urlPath('/knowledge-base/retail-media-en-tienda-fisica-que-demostrar', lang)}">${L('Retail media en tienda: qué demostrar', 'In-store retail media: what to prove')}</a> · <a href="${urlPath('/knowledge-base/retail-media-tienda-medicion-iab-europe-footfall-pantalla-encendida', lang)}">${L('Medición de IAB Europe y pantalla encendida', 'IAB Europe measurement and screen-on')}</a> · <a href="${urlPath('/knowledge-base/retail-media-parafarmacia-perfumeria-seis-preguntas-medicion', lang)}">${L('Seis preguntas en parafarmacia y perfumería', 'Six questions in parapharmacy and perfumery')}</a></p>`]])

  add('/sectores', L('Sectores: soluciones de digital signage y retail tech por vertical', 'Sectors: digital signage and retail tech solutions by vertical'),
    L('Digital signage y retail tech para moda, supermercados, deporte, farmacias, clínicas, hospitales, hoteles, automoción, comunicación corporativa, viajes, restauración e inmobiliarias.',
      'Digital signage and retail tech for fashion, supermarkets, sports, pharmacies, clinics, hospitals, hotels, automotive, corporate communication, travel, food service and real estate.'),
    L('Pensado para retail físico, en cualquier vertical', 'Built for physical retail, across verticals'),
    [['html', sectors.map((s) => `<article><h2><a href="${urlPath('/sectores/' + s.slug, lang)}">${esc(s.title)}</a></h2><p><strong>${esc(s.tagline)}</strong></p><p>${esc(s.hero)}</p></article>`).join('\n')]])

  sectors.forEach((s) => add(`/sectores/${s.slug}`, L(`${s.title}: digital signage y retail tech`, `${s.title}: digital signage and retail tech`), s.hero, s.title,
    [['p', s.tagline], ...(s.heroImage ? [['html', `<img src="${s.heroImage}" alt="${esc(s.heroAlt || s.title)}">`]] : []), ...((s.gallery || []).map((g) => ['html', `<img src="${g.src}" alt="${esc(g.alt)}">`])), ['h2', L('Casos de uso', 'Use cases')], ['ul', s.useCases], ['h2', L('Beneficios', 'Benefits')], ['ul', s.benefits.map((b) => `${b.title}: ${b.body}`)]]))

  add('/servicios', L('Servicios técnicos y niveles de servicio', 'Technical services and service levels'),
    L('Siete líneas de servicio y tres niveles de servicio sobre Lumen para digital signage, AV Pro y retail tech: un interlocutor único, compromiso de tiempo explícito y trazabilidad de cada intervención.',
      'Seven service lines and three service levels on Lumen for digital signage, AV Pro and retail tech: a single point of contact, explicit time commitment and traceability of every intervention.'),
    L('Digital signage, AV Pro y retail tech, con alguien que responde', 'Digital signage, AV Pro and retail tech, with someone who answers'),
    [['h2', L('Cómo escala una incidencia', 'How an incident escalates')], ['ul', levels.map((l) => `${l.title}. ${l.body}`)],
      ['h2', L('Una pantalla en bucle no es un servicio', 'A looping screen is not a service')],
      ['p', L('Hay entornos que parecían triviales, o en los que solo se podía funcionar con contenido en bucle. Conseguir resultados en ellos exige calidad en cada detalle. Lumen hace que todo funcione de forma más eficaz, ágil y enfocada a resultados, no por usar IA en sí, sino porque cada actividad se mira con criterio: qué merece la pena automatizar y qué merece la pena personalizar.', 'Some environments seemed trivial, or ones where the only option was looping content. Getting results in them demands quality in every detail. Lumen makes everything work more effectively, more agilely and focused on results, not because it uses AI as such, but because every activity is looked at with judgement: what is worth automating and what is worth personalising.')],
      ['h2', L('Siete líneas de servicio', 'Seven service lines')],
      ['html', `<ul>${details.map((d) => `<li><a href="${urlPath('/servicios/' + d.slug, lang)}">${esc(d.title)}</a>: ${esc(d.tagline)}</li>`).join('')}</ul>`],
      ['h2', L('Marco de referencia UE', 'EU reference framework')],
      ...fw.flatMap((f) => [['h3', f.title], ['p', f.lead], ['ul', f.items]]),
      ['p', FRAMEWORK_NOTE(pick)]])

  details.forEach((d) => add(`/servicios/${d.slug}`, d.title, `${d.tagline} ${d.intro}`.slice(0, 300), d.title, [
    ['p', d.tagline], ['p', d.intro],
    ['h2', L('Qué incluye', 'What it includes')], ['ul', d.includes],
    ['h2', L('Lo automatiza Lumen', 'Lumen automates')], ['ul', d.automate],
    ['h2', L('Lo decide una persona', 'A person decides')], ['ul', d.human],
    ['h2', L('Hasta dónde llegamos', 'Where we stop')], ['ul', d.limits],
    ['h2', L('Preguntas clave', 'Key questions')], ['ul', d.questions],
    ...fw.filter((f) => d.refs.includes(f.key)).flatMap((f) => [['h3', `${L('Marco UE', 'EU framework')}: ${f.title}`], ['ul', f.items]]),
    ['html', `<p><a href="${urlPath('/servicios', lang)}">${L('Servicios técnicos', 'Technical services')}</a> · <a href="${urlPath('/contacto', lang)}">${L('Contacto', 'Contact')}</a></p>`]
  ], [{ '@context': 'https://schema.org', '@type': 'Service', name: d.title, description: d.intro, provider: { '@type': 'Organization', name: 'NUVsense', url: SITE } }]))

  add('/lumen', L('Lumen: la plataforma de NUVsense para retail', 'Lumen: the NUVsense platform for retail'),
    lumenShort(L),
    L('La plataforma que orquesta tu retail', 'The platform that orchestrates your retail'),
    [['p', lumenIntegrator(L)],
      ['h2', L('¿Qué hace Lumen?', 'What does Lumen do?')],
      ['ul', [
        L('CRM de clientes y cuentas: contactos, cuentas, oportunidades y seguimiento comercial en un único sitio, con el histórico de cada cliente.', 'Client and account CRM: contacts, accounts, opportunities and sales follow-up in one place, with each client history.'),
        L('Pedidos y facturación: del presupuesto al pedido y a la factura, sin reintroducir datos entre herramientas.', 'Orders and invoicing: from quote to order to invoice, without re-entering data between tools.'),
        L('Inventario del parque instalado: ficha por equipo con serie, modelo, garantía calculada, ubicación y trazabilidad hasta su instalación de origen.', 'Installed-base inventory: per-device record with serial number, model, calculated warranty, location and traceability back to its installation.'),
        L('Ticketing de incidencias N1 · N2 · N3: portal público sin credenciales y asistente de IA, triaje automático, SLA configurable y escalada coordinada al fabricante.', 'N1 · N2 · N3 incident ticketing: public portal with no credentials and an AI assistant, automatic triage, configurable SLA and coordinated manufacturer escalation.'),
        L('Intervenciones y partes de trabajo: planificación en mapa, checklists obligatorios, lectura de serie y MAC por IA desde la etiqueta y firma digital del cliente.', 'Interventions and work orders: map planning, mandatory checklists, AI reading of serial and MAC from the label and digital client sign-off.'),
        L('Conexión con tu CMS: hoy sincroniza con Navori cada 5 minutos y recibe datos de otros CMS por webhook, sin obligarte a cambiar de herramienta.', 'Connection to your CMS: today it syncs with Navori every 5 minutes and receives data from other CMSs via webhooks, without forcing you to change tools.'),
        L('API de datos abierta: solo lectura, en CSV, JSON y NDJSON, con token limitable y revocable y carga incremental; comercial, facturación, stock, equipos con garantía, incidencias con SLA, proyectos y estado de pantallas.', 'Open data API: read-only, in CSV, JSON and NDJSON, with a scopable, revocable token and incremental loading; sales, invoicing, stock, equipment under warranty, incidents with SLA, projects and screen status.'),
        L('Correo a incidencias y leads: el correo que llega a soporte y a comercial se registra como incidencia o lead, con su histórico.', 'Email to incidents and leads: email arriving at support and sales is logged as an incident or lead, with its history.'),
        L('Dashboards e informes de SLA: cumplimiento de SLA, incidencias por tipo y porcentaje de resolución remota, como cifra que el cliente consulta.', 'Dashboards and SLA reports: SLA compliance, incidents by type and remote-resolution rate, as a figure the client can check.'),
        L('Base de conocimiento viva: cada incidencia resuelta alimenta conocimiento reutilizable para el siguiente caso.', 'Living knowledge base: every solved incident feeds reusable knowledge for the next case.'),
        L('Portal de cliente: el cliente consulta sus incidencias, su parque y las novedades sin depender de una llamada.', 'Client portal: the client checks their incidents, installed base and updates without relying on a call.')]],
      ['h2', L('¿Cómo usa la IA?', 'How does it use AI?')],
      ['p', L('AI-ready: la IA interviene donde cambia el resultado (triaje, lectura de etiquetas, anticipación de incidencias y modelos de resolución). AI-agnostic: elegimos el modelo y el proveedor por proyecto, no por catálogo; Lumen orquesta, no ata.', 'AI-ready: AI steps in where it changes the result (triage, label reading, incident anticipation and resolution models). AI-agnostic: we choose the model and provider per project, not from a catalogue; Lumen orchestrates, it does not lock in.')],
      ['h2', L('Connected Retail Strategy', 'Connected Retail Strategy')],
      ['p', L('NUVsense articula la metodología Connected Retail Strategy (CRS) y Lumen es la plataforma sobre la que se apoya todo el ecosistema: hardware, CMS y modelos de IA. Abierta e integrable con las aplicaciones de cada cliente.', 'NUVsense articulates the Connected Retail Strategy (CRS) methodology and Lumen is the platform the whole ecosystem rests on: hardware, CMS and AI models. Open and integrable with each client application.')],
      ['html', `<p><a href="${urlPath('/servicios', lang)}">${L('Servicios técnicos sobre Lumen', 'Technical services on Lumen')}</a> · <a href="${urlPath('/knowledge-base/mantenimiento-pantallas-tienda-correctivo-preventivo-predictivo', lang)}">${L('Cómo planteamos el mantenimiento de pantallas en tienda', 'How we approach in-store screen maintenance')}</a> · <a href="${urlPath('/contacto', lang)}">${L('Solicitar una demo', 'Request a demo')}</a> · <a href="https://lumen.nuvsense.com">${L('Acceder a Lumen', 'Access Lumen')}</a></p>`]])

  add('/nosotros', L('Nosotros', 'About us'),
    L('NUVsense: equipo de profesionales con experiencia en AV Pro, digital signage, retail media y DOOH, creadores de la metodología Connected Retail Strategy (CRS).',
      'NUVsense: a team of professionals with experience in AV Pro, digital signage, retail media and DOOH, creators of the Connected Retail Strategy (CRS) methodology.'),
    L('Un equipo con experiencia en AV Pro y Digital Signage', 'A team with experience in AV Pro and Digital Signage'),
    [['p', L('Roi Iglesias es creador de la metodología Connected Retail Strategy (CRS), desarrollada en marzo de 2025. De CRS nació NUVsense, con Lumen como plataforma y cerebro matriz al servicio del retail y otros entornos físicos.',
      'Roi Iglesias is the creator of the Connected Retail Strategy (CRS) methodology, developed in March 2025. NUVsense was born from CRS, with Lumen as the platform and core brain serving retail and other physical environments.')],
     ['p', L('Somos un equipo de profesionales con más de dos décadas de experiencia en AV Pro, Digital Signage, Retail Media y DOOH. Empleamos digital signage, data, IA y retail tech para construir experiencias relevantes que convierten.', 'We are a team of professionals with over two decades of experience in AV Pro, Digital Signage, Retail Media and DOOH. We use digital signage, data, AI and retail tech to build relevant experiences that convert.')],
     ['h2', L('Nuestro compromiso', 'Our commitment')],
     ['p', L('Trabajamos con equipos de retail que están cansados de decidir por intuición. Instalamos, medimos, explicamos el dato y seguimos ahí cuando toca ajustar la estrategia, en cada sector en el que operamos.', "We work with retail teams tired of deciding by gut feeling. We install, measure, explain the data, and stay involved when it's time to adjust strategy, across every sector we work in.")],
     ['ul', [L('Orientados a resultado: no vendemos pantallas, vendemos la decisión que tomas con sus datos.', "Outcome-driven: we don't sell screens, we sell the decision you make with their data."), L('Transparencia de dato: sin cajas negras, qué se mide, cómo y por qué, siempre accesible.', 'Data transparency: no black boxes, what is measured, how and why, always accessible.'), L('Compromiso a largo plazo: acompañamos la instalación, la lectura del dato y la mejora continua.', 'Long-term commitment: we support the install, the data reading and the continuous improvement.')]],
     ['h2', L('Cómo trabajamos', 'How we work')],
     ['ul', teamAreas(L).map((a) => `${a.title}: ${a.body}`)],
     ['h3', aiBasedTitle(L)],
     ['p', aiBasedText(L)],
     ['h2', L('Equipo', 'Team')],
     ['p', teamIntro(L)],
     ['ul', teamMembers(L).map((m) => `${m.name}, ${m.role} (${m.area}): ${m.bio}`)],
     ['p', L('Cada persona del equipo tiene su formulario de contacto en esta página.', 'Each team member has a contact form on this page.')],
     ['h2', L('Trayectoria', 'Track record')],
     ['p', L('Nuestro equipo lleva más de dos décadas dedicado a la industria audiovisual profesional, el digital signage y el retail media, siendo pioneros en el diseño y despliegue de proyectos nacionales e internacionales para grandes marcas.', 'Our team has spent more than two decades in the professional AV, digital signage and retail media industry, pioneering the design and roll-out of national and international projects for major brands.')],
     ['p', L('Algunos proyectos desarrollados: Pull&Bear, Lefties, Stradivarius, Zara Home, Carrefour, Desigual, Mercedes-Benz, Mapfre, Ecoalf, Sprinter, Masymas, Ibercaja, DKV Seguros.', 'Some projects delivered: Pull&Bear, Lefties, Stradivarius, Zara Home, Carrefour, Desigual, Mercedes-Benz, Mapfre, Ecoalf, Sprinter, Masymas, Ibercaja, DKV Seguros.')],
     ['h2', L('Alianzas estratégicas', 'Strategic alliances')],
     ['ul', [L('TCL · Sony · Nunsys: digital signage y retail tech para proyectos de retail', 'TCL · Sony · Nunsys: digital signage and retail tech for retail projects'), 'G365 · Virtual Atelier: ' + L('AI fashion retail y diseño de experiencia', 'AI fashion retail and experience design'), 'Singular Solving: ' + L('CPS + AI aplicados al plan comercial', 'CPS + AI applied to the commercial plan'), 'AER: ' + L('Asociación Española de Retail', 'Spanish Retail Association'), 'Retail Innovation Council: ' + L('Reino Unido', 'United Kingdom'), L('Universidad San Jorge · Universidad de Navarra: formación y talento en retail e IA', 'Universidad San Jorge · University of Navarra: training and talent in retail and AI'), 'invidis consulting: ' + L('analistas del sector', 'industry analysts')]],
     ['p', L('Roi Iglesias escribe en RetailConnect, su newsletter sobre retail físico, pantallas e IA en tienda.', 'Roi Iglesias writes RetailConnect, his newsletter on physical retail, screens and in-store AI.')],
     ['html', '<p><a href="https://retailconnect.substack.com">RetailConnect</a></p>']],
    [{ '@context': 'https://schema.org', '@type': 'Person', name: 'Roi Iglesias', url: 'https://www.linkedin.com/in/roiiglesiasvidal/', jobTitle: 'CEO', worksFor: { '@type': 'Organization', name: 'NUVsense', url: SITE }, sameAs: ['https://www.linkedin.com/in/roiiglesiasvidal/', 'https://retailconnect.substack.com'] },
     ...teamMembers(L).map((m) => ({ '@context': 'https://schema.org', '@type': 'Person', name: m.name, jobTitle: m.role, image: `${SITE}${m.photo}.jpg`, worksFor: { '@type': 'Organization', name: 'NUVsense', url: SITE } }))])

  add('/partners', L('Partners', 'Partners'),
    L('Ecosistema de partners tecnológicos de NUVsense en digital signage, retail media y retail tech.', "NUVsense's technology partner ecosystem in digital signage, retail media and retail tech."),
    L('Tecnología en la que confiamos', 'Technology we trust'),
    [['p', L('Trabajamos con un ecosistema de partners tecnológicos de primer nivel para llevar digital signage, retail media y retail tech a cada sector. Lumen es nuestra capa y ayuda a orquestar las mejores soluciones: sobre ella se apoya todo el ecosistema (hardware, CMS y modelos de IA). Elegimos por proyecto, no por catálogo.', 'We work with a first-tier technology partner ecosystem to bring digital signage, retail media and retail tech to every sector. Lumen is our layer and helps orchestrate the best solutions: the whole ecosystem (hardware, CMS and AI models) rests on it. We choose by project, not by catalogue.')],
      ['p', L('Alianzas con TCL, Sony y Nunsys, junto a Navori Labs y el resto de nuestro ecosistema.', 'Alliances with TCL, Sony and Nunsys, alongside Navori Labs and the rest of our ecosystem.')],
      ['h2', L('Ecosistema de partners', 'Partner ecosystem')],
      ['ul', ['Navori Labs', 'TCL', 'Sony', 'Nunsys', 'LG', 'Philips', 'Hisense', 'Unilumin', 'Hikvision', 'Milesight', 'Flame Analytics']],
      ['p', partnerNotesIntro(L)],
      ['ul', partnerNotes(L).map(([n, t]) => `${n}: ${t}`)],
      ['h2', partnerApproach(L).title],
      ['p', partnerApproach(L).intro],
      ...partnerApproach(L).pillars.flatMap(([h, p]) => [['h3', h], ['p', p]]),
      ['p', partnerApproach(L).closing],
      ['html', `<p><a href="${urlPath('/seguridad', lang)}">${L('Seguridad y confianza', 'Security and trust')}</a> · <a href="${urlPath('/lumen', lang)}">Lumen</a> · <a href="${urlPath('/servicios', lang)}">${L('Servicios técnicos', 'Technical services')}</a> · <a href="${urlPath('/contacto', lang)}">${L('Contacto', 'Contact')}</a></p>`]])

  const sg = seguridadPage(L)
  add('/seguridad', sg.seoTitle, sg.seoDescription, sg.h1,
    [['p', sg.lead],
      ...sg.sections.flatMap((s) => [['h2', s.title], ['p', s.lead], ['ul', s.items]]),
      ['p', sg.closing],
      ['html', `<p><a href="${urlPath('/privacidad', lang)}">${L('Política de privacidad', 'Privacy policy')}</a> · <a href="${urlPath('/partners', lang)}">Partners</a> · <a href="${urlPath('/lumen', lang)}">Lumen</a> · <a href="${urlPath('/contacto', lang)}">${L('Contacto', 'Contact')}</a></p>`]])

  add('/contacto', L('Contacto', 'Contact'),
    L('Habla con NUVsense sobre digital signage, retail media, control de inventario o mantenimiento para tu retail.', 'Talk to NUVsense about digital signage, retail media, inventory control or maintenance for your retail business.'),
    L('Hablemos', "Let's talk"), [['p', 'info@altairsense.com'], ['p', L('Proyectos desplegados en España, Portugal, Francia, Italia, Alemania y Reino Unido, además de Norteamérica y Latinoamérica.', 'Projects deployed in Spain, Portugal, France, Italy, Germany and the United Kingdom, as well as North America and Latin America.')],
      ['h2', L('Solicitar un diagnóstico de tienda', 'Request a store diagnostic')],
      ['p', L('Cuéntanos en qué punto está tu operación de escaparate y te proponemos el primer paso. El formulario pide nombre, email y mensaje, y opcionalmente empresa, teléfono, sector, número de ubicaciones y plazo. Respondemos en menos de 24-48 horas laborables.', "Tell us where your shopfront operation stands and we'll propose the first step. The form asks for name, email and message, and optionally company, phone, sector, number of locations and timeline. We reply within 24-48 business hours.")],
      ['p', L('Información básica de protección de datos: responsable Altair Sense, S.L.; finalidad, atender tu consulta; base jurídica, tu consentimiento; derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad en info@altairsense.com. Más información en la Política de Privacidad.', 'Basic data protection information: controller Altair Sense, S.L.; purpose, handling your enquiry; legal basis, your consent; rights of access, rectification, erasure, objection, restriction and portability at info@altairsense.com. More information in the Privacy Policy.')],
      ['html', `<p><a href="${urlPath('/privacidad', lang)}">${L('Política de Privacidad', 'Privacy Policy')}</a></p>`]])

  // Páginas legales (texto completo en el HTML)
  ;['aviso-legal', 'privacidad', 'cookies'].forEach((k) => {
    const lp = legalPage(k, L)
    const blocks = lp.sections.flatMap((sec) => [
      ['h2', sec.h], ...(sec.p || []).map((t) => ['p', t]), ...(sec.ul ? [['ul', sec.ul]] : []),
      ...(sec.table ? [['ul', sec.table.rows.map((r) => r.join(' — '))]] : []),
      ...(sec.p2 || []).map((t) => ['p', t]), ...(sec.note ? [['p', sec.note]] : [])
    ])
    add(`/${k}`, lp.title, lp.description, lp.title, blocks)
  })

  const T = (r, k) => (lang === 'en' ? r[`${k}_en`] || r[`${k}_es`] : r[`${k}_es`])
  add('/noticias', L('Noticias', 'News'), L('Noticias de NUVsense sobre digital signage, retail media y retail tech.', 'NUVsense news on digital signage, retail media and retail tech.'), L('Noticias', 'News'), [['html', news.map((n) => `<article><h2><a href="${urlPath('/noticias/' + n.slug, lang)}">${esc(T(n, 'title'))}</a></h2>${byline(n.published_at, null, lang)}<p>${esc(T(n, 'excerpt') || '')}</p></article>`).join('\n')]])
  const relatedHtml = (a) => {
    const others = kb.filter((o) => o.slug !== a.slug).slice(0, 3)
    if (!others.length) return ''
    return `<aside><h2>${L('Sigue leyendo', 'Keep reading')}</h2><ul>${others.map((o) => `<li><a href="${urlPath('/knowledge-base/' + o.slug, lang)}">${esc(T(o, 'title'))}</a>: ${esc(T(o, 'summary') || '')}</li>`).join('')}</ul><p>${L('¿Quieres ver cómo se aplica en tu tienda?', 'Want to see how this applies to your store?')} <a href="${urlPath('/contacto', lang)}">${L('Solicita un diagnóstico de tienda', 'Request a store diagnostic')}</a></p></aside>`
  }
  const kbHref = (a) => urlPath(`/knowledge-base/${a.slug}`, lang)
  const isCase = (a) => a.category === 'caso-exito'
  const plainKb = kb.filter((a) => !isCase(a))
  const caseKb = kb.filter(isCase)
  const kbCards = (list) => list.map((a) => `<article><h2><a href="${kbHref(a)}">${esc(T(a, 'title'))}</a></h2>${byline(a.published_at || a.created_at, a.author, lang)}${a.cover_image_url ? `<img src="${esc(a.cover_image_url)}" alt="${esc(T(a, 'cover_alt') || '')}" width="1600" height="900">` : ''}<p>${esc(T(a, 'summary') || '')}</p></article>`).join('\n')
  const kbTabs = `<p><a href="${urlPath('/knowledge-base', lang)}">${L('Artículos', 'Articles')}</a> · <a href="${urlPath('/knowledge-base/casos-de-exito', lang)}">${L('Casos de éxito', 'Case studies')}</a> · <a href="${urlPath('/knowledge-base/descargables', lang)}">${L('Descargables', 'Downloads')}</a></p>`
  const itemList = (list) => [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + kbHref(a), name: T(a, 'title') })) }]
  add('/knowledge-base', 'Knowledge Base', L('Guías y artículos técnicos de NUVsense sobre digital signage, retail media y retail tech.', 'NUVsense technical guides and articles on digital signage, retail media and retail tech.'), 'Knowledge Base',
    [['html', kbTabs], ['html', kbCards(plainKb)]], itemList(plainKb))
  add('/knowledge-base/casos-de-exito', L('Casos de éxito', 'Case studies'), L('Casos de éxito de NUVsense en digital signage y retail tech: proyectos, enfoque y resultados.', 'NUVsense case studies in digital signage and retail tech: projects, approach and results.'), L('Casos de éxito', 'Case studies'),
    [['html', kbTabs], ['html', caseKb.length ? kbCards(caseKb) : `<p>${L('Estamos preparando los primeros casos de éxito publicables.', 'We are preparing our first publishable case studies.')}</p>`]], caseKb.length ? itemList(caseKb) : [])
  add('/knowledge-base/descargables', L('Descargables', 'Downloads'), L('Material descargable de NUVsense: checklists, guías y documentación sobre digital signage, retail media y retail tech.', 'NUVsense downloadable material: checklists, guides and documentation on digital signage, retail media and retail tech.'), L('Descargables', 'Downloads'),
    [['html', kbTabs], ['html', downloads.length ? `<ul>${downloads.map((d) => `<li><a href="${esc(d.file_url)}">${esc(T(d, 'title'))}</a>${T(d, 'description') ? ': ' + esc(T(d, 'description')) : ''}</li>`).join('')}</ul>` : `<p>${L('Próximamente publicaremos material descargable.', 'We will soon publish downloadable material.')}</p>`]])

  news.forEach((n) => add(`/noticias/${n.slug}`, T(n, 'title'), T(n, 'excerpt') || T(n, 'title'), T(n, 'title'), [['html', byline(n.published_at, null, lang)], ['html', markdownToHtml(T(n, 'body') || '')]],
    [{ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: T(n, 'title'), inLanguage: lang, datePublished: n.published_at, dateModified: n.published_at, description: T(n, 'excerpt'), author: authorLd(null), publisher: { '@type': 'Organization', name: 'NUVsense' }, ...(n.cover_image_url ? { image: absImg(n.cover_image_url) } : {}) }],
    n.cover_image_url ? { image: absImg(n.cover_image_url), type: 'article' } : undefined))
  kb.forEach((a) => add(`/knowledge-base/${a.slug}`, T(a, 'title'), T(a, 'summary') || T(a, 'title'), T(a, 'title'),
    [...(a.cover_image_url ? [['html', `<img src="${esc(a.cover_image_url)}" alt="${esc(T(a, 'cover_alt') || '')}" width="1600" height="900">`]] : []),
      ['html', byline(a.published_at || a.created_at, a.author, lang)],
      ['html', markdownToHtml(T(a, 'body') || '', { lang, selfSlug: a.slug })],
      ['html', relatedHtml(a)]],
    [{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: T(a, 'title'), inLanguage: lang, description: T(a, 'summary'),
      datePublished: a.published_at || a.created_at, dateModified: a.published_at || a.created_at,
      mainEntityOfPage: SITE + urlPath(`/knowledge-base/${a.slug}`, lang),
      ...(a.cover_image_url ? { image: absImg(a.cover_image_url) } : {}),
      author: authorLd(a.author),
      publisher: { '@type': 'Organization', name: 'NUVsense', logo: { '@type': 'ImageObject', url: `${SITE}/brand/nuvsense-avatar.png` } } },
      ...(extractFaq(T(a, 'body') || '').length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: extractFaq(T(a, 'body') || '').map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : [])],
    { image: absImg(a.cover_image_url), type: 'article' }))

  return { pages, sectors, solutions, details }
}

function renderBlocks(blocks) {
  return blocks.map(([t, c]) => {
    if (t === 'html') return c // ya generado y escapado (markdown.js / plantillas de arriba)
    if (t === 'ul') return `<ul>${c.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
    return `<${t}>${esc(c).replace(/\n/g, '<br>')}</${t}>`
  }).join('\n')
}

let count = 0
for (const lang of ['es', 'en']) {
  const { pages } = buildPages(lang)
  const nav = lang === 'en'
    ? [['/en', 'NUVsense'], ['/en/solutions', 'Solutions'], ['/en/sectors', 'Sectors'], ['/en/services', 'Technical services'], ['/en/lumen', 'Lumen'], ['https://lumen.nuvsense.com', 'Lumen access'], ['/en/contact', 'Contact']]
    : [['/', 'NUVsense'], ['/soluciones', 'Soluciones'], ['/sectores', 'Sectores'], ['/servicios', 'Servicios técnicos'], ['/lumen', 'Lumen'], ['https://lumen.nuvsense.com', 'Acceso a Lumen'], ['/contacto', 'Contacto']]
  for (const p of pages) {
    const url = SITE + (urlPath(p.path, lang) === '/' ? '/' : urlPath(p.path, lang))
    const esUrl = SITE + (p.path === '/' ? '/' : p.path)
    const enUrl = SITE + urlPath(p.path, 'en')
    const defaultTitle = lang === 'en' ? 'NUVsense — Digital Signage, Retail Media and Retail Tech' : 'NUVsense — Digital Signage, Retail Media y Retail Tech'
    const fullTitle = p.title ? seoTitle(p.title) : defaultTitle
    const crumbs = p.path === '/' ? [] : [{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NUVsense', item: SITE + (lang === 'en' ? '/en' : '/') },
        { '@type': 'ListItem', position: 2, name: p.h1, item: url }
      ]
    }]
    const ld = [...crumbs, ...p.extraLd].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n    ')
    const alt = `<link rel="alternate" hreflang="es" href="${esUrl}" />\n    <link rel="alternate" hreflang="en" href="${enUrl}" />\n    <link rel="alternate" hreflang="x-default" href="${esUrl}" />`

    let tpl = template
    if (lang === 'en') {
      tpl = tpl
        .replace(/("description": ")Digital signage, retail media y retail tech:[^"]*(")/, '$1Digital signage, retail media and retail tech: digital signage, content management system, inventory and stock control, and corrective, predictive and preventive maintenance for physical retail.$2')
        .replace('"Cartelería digital"', '"Digital signs"').replace('"Gestión de contenidos digitales"', '"Digital content management"').replace('"Control de inventario"', '"Inventory control"').replace('"Gestión de stock"', '"Stock management"').replace('"Mantenimiento predictivo"', '"Predictive maintenance"').replace('"Mantenimiento preventivo"', '"Preventive maintenance"').replace('"Mantenimiento correctivo"', '"Corrective maintenance"')
    }
    let html = tpl
      .replace('<html lang="es">', `<html lang="${lang}">`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(fullTitle)}$2`)
      .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
      .replace(/(<meta property="og:image" content=")[^"]*(")/, (m, a, b) => (p.image ? `${a}${p.image}${b}` : m))
      .replace(/(<meta property="og:type" content=")[^"]*(")/, (m, a, b) => (p.type ? `${a}${p.type}${b}` : m))
      .replace('</head>', `    <meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_ES'}" />\n    ${alt}\n    ${ld}\n  </head>`)
      .replace('<div id="root"></div>',
        `<div id="root"><main data-prerender style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden"><h1>${esc(p.h1)}</h1>\n${renderBlocks(p.blocks)}\n<p>${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join(' · ')}</p></main></div>`)

    const real = urlPath(p.path, lang)
    const dir = real === '/' ? DIST : join(DIST, real)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
    count++
  }
}

// llms.txt: guía para buscadores de IA (ES y EN)
const es = buildPages('es'); const en = buildPages('en')
const linksOf = (b, lang) => ({
  sol: b.solutions.map((s) => `- [${s.title}](${SITE}${urlPath('/soluciones', lang)}#${s.id}): ${s.points[0]}`).join('\n'),
  serv: b.details.map((d) => `- [${d.title}](${SITE}${urlPath('/servicios/' + d.slug, lang)}): ${d.tagline}`).join('\n'),
  sec: b.sectors.map((s) => `- [${s.title}](${SITE}${urlPath('/sectores/' + s.slug, lang)}): ${s.tagline}`).join('\n')
})
const E = linksOf(es, 'es'); const N = linksOf(en, 'en')
const llms = `# NUVsense

> NUVsense emplea digital signage, data, IA y retail tech para construir experiencias relevantes que convierten, en retail y otros entornos físicos. Articula la metodología Connected Retail Strategy (CRS) y opera sobre Lumen, su plataforma y cerebro matriz. Equipo con 20 años de experiencia y proyectos en España, Portugal, Francia, Italia, Alemania y Reino Unido, además de Norteamérica y Latinoamérica. Contacto: info@altairsense.com
> English: NUVsense uses digital signage, data, AI and retail tech to build relevant experiences that convert, in retail and other physical environments. It articulates the Connected Retail Strategy (CRS) methodology and runs on Lumen, its platform and core brain. A team with 20 years of experience and projects in Spain, Portugal, France, Italy, Germany and the United Kingdom, as well as North America and Latin America. Every page has an English version under ${SITE}/en/

## Soluciones
${E.sol}
- [Servicios técnicos y niveles de servicio](${SITE}/servicios): siete líneas de servicio con página propia, tres niveles (N1 remoto, N2 análisis, N3 fabricante) y SLA de 4 h, 8 h, NBD y 2NBD
${E.serv}
- [Lumen](${SITE}/lumen): ${lumenShort((es_, en_) => es_)}
  English: ${lumenShort((es_, en_) => en_)}
- [Acceso a Lumen](https://lumen.nuvsense.com): aplicación de Lumen para clientes y equipo

## Sectores
${E.sec}

## Empresa
- [Nosotros](${SITE}/nosotros): equipo (operaciones, comercial y mantenimiento), personas, metodología CRS y alianzas estratégicas
- [Partners](${SITE}/partners): ecosistema homologado y enfoque agnóstico, sin sobredimensionar y pensado para las fases siguientes
- [Seguridad y confianza](${SITE}/seguridad): RGPD, AI Act, controles de calidad de la IA y seguridad de la información
- [RetailConnect](https://retailconnect.substack.com): newsletter de Roi Iglesias sobre retail físico, pantallas e IA en tienda
- [Contacto](${SITE}/contacto)

## Contenido
${kb.map((a) => `- [${a.title_es}](${SITE}${urlPath('/knowledge-base/' + a.slug, 'es')}): ${a.summary_es || ''}`).join('\n') || `- [Knowledge Base](${SITE}/knowledge-base)`}
${news.map((n) => `- [${n.title_es}](${SITE}/noticias/${n.slug}): ${n.excerpt_es || ''}`).join('\n')}

## English
### Solutions
${N.sol}
- [Technical services and service levels](${SITE}/en/services): seven service lines with their own page, three levels (N1 remote, N2 analysis, N3 manufacturer) and SLAs of 4 h, 8 h, NBD and 2NBD
${N.serv}
- [Lumen](${SITE}/en/lumen): ${lumenShort((es_, en_) => en_)}
- [Lumen access](https://lumen.nuvsense.com): the Lumen application for clients and team

### Sectors
${N.sec}

### Company
- [About](${SITE}/en/about)
- [Partners](${SITE}/en/partners): vetted ecosystem and agnostic approach, no oversizing, built for the phases ahead
- [Security and trust](${SITE}/en/security): GDPR, AI Act, AI quality and information security controls
- [RetailConnect](https://retailconnect.substack.com): Roi Iglesias's newsletter on physical retail, screens and in-store AI
- [Contact](${SITE}/en/contact)

### Content
${kb.map((a) => `- [${a.title_en || a.title_es}](${SITE}${urlPath('/knowledge-base/' + a.slug, 'en')}): ${a.summary_en || ''}`).join('\n')}
${news.map((n) => `- [${n.title_en || n.title_es}](${SITE}/en/news/${n.slug}): ${n.excerpt_en || ''}`).join('\n')}
`
writeFileSync(join(DIST, 'llms.txt'), llms)
console.log(`prerender: ${count} páginas (ES+EN) + llms.txt`)
