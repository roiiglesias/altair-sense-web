import { RouterProvider, useRouter } from './lib/router.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import CtaStrip from './components/CtaStrip.jsx'
import QuickContact from './components/QuickContact.jsx'
import SearchDialog from './components/SearchDialog.jsx'
import SubscribeDialog from './components/SubscribeDialog.jsx'

import Home from './pages/Home.jsx'
import Soluciones from './pages/Soluciones.jsx'
import Sectores from './pages/Sectores.jsx'
import SectorDetalle from './pages/SectorDetalle.jsx'
import AcercaDe from './pages/AcercaDe.jsx'
import Contacto from './pages/Contacto.jsx'
import Noticias from './pages/Noticias.jsx'
import NoticiaDetalle from './pages/NoticiaDetalle.jsx'
import KnowledgeBase from './pages/KnowledgeBase.jsx'
import KBArticulo from './pages/KBArticulo.jsx'
import Servicios from './pages/Servicios.jsx'
import ServicioDetalle from './pages/ServicioDetalle.jsx'
import Lumen from './pages/Lumen.jsx'
import Partners from './pages/Partners.jsx'
import Legal from './pages/Legal.jsx'
import Seguridad from './pages/Seguridad.jsx'
import NotFound from './pages/NotFound.jsx'

function resolve(path) {
  const clean = path.replace(/\/+$/, '') || '/'

  if (clean === '/') return { Page: Home }
  if (clean === '/soluciones') return { Page: Soluciones }
  if (clean === '/sectores') return { Page: Sectores }
  if (clean === '/servicios') return { Page: Servicios }
  if (clean === '/lumen') return { Page: Lumen }
  if (clean === '/nosotros') return { Page: AcercaDe }
  if (clean === '/contacto') return { Page: Contacto }
  if (clean === '/noticias') return { Page: Noticias }
  if (clean === '/knowledge-base') return { Page: KnowledgeBase, props: { tab: 'articulos' } }
  if (clean === '/knowledge-base/casos-de-exito') return { Page: KnowledgeBase, props: { tab: 'casos' } }
  if (clean === '/knowledge-base/descargables') return { Page: KnowledgeBase, props: { tab: 'descargables' } }
  if (clean === '/partners') return { Page: Partners }
  if (clean === '/seguridad') return { Page: Seguridad }
  if (clean === '/aviso-legal') return { Page: Legal, props: { kind: 'aviso-legal' } }
  if (clean === '/privacidad') return { Page: Legal, props: { kind: 'privacidad' } }
  if (clean === '/cookies') return { Page: Legal, props: { kind: 'cookies' } }

  const newsMatch = clean.match(/^\/noticias\/([^/]+)$/)
  if (newsMatch) return { Page: NoticiaDetalle, props: { slug: newsMatch[1] } }

  const kbMatch = clean.match(/^\/knowledge-base\/([^/]+)$/)
  if (kbMatch) return { Page: KBArticulo, props: { slug: kbMatch[1] } }

  const serviceMatch = clean.match(/^\/servicios\/([^/]+)$/)
  if (serviceMatch) return { Page: ServicioDetalle, props: { slug: serviceMatch[1] } }

  const sectorMatch = clean.match(/^\/sectores\/([^/]+)$/)
  if (sectorMatch) return { Page: SectorDetalle, props: { slug: sectorMatch[1] } }

  return { Page: NotFound }
}

function Shell() {
  const { path } = useRouter()
  const { Page, props } = resolve(path)

  return (
    <div className="min-h-screen flex flex-col bg-as-cream">
      <Header />
      <main className="flex-1">
        <Page {...(props || {})} />
      </main>
      <CtaStrip />
      <Footer />
      <QuickContact />
      <SearchDialog />
      <SubscribeDialog />
    </div>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <LanguageProvider>
        <Shell />
      </LanguageProvider>
    </RouterProvider>
  )
}
