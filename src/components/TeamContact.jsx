import { useState, useEffect, useRef } from 'react'
import { X, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { submitLead } from '../lib/submitLead.js'
import Consent from './Consent.jsx'

const empty = { name: '', email: '', company: '', phone: '', message: '', website: '' }

// Formulario para escribir a una persona del equipo. El destinatario viaja al inicio del mensaje
// («[Para: Nombre · Cargo]») y en el origen del lead (web-equipo:<id>), para que quien lo reciba en Lumen
// sepa a quién iba dirigido.
export default function TeamContact({ member, onClose }) {
  const { pick, lang } = useLang()
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [consent, setConsent] = useState(false)
  const firstField = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    setTimeout(() => firstField.current?.focus(), 50)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const to = `[${pick('Para', 'To')}: ${member.name} · ${member.role}]`
    const payload = { ...form, rawMessage: `${to}\n${form.message}`, message: `${to}\n${form.message}` }
    const { ok } = await submitLead(payload, { lang, source: `web-equipo:${member.id}`, consent })
    if (!ok) { setStatus('error'); return }
    setStatus('sent')
    setForm(empty)
    setConsent(false)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true" aria-label={member.contactLabel}>
      <div className="absolute inset-0 bg-as-black/60" onClick={onClose} />
      <div className="relative w-full sm:w-[440px] bg-as-black text-as-cream rounded-t-3xl sm:rounded-3xl border border-white/10 shadow-2xl p-6 max-h-[92vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-as-cream/60 hover:text-as-cream" aria-label="Cerrar / Close">
          <X size={20} />
        </button>

        {status === 'sent' ? (
          <div className="flex flex-col items-center text-center py-8">
            <CheckCircle2 size={44} className="text-as-lime mb-4" />
            <h3 className="font-display font-extrabold text-2xl mb-2">{pick('Mensaje enviado', 'Message sent')}</h3>
            <p className="text-as-cream/65 text-sm">{pick('Te respondemos en 24-48h laborables.', "We'll reply within 24-48 business hours.")}</p>
            <button onClick={onClose} className="mt-6 text-sm font-bold text-as-lime">{pick('Cerrar', 'Close')}</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="flex items-center gap-3 pr-8 pb-1">
              <img src={`${member.photo}.jpg`} alt={member.name} className="h-14 w-14 rounded-full object-cover object-top border border-white/15" />
              <div>
                <h3 className="font-display font-extrabold text-xl leading-tight">{member.name}</h3>
                <p className="text-xs tracking-[0.16em] uppercase text-as-lime mt-0.5">{member.role}</p>
              </div>
            </div>
            <p className="text-sm text-as-cream/60">{pick('Cuéntanos qué necesitas y te respondemos.', 'Tell us what you need and we will reply.')}</p>
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
              <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} /></label>
            </div>
            <input ref={firstField} name="name" required value={form.name} onChange={onChange}
              placeholder={pick('Nombre*', 'Name*')} className={inputCls} />
            <input name="email" type="email" required value={form.email} onChange={onChange}
              placeholder="Email*" className={inputCls} />
            <div className="grid grid-cols-2 gap-3">
              <input name="company" value={form.company} onChange={onChange}
                placeholder={pick('Empresa', 'Company')} className={inputCls} />
              <input name="phone" value={form.phone} onChange={onChange}
                placeholder={pick('Teléfono', 'Phone')} className={inputCls} />
            </div>
            <textarea name="message" required rows={4} value={form.message} onChange={onChange}
              placeholder={pick('¿En qué podemos ayudarte?*', 'How can we help?*')} className={`${inputCls} resize-none`} />

            <Consent checked={consent} onChange={setConsent} dark />

            {status === 'error' && (
              <div className="flex items-center gap-2 text-sm text-red-300 bg-red-500/10 border border-red-400/30 rounded-lg px-3 py-2">
                <AlertCircle size={16} />
                {pick('No se ha podido enviar. Inténtalo de nuevo.', 'Could not send. Please try again.')}
              </div>
            )}

            <button type="submit" disabled={status === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 bg-as-lime text-as-black font-bold px-6 py-3 rounded-full hover:brightness-95 transition disabled:opacity-60">
              {status === 'sending' && <Loader2 size={18} className="animate-spin" />}
              {pick('Enviar', 'Send')}
            </button>

            <a href="mailto:info@altairsense.com" className="flex items-center justify-center gap-2 text-xs text-as-cream/55 hover:text-as-lime transition pt-1">
              <Mail size={14} /> info@altairsense.com
            </a>
          </form>
        )}
      </div>
    </div>
  )
}

const inputCls = 'w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-as-cream placeholder:text-as-cream/40 focus:border-as-lime focus:ring-1 focus:ring-as-lime outline-none transition'
