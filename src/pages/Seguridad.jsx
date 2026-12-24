import { useLang } from '../i18n/LanguageContext.jsx'
import { Link } from '../lib/router.jsx'
import { Eyebrow } from '../components/Bits.jsx'
import Seo from '../components/Seo.jsx'
import { seguridadPage } from '../data/seguridad.js'

export default function Seguridad() {
  const { pick } = useLang()
  const c = seguridadPage(pick)

  return (
    <div>
      <Seo title={c.seoTitle} description={c.seoDescription} path="/seguridad" />
      <section className="bg-as-black text-as-cream py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mt-4 max-w-3xl">{c.h1}</h1>
          <p className="mt-6 text-lg text-as-cream/65 max-w-3xl leading-relaxed">{c.lead}</p>
        </div>
      </section>

      <section className="bg-as-cream py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 md:gap-14">
          {c.sections.map((s) => (
            <article key={s.id} id={s.id}>
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-as-black">{s.title}</h2>
              <p className="mt-3 text-as-black/70 leading-relaxed">{s.lead}</p>
              <ul className="mt-5 space-y-3">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3 text-as-black/80 leading-relaxed">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-as-lime" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-5 md:px-8 mt-16 pt-10 border-t border-as-black/10">
          <p className="text-as-black/75 max-w-3xl leading-relaxed">{c.closing}</p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            <Link to="/contacto" className="underline underline-offset-4 hover:text-as-black/60">{pick('Contacto', 'Contact')}</Link>
            <Link to="/privacidad" className="underline underline-offset-4 hover:text-as-black/60">{pick('Política de privacidad', 'Privacy policy')}</Link>
            <Link to="/partners" className="underline underline-offset-4 hover:text-as-black/60">{pick('Partners homologados', 'Vetted partners')}</Link>
            <Link to="/lumen" className="underline underline-offset-4 hover:text-as-black/60">Lumen</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
