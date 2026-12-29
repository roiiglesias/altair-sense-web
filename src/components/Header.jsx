import { useState, useEffect, useRef } from 'react'
import { Menu, X, Globe, ChevronDown, ExternalLink, Wrench, Search, Newspaper, BookOpen, Users, Handshake, ShieldCheck, MessageCircle } from 'lucide-react'
import { Link, useRouter } from '../lib/router.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { getSectors } from '../data/sectors.js'
import { solutionSections } from '../data/solutions.js'
import Logo from './Logo.jsx'
import { LUMEN_URL, openQuickContact } from '../lib/links.js'
import { openSearch } from '../lib/search.js'

// Estructura del menú: 5 entradas (Soluciones, Sectores, Lumen, Recursos, Empresa).
// Soluciones y Sectores son paneles con columnas; Recursos y Empresa, listas cortas.
const TECH_IDS = ['digital-signage', 'cms', 'retail-tech', 'retail-media', 'retail-analytics']
const SERVICE_IDS = ['instalacion', 'mantenimiento', 'gestion-contenidos']

const SECTOR_GROUPS = (pick) => [
  { title: pick('Retail', 'Retail'), slugs: ['fashion-retail', 'supermercados', 'sports-apparel'] },
  { title: pick('Salud', 'Health'), slugs: ['farmacias', 'clinicas', 'hospitales'] },
  { title: pick('Servicios y experiencias', 'Services and experiences'), slugs: ['hoteles', 'restauracion', 'viajes', 'inmobiliarias', 'automocion', 'comunicacion-corporativa'] }
]

const SOLUTION_HINT = (pick) => ({
  'digital-signage': pick('Pantallas para escaparate, tienda y LED', 'Screens for shopfront, store and LED'),
  cms: pick('Crear, programar y publicar contenido', 'Create, schedule and publish content'),
  'retail-tech': pick('Tecnología conectada para la tienda', 'Connected technology for the store'),
  'retail-media': pick('Campañas y medición en el punto de venta', 'In-store campaigns and measurement'),
  'retail-analytics': pick('Datos de visitas, afluencia y rendimiento', 'Footfall and performance data'),
  instalacion: pick('Despliegue y puesta en marcha', 'Deployment and commissioning'),
  mantenimiento: pick('Correctivo, preventivo y predictivo', 'Corrective, preventive and predictive'),
  'gestion-contenidos': pick('Operamos tus campañas y contenidos', 'We run your campaigns and content')
})

export default function Header() {
  const { path } = useRouter()
  const { t, pick, toggleLang, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileSection, setMobileSection] = useState(null)

  const sectors = getSectors(pick)
  const solutions = solutionSections(pick)
  const hint = SOLUTION_HINT(pick)
  const byId = Object.fromEntries(solutions.map((s) => [s.id, s]))
  const bySlug = Object.fromEntries(sectors.map((s) => [s.slug, s]))
  const groups = SECTOR_GROUPS(pick)

  const resources = [
    { to: '/noticias', icon: Newspaper, title: t.nav.news, hint: pick('Novedades y RetailConnect', 'Updates and RetailConnect') },
    { to: '/knowledge-base', icon: BookOpen, title: t.nav.kb, hint: pick('Guías, casos de éxito y descargables', 'Guides, case studies and downloads') }
  ]
  const company = [
    { to: '/nosotros', icon: Users, title: t.nav.about, hint: pick('Quiénes somos y cómo trabajamos', 'Who we are and how we work') },
    { to: '/partners', icon: Handshake, title: t.nav.partners, hint: pick('Ecosistema homologado y agnóstico', 'Vetted, agnostic ecosystem') },
    { to: '/seguridad', icon: ShieldCheck, title: pick('Seguridad y confianza', 'Security and trust'), hint: pick('RGPD, AI Act y seguridad de la información', 'GDPR, AI Act and information security') },
    { to: '/contacto', icon: MessageCircle, title: t.nav.contact, hint: pick('Hablemos de tu proyecto', "Let's talk about your project") }
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setMobileSection(null) }, [path])

  const active = {
    solutions: path === '/soluciones' || path === '/servicios' || path.startsWith('/servicios/'),
    sectors: path === '/sectores' || path.startsWith('/sectores/'),
    lumen: path === '/lumen',
    resources: path.startsWith('/noticias') || path.startsWith('/knowledge-base'),
    company: ['/nosotros', '/partners', '/seguridad', '/contacto'].includes(path)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-as-black/95 backdrop-blur border-b border-white/5' : 'bg-as-black'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-5 md:px-8 flex items-center justify-between gap-8 h-[72px]">
        <Link to="/" className="shrink-0">
          <Logo variant="onDark" size="sm" />
        </Link>

        <nav className="hidden xl:flex items-center gap-8 2xl:gap-10 ml-4 2xl:ml-8" aria-label={pick('Principal', 'Main')}>
          <NavMenu label={t.nav.solutions} active={active.solutions} width="w-[40rem]" align="left">
            <div className="grid grid-cols-2 gap-x-2 p-3">
              <div>
                <ColTitle>{pick('Tecnología', 'Technology')}</ColTitle>
                {TECH_IDS.map((id) => byId[id] && (
                  <MenuItem key={id} to={`/soluciones#${id}`} icon={byId[id].icon} title={byId[id].navLabel} hint={hint[id]} />
                ))}
              </div>
              <div>
                <ColTitle>{pick('Servicios', 'Services')}</ColTitle>
                {SERVICE_IDS.map((id) => byId[id] && (
                  <MenuItem key={id} to={`/soluciones#${id}`} icon={byId[id].icon} title={byId[id].navLabel} hint={hint[id]} />
                ))}
                <MenuItem to="/servicios" icon={Wrench} title={pick('Líneas y niveles de servicio', 'Service lines and levels')} hint={pick('Soporte, inventario, conectividad…', 'Support, inventory, connectivity…')} />
              </div>
            </div>
            <PanelFooter to="/soluciones">{pick('Ver todas las soluciones', 'View all solutions')}</PanelFooter>
          </NavMenu>

          <NavMenu label={t.nav.sectors} active={active.sectors} width="w-[46rem]" align="left">
            <div className="grid grid-cols-3 gap-x-2 p-3">
              {groups.map((g) => (
                <div key={g.title}>
                  <ColTitle>{g.title}</ColTitle>
                  {g.slugs.map((slug) => bySlug[slug] && (
                    <MenuItem key={slug} to={`/sectores/${slug}`} icon={bySlug[slug].icon} title={bySlug[slug].title} compact />
                  ))}
                </div>
              ))}
            </div>
            <PanelFooter to="/sectores">{pick('Ver todos los sectores', 'View all sectors')}</PanelFooter>
          </NavMenu>

          <Link
            to="/lumen"
            className={`text-sm font-medium whitespace-nowrap transition-colors ${active.lumen ? 'text-as-lime' : 'text-as-cream/80 hover:text-as-cream'}`}
          >
            {t.nav.lumen}
          </Link>

          <NavMenu label={pick('Recursos', 'Resources')} active={active.resources} width="w-80" align="left">
            <div className="p-2">
              {resources.map((r) => <MenuItem key={r.to} {...r} />)}
            </div>
          </NavMenu>

          <NavMenu label={pick('Empresa', 'Company')} active={active.company} width="w-80" align="left">
            <div className="p-2">
              {company.map((r) => <MenuItem key={r.to} {...r} />)}
            </div>
          </NavMenu>
        </nav>

        <div className="hidden xl:flex items-center gap-4 shrink-0">
          <button
            onClick={openSearch}
            className="flex items-center gap-2 text-as-cream/70 hover:text-as-lime transition-colors rounded-full border border-white/10 hover:border-as-lime/50 pl-3 pr-2.5 py-1.5"
            aria-label={pick('Buscar en la web', 'Search the site')}
          >
            <Search size={15} />
            <span className="hidden 2xl:inline text-xs">{pick('Buscar', 'Search')}</span>
            <kbd className="hidden 2xl:inline text-[10px] font-sans text-as-cream/40 border border-white/15 rounded px-1">/</kbd>
          </button>
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-as-cream/70 hover:text-as-lime transition-colors"
            aria-label="Cambiar idioma / Switch language"
          >
            <Globe size={14} />
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <a
            href={LUMEN_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden 2xl:flex items-center gap-1.5 border border-as-lime/60 text-as-lime text-sm font-bold px-4 py-2 rounded-full hover:bg-as-lime hover:text-as-black transition"
          >
            {pick('Acceso Lumen', 'Lumen access')} <ExternalLink size={13} />
          </a>
          <button
            onClick={openQuickContact}
            className="bg-as-lime text-as-black text-sm font-bold px-5 py-2.5 rounded-full hover:brightness-95 transition"
          >
            {t.cta_contact}
          </button>
        </div>

        <div className="xl:hidden flex items-center gap-3">
          <button
            onClick={openSearch}
            className="text-as-cream/85 hover:text-as-lime"
            aria-label={pick('Buscar en la web', 'Search the site')}
          >
            <Search size={22} />
          </button>
          <a
            href={LUMEN_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 border border-as-lime/60 text-as-lime text-xs font-bold px-3 py-1.5 rounded-full"
          >
            Lumen <ExternalLink size={12} />
          </a>
          <button
            className="text-as-cream"
            onClick={() => setOpen((o) => !o)}
            aria-label={pick('Menú', 'Menu')}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-as-black border-t border-white/10 px-5 pb-6 pt-3 max-h-[calc(100vh-72px)] overflow-y-auto">
          <button
            onClick={() => { setOpen(false); openSearch() }}
            className="w-full flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-as-cream/60 mb-1"
          >
            <Search size={16} className="text-as-lime" /> {pick('Buscar soluciones, sectores, guías…', 'Search solutions, sectors, guides…')}
          </button>
          <nav className="flex flex-col" aria-label={pick('Principal', 'Main')}>
            <MobileAccordion
              label={t.nav.solutions}
              openState={mobileSection === 'solutions'}
              onToggle={() => setMobileSection((s) => (s === 'solutions' ? null : 'solutions'))}
              viewAllTo="/soluciones"
              viewAllLabel={pick('Ver todas', 'View all')}
            >
              <MobileSub>{pick('Tecnología', 'Technology')}</MobileSub>
              {TECH_IDS.map((id) => byId[id] && <MobileLink key={id} to={`/soluciones#${id}`}>{byId[id].navLabel}</MobileLink>)}
              <MobileSub>{pick('Servicios', 'Services')}</MobileSub>
              {SERVICE_IDS.map((id) => byId[id] && <MobileLink key={id} to={`/soluciones#${id}`}>{byId[id].navLabel}</MobileLink>)}
              <MobileLink to="/servicios">{pick('Líneas y niveles de servicio', 'Service lines and levels')}</MobileLink>
            </MobileAccordion>

            <MobileAccordion
              label={t.nav.sectors}
              openState={mobileSection === 'sectors'}
              onToggle={() => setMobileSection((s) => (s === 'sectors' ? null : 'sectors'))}
              viewAllTo="/sectores"
              viewAllLabel={pick('Ver todos', 'View all')}
            >
              {groups.map((g) => (
                <div key={g.title}>
                  <MobileSub>{g.title}</MobileSub>
                  {g.slugs.map((slug) => bySlug[slug] && <MobileLink key={slug} to={`/sectores/${slug}`}>{bySlug[slug].title}</MobileLink>)}
                </div>
              ))}
            </MobileAccordion>

            <Link to="/lumen" className={`py-3 text-base font-medium border-b border-white/5 ${active.lumen ? 'text-as-lime' : 'text-as-cream/85'}`}>
              {t.nav.lumen}
            </Link>

            <MobileAccordion
              label={pick('Recursos', 'Resources')}
              openState={mobileSection === 'resources'}
              onToggle={() => setMobileSection((s) => (s === 'resources' ? null : 'resources'))}
            >
              {resources.map((r) => <MobileLink key={r.to} to={r.to}>{r.title}</MobileLink>)}
            </MobileAccordion>

            <MobileAccordion
              label={pick('Empresa', 'Company')}
              openState={mobileSection === 'company'}
              onToggle={() => setMobileSection((s) => (s === 'company' ? null : 'company'))}
            >
              {company.map((r) => <MobileLink key={r.to} to={r.to}>{r.title}</MobileLink>)}
            </MobileAccordion>
          </nav>
          <a href={LUMEN_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 py-3 text-base font-bold text-as-lime border-b border-white/5">
            {pick('Acceso Lumen', 'Lumen access')} <ExternalLink size={14} />
          </a>
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 text-sm font-bold text-as-cream/70"
            >
              <Globe size={16} />
              {lang === 'es' ? 'English' : 'Español'}
            </button>
            <button
              onClick={() => { setOpen(false); openQuickContact() }}
              className="bg-as-lime text-as-black text-sm font-bold px-5 py-2.5 rounded-full"
            >
              {t.cta_contact}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

// Menú desplegable: se abre al pasar el ratón, con clic/Enter/Espacio y con el teclado (foco dentro).
// Escape lo cierra.
function NavMenu({ label, active, children, width = 'w-72' }) {
  const [openMenu, setOpenMenu] = useState(false)
  const timer = useRef(null)
  const root = useRef(null)
  const { path } = useRouter()

  useEffect(() => { setOpenMenu(false) }, [path])

  const onEnter = () => { clearTimeout(timer.current); setOpenMenu(true) }
  const onLeave = () => { timer.current = setTimeout(() => setOpenMenu(false), 140) }
  const onBlur = (e) => { if (!root.current?.contains(e.relatedTarget)) setOpenMenu(false) }

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onBlur={onBlur}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpenMenu(false) }}
    >
      <button
        type="button"
        aria-expanded={openMenu}
        aria-haspopup="true"
        onClick={() => setOpenMenu((o) => !o)}
        className={`flex items-center gap-1 text-sm font-medium whitespace-nowrap transition-colors ${
          active ? 'text-as-lime' : 'text-as-cream/80 hover:text-as-cream'
        }`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${openMenu ? 'rotate-180' : ''}`} />
      </button>

      {openMenu && (
        <div className={`absolute top-full left-1/2 -translate-x-1/3 pt-3 ${width} max-w-[calc(100vw-2rem)]`}>
          <div className="bg-as-black border border-white/10 rounded-2xl shadow-2xl">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

function ColTitle({ children }) {
  return <p className="px-4 pt-2 pb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-as-cream/40">{children}</p>
}

function MenuItem({ to, icon: Icon, title, hint, compact }) {
  return (
    <Link to={to} className={`flex items-start gap-3 px-4 ${compact ? 'py-2' : 'py-2.5'} rounded-xl hover:bg-white/5 focus-visible:bg-white/5 transition group`}>
      {Icon && <Icon size={17} className="text-as-lime/80 shrink-0 mt-0.5" strokeWidth={1.75} />}
      <span className="min-w-0">
        <span className="block text-sm text-as-cream/90 group-hover:text-as-cream">{title}</span>
        {hint && <span className="block text-xs text-as-cream/45 leading-snug mt-0.5">{hint}</span>}
      </span>
    </Link>
  )
}

function PanelFooter({ to, children }) {
  return (
    <div className="border-t border-white/10 px-3 py-1">
      <Link to={to} className="flex items-center justify-center gap-1.5 text-xs font-bold text-as-lime px-4 py-3 rounded-xl hover:bg-white/5 transition">
        {children}
      </Link>
    </div>
  )
}

function MobileSub({ children }) {
  return <p className="pt-2 pb-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-as-cream/40">{children}</p>
}

function MobileLink({ to, children }) {
  return <Link to={to} className="block py-2 text-sm text-as-cream/75">{children}</Link>
}

function MobileAccordion({ label, openState, onToggle, children, viewAllTo, viewAllLabel }) {
  return (
    <div className="border-b border-white/5">
      <button
        onClick={onToggle}
        aria-expanded={openState}
        className="w-full flex items-center justify-between py-3 text-base font-medium text-as-cream/85"
      >
        {label}
        <ChevronDown size={16} className={`transition-transform ${openState ? 'rotate-180' : ''}`} />
      </button>
      {openState && (
        <div className="pb-3 pl-3 border-l border-white/10 ml-1 mb-2">
          {children}
          {viewAllTo && (
            <Link to={viewAllTo} className="block py-2 text-sm font-bold text-as-lime">
              {viewAllLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
