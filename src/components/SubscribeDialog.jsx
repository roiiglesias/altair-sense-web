import { useState, useEffect, useRef } from 'react'
import { X, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useRouter, Link } from '../lib/router.jsx'
import { COMPANY } from '../data/legal.js'
import { submitSubscription } from '../lib/subscribe.js'

// Ventana de suscripción a los avisos de Knowledge Base y guías. Se abre con openSubscribe() (src/lib/links.js).
export default function SubscribeDialog() {
  const { pick, lang } = useLang()
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const field = useRef(null)

  useEffect(() => {
    const onOpen = () => { setStatus('idle'); setOpen(true) }
    window.addEventListener('as:open-subscribe', onOpen)
    return () => window.removeEventListener('as:open-subscribe', onOpen)
  }, [])
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    if (!open) return
    setTimeout(() => field.current?.focus(), 30)
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const { ok } = await submitSubscription({ email, website }, { lang, source: `web-suscripcion-kb:${path}`, consent })
    if (ok) { setStatus('sent'); setEmail(''); setConsent(false) } else setStatus('error')
  }

  const link = 'text-as-lime underline underline-offset-2'

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label={pick('Suscribirme', 'Subscribe')}>
      <div className="absolute inset-0 bg-as-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-md bg-as-black border border-white/10 rounded-2xl shadow-2xl p-6 md:p-7 text-as-cream">
        <button onClick={() => setOpen(false)} aria-label={pick('Cerrar', 'Close')} className="absolute top-4 right-4 text-as-cream/60 hover:text-as-cream"><X size={20} /></button>

        {status === 'sent' ? (
          <div className="text-center py-6">
            <CheckCircle2 size={40} className="text-as-lime mx-auto" />
            <h2 className="font-display font-extrabold text-2xl mt-4">{pick('¡Suscripción hecha!', 'You are subscribed!')}</h2>
            <p className="mt-3 text-sm text-as-cream/70">{pick('Te avisaremos cuando publiquemos nuevas guías y contenidos de Knowledge Base. Puedes darte de baja cuando quieras escribiéndonos.', 'We will let you know when we publish new guides and Knowledge Base content. You can unsubscribe at any time by writing to us.')}</p>
            <button onClick={() => setOpen(false)} className="mt-6 bg-as-lime text-as-black text-sm font-bold px-5 py-2.5 rounded-full">{pick('Cerrar', 'Close')}</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="w-11 h-11 rounded-lg bg-as-lime/15 flex items-center justify-center"><Mail size={20} className="text-as-lime" /></div>
            <h2 className="font-display font-extrabold text-2xl">{pick('Recibe nuestras guías', 'Get our guides')}</h2>
            <p className="text-sm text-as-cream/70">{pick('Un aviso por email cuando publiquemos una guía, un caso de éxito o un descargable nuevo en Knowledge Base. Sin spam.', 'An email alert when we publish a new guide, case study or download in Knowledge Base. No spam.')}</p>

            <label className="block">
              <span className="sr-only">Email</span>
              <input
                ref={field}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={pick('tu@empresa.com', 'you@company.com')}
                autoComplete="email"
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm placeholder:text-as-cream/35 focus:border-as-lime outline-none"
              />
            </label>
            {/* campo trampa para bots: oculto a personas */}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" name="website" />

            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-as-cream/70 cursor-pointer">
              <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#B4E33D] cursor-pointer" />
              <span>
                {pick('He leído y acepto la ', 'I have read and accept the ')}
                <Link to="/privacidad" className={link}>{pick('Política de Privacidad', 'Privacy Policy')}</Link>
                {pick(' y consiento recibir por email avisos de nuevas guías y contenidos de NUVsense. Puedo darme de baja en cualquier momento.*', ' and consent to receive email alerts about new NUVsense guides and content. I can unsubscribe at any time.*')}
              </span>
            </label>
            <p className="text-[11px] leading-snug text-as-cream/45">
              <strong>{pick('Información básica: ', 'Basic information: ')}</strong>
              {pick(
                `Responsable: ${COMPANY.name}. Finalidad: enviarte avisos de nuevos contenidos de Knowledge Base. Base jurídica: tu consentimiento. Destinatarios: proveedores de alojamiento y correo que actúan como encargados del tratamiento; no cedemos datos a terceros salvo obligación legal. Derechos: acceso, rectificación, supresión, oposición, limitación y portabilidad, y baja en ${COMPANY.email}.`,
                `Controller: ${COMPANY.name}. Purpose: send you alerts about new Knowledge Base content. Legal basis: your consent. Recipients: hosting and email providers acting as processors; we do not disclose data to third parties except where legally required. Rights: access, rectification, erasure, objection, restriction and portability, and unsubscribing, at ${COMPANY.email}.`
              )}
            </p>

            {status === 'error' && (
              <p className="flex items-center gap-2 text-sm text-red-300"><AlertCircle size={16} /> {pick('No hemos podido guardar tu suscripción. Inténtalo de nuevo o escríbenos.', 'We could not save your subscription. Please try again or write to us.')}</p>
            )}
            <button type="submit" disabled={status === 'sending'} className="w-full flex items-center justify-center gap-2 bg-as-lime text-as-black text-sm font-bold px-5 py-3 rounded-full disabled:opacity-60">
              {status === 'sending' && <Loader2 size={16} className="animate-spin" />} {pick('Suscribirme', 'Subscribe')}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
