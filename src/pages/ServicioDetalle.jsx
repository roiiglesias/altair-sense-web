import { useLang } from '../i18n/LanguageContext.jsx'
import { Link, buildUrl } from '../lib/router.jsx'
import { Eyebrow } from '../components/Bits.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import { serviceDetails, euFramework, FRAMEWORK_NOTE } from '../data/serviceDetail.js'
import { openQuickContact } from '../lib/links.js'
import { ArrowLeft, ArrowRight, Check, Cpu, UserCheck, HelpCircle, ShieldCheck } from 'lucide-react'
import NotFound from './NotFound.jsx'

export default function ServicioDetalle({ slug }) {
  const { pick, lang } = useLang()
  const all = serviceDetails(pick)
  const s = all.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const fw = euFramework(pick).filter((f) => s.refs.includes(f.key))
  const others = all.filter((x) => x.slug !== slug)

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: pick('Servicios técnicos', 'Technical services'), item: `${SITE_URL}${buildUrl('/servicios', lang)}` },
        { '@type': 'ListItem', position: 2, name: s.title, item: `${SITE_URL}${buildUrl(`/servicios/${s.slug}`, lang)}` }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.intro,
      provider: { '@type': 'Organization', name: 'NUVsense', url: SITE_URL }, areaServed: ['ES', 'PT', 'FR', 'IT', 'DE', 'GB']
    }
  ]

  return (
    <div>
      <Seo title={s.title} description={`${s.tagline} ${s.intro}`.slice(0, 300)} path={`/servicios/${s.slug}`} jsonLd={jsonLd} />

      <section className="bg-as-black text-as-cream py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Link to="/servicios" className="inline-flex items-center gap-2 text-as-lime/80 font-bold text-sm mb-8 hover:text-as-lime transition">
            <ArrowLeft size={16} /> {pick('Servicios técnicos', 'Technical services')}
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <s.icon size={28} className="text-as-lime" strokeWidth={1.75} />
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-as-lime">{s.group}</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl max-w-4xl leading-tight">{s.title}</h1>
          <p className="mt-6 text-xl text-as-lime max-w-3xl leading-snug">{s.tagline}</p>
          <p className="mt-5 text-lg text-as-cream/65 max-w-2xl leading-relaxed">{s.intro}</p>
        </div>
      </section>

      <section className="bg-as-cream py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <Eyebrow tone="moss">{pick('Qué incluye', 'What it includes')}</Eyebrow>
          <ul className="mt-6 grid md:grid-cols-2 gap-4">
            {s.includes.map((p, i) => (
              <li key={i} className="flex gap-3 bg-white border border-as-stone rounded-xl p-5 text-as-black/75 leading-relaxed">
                <Check size={18} className="text-as-moss shrink-0 mt-1" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-as-black text-as-cream py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <Eyebrow>{pick('Nuestro criterio', 'Our criterion')}</Eyebrow>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mt-3 max-w-3xl">
            {pick('Lumen decide qué merece la pena automatizar. Las personas, qué merece la pena personalizar.', 'Lumen decides what is worth automating. People decide what is worth personalising.')}
          </h2>
          <p className="mt-4 text-as-cream/65 max-w-2xl leading-relaxed">
            {pick('No automatizamos por usar IA, sino donde automatizar mejora el resultado. Lo demás lo resuelve una persona con criterio.', 'We do not automate in order to use AI, but where automation improves the result. The rest is handled by a person with judgement.')}
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="border border-white/10 rounded-2xl p-7 bg-white/[0.03]">
              <div className="flex items-center gap-2 text-as-lime text-xs font-bold tracking-[0.2em] uppercase mb-4"><Cpu size={16} /> {pick('Lo automatiza Lumen', 'Lumen automates')}</div>
              <ul className="space-y-2.5 text-sm text-as-cream/80 leading-relaxed">
                {s.automate.map((p, i) => <li key={i} className="flex gap-2.5"><Check size={15} className="text-as-lime shrink-0 mt-0.5" />{p}</li>)}
              </ul>
            </div>
            <div className="border border-white/10 rounded-2xl p-7 bg-white/[0.03]">
              <div className="flex items-center gap-2 text-as-lime text-xs font-bold tracking-[0.2em] uppercase mb-4"><UserCheck size={16} /> {pick('Lo decide una persona', 'A person decides')}</div>
              <ul className="space-y-2.5 text-sm text-as-cream/80 leading-relaxed">
                {s.human.map((p, i) => <li key={i} className="flex gap-2.5"><Check size={15} className="text-as-lime shrink-0 mt-0.5" />{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-as-cream py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10">
          <div>
            <Eyebrow tone="moss">{pick('Hasta dónde llegamos', 'Where we stop')}</Eyebrow>
            <ul className="mt-5 space-y-3 text-as-black/75 leading-relaxed">
              {s.limits.map((p, i) => <li key={i} className="flex gap-2.5"><Check size={16} className="text-as-moss shrink-0 mt-1" />{p}</li>)}
            </ul>
          </div>
          <div>
            <Eyebrow tone="moss">{pick('Preguntas clave', 'Key questions')}</Eyebrow>
            <ul className="mt-5 space-y-3 text-as-black/75 leading-relaxed">
              {s.questions.map((p, i) => <li key={i} className="flex gap-2.5"><HelpCircle size={16} className="text-as-moss shrink-0 mt-1" />{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {fw.length > 0 && (
        <section className="bg-white py-16 md:py-20 border-y border-as-stone">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <Eyebrow tone="moss">{pick('Marco de referencia UE', 'EU reference framework')}</Eyebrow>
            <div className={`grid gap-5 mt-6 ${fw.length === 3 ? 'md:grid-cols-3' : fw.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-xl'}`}>
              {fw.map((f) => (
                <div key={f.key} className="border border-as-stone rounded-2xl p-6 bg-as-cream/50">
                  <div className="flex items-center gap-2 font-display font-extrabold text-as-black mb-2"><ShieldCheck size={18} className="text-as-moss" /> {f.title}</div>
                  <p className="text-sm font-semibold text-as-moss mb-3">{f.lead}</p>
                  <ul className="space-y-2 text-sm text-as-black/70 leading-relaxed">
                    {f.items.map((it, i) => <li key={i}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-as-black/55 max-w-3xl">{FRAMEWORK_NOTE(pick)}</p>
          </div>
        </section>
      )}

      <section className="bg-as-cream py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button onClick={openQuickContact} className="bg-as-lime text-as-black text-sm font-bold px-6 py-3 rounded-full hover:brightness-95 transition">
              {pick('Hablemos de este servicio', "Let's talk about this service")}
            </button>
            <Link to="/servicios#niveles-servicio" className="text-sm font-bold text-as-moss hover:text-as-black inline-flex items-center gap-1.5">
              {pick('Niveles de servicio', 'Service levels')} <ArrowRight size={15} />
            </Link>
          </div>
          <Eyebrow tone="moss">{pick('Otros servicios', 'Other services')}</Eyebrow>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/servicios/${o.slug}`} className="flex items-center gap-3 bg-white border border-as-stone rounded-xl px-4 py-3 hover:border-as-moss transition">
                <o.icon size={18} className="text-as-moss shrink-0" strokeWidth={1.75} />
                <span className="text-sm font-semibold text-as-black">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
