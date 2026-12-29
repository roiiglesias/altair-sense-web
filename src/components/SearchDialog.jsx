import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { Search, X, CornerDownLeft } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useRouter } from '../lib/router.jsx'
import { supabase } from '../lib/supabaseClient.js'
import { SEARCH_EVENT, buildStaticIndex, articlesToIndex, searchIndex } from '../lib/search.js'

// Buscador interno. Se abre con la lupa del menú, con «/» o con Ctrl/Cmd+K.
// Las páginas fijas se indexan al abrir; las guías y noticias publicadas se piden una sola vez.
// Registro anónimo de lo que se busca (sin IP, sin identificador, sin cookies ni almacenamiento en el
// dispositivo) para saber qué contenido falta o cuesta encontrar. Se descarta cualquier texto que parezca
// un dato personal (correo, teléfono o cifras largas).
function logSearch(query, results, clicked, lang) {
  const text = String(query || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 80)
  if (!supabase || text.length < 2 || /@|https?:|www\./.test(text) || (text.match(/\d/g) || []).length >= 5) return
  supabase.from('search_queries')
    .insert({ query: text, results_count: results, clicked_to: clicked ? String(clicked).slice(0, 200) : null, locale: lang === 'en' ? 'en' : 'es' })
    .then(({ error }) => { if (error) console.warn('search log', error.message) })
}

export default function SearchDialog() {
  const { pick, lang } = useLang()
  const { path, navigate } = useRouter()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [cursor, setCursor] = useState(0)
  const [remote, setRemote] = useState(null) // { kb: [], news: [] }
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const logged = useRef(false)
  const qRef = useRef('')
  const countRef = useRef(0)

  // Una consulta por apertura del buscador: al elegir un resultado o, si no elige ninguno, al cerrarlo.
  const close = useCallback(() => {
    if (!logged.current && qRef.current.trim()) { logged.current = true; logSearch(qRef.current, countRef.current, null, lang) }
    setOpen(false); setQ(''); setCursor(0)
  }, [lang])

  useEffect(() => {
    const onOpen = () => setOpen(true)
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase()
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setOpen(true) }
    }
    window.addEventListener(SEARCH_EVENT, onOpen)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener(SEARCH_EVENT, onOpen); window.removeEventListener('keydown', onKey) }
  }, [])

  useEffect(() => { close() }, [path, close])

  useEffect(() => {
    if (!open) return
    logged.current = false
    setTimeout(() => inputRef.current?.focus(), 30)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  useEffect(() => {
    if (!open || remote || !supabase) return
    let active = true
    Promise.all([
      supabase.from('kb_articles').select('*').eq('is_published', true),
      supabase.from('news_posts').select('*').eq('is_published', true)
    ]).then(([k, n]) => { if (active) setRemote({ kb: k.data || [], news: n.data || [] }) })
      .catch(() => { if (active) setRemote({ kb: [], news: [] }) })
    return () => { active = false }
  }, [open, remote])

  const index = useMemo(() => {
    if (!open) return []
    const base = buildStaticIndex(pick)
    if (!remote) return base
    const hasCases = remote.kb.some((a) => a.category === 'caso-exito')
    const cases = hasCases ? [{ type: pick('Página', 'Page'), title: pick('Casos de éxito', 'Case studies'), desc: pick('Proyectos reales y resultados', 'Real projects and results'), to: '/knowledge-base/casos-de-exito', hay: 'casos de exito case studies knowledge base', hayDesc: '' }] : []
    return [...base, ...cases, ...articlesToIndex(remote.kb, 'kb', lang, pick), ...articlesToIndex(remote.news, 'news', lang, pick)]
  }, [open, remote, lang, pick])

  const results = useMemo(() => searchIndex(index, q), [index, q])
  qRef.current = q
  countRef.current = results.length
  useEffect(() => { setCursor(0) }, [q])

  const suggestions = useMemo(() => {
    const keep = ['/soluciones', '/sectores', '/servicios', '/partners', '/seguridad', '/contacto']
    return index.filter((e) => keep.includes(e.to) && e.type === pick('Página', 'Page'))
  }, [index, pick])

  const go = (e) => {
    if (q.trim() && !logged.current) { logged.current = true; logSearch(q, results.length, e.to, lang) }
    close(); navigate(e.to)
  }

  const onKeyDown = (e) => {
    const list = q.trim() ? results : suggestions
    if (e.key === 'Escape') { e.preventDefault(); close() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(c + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)) }
    else if (e.key === 'Enter' && list[cursor]) { e.preventDefault(); go(list[cursor]) }
  }

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [cursor])

  if (!open) return null
  const list = q.trim() ? results : suggestions

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh]" role="dialog" aria-modal="true" aria-label={pick('Buscar en la web', 'Search the site')}>
      <div className="absolute inset-0 bg-as-black/70 backdrop-blur-sm" onClick={close} />
      <div className="relative w-full max-w-2xl bg-as-black border border-white/10 rounded-2xl shadow-2xl overflow-hidden" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-3 px-5 border-b border-white/10">
          <Search size={18} className="text-as-lime shrink-0" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={pick('Busca soluciones, sectores, guías, noticias…', 'Search solutions, sectors, guides, news…')}
            className="flex-1 bg-transparent py-4 text-base text-as-cream placeholder:text-as-cream/40 outline-none"
            aria-label={pick('Buscar', 'Search')}
            style={{ outline: 'none', boxShadow: 'none' }}
            autoComplete="off"
            spellCheck="false"
          />
          <button onClick={close} aria-label={pick('Cerrar', 'Close')} className="text-as-cream/60 hover:text-as-cream"><X size={20} /></button>
        </div>

        <div ref={listRef} className="max-h-[55vh] overflow-y-auto p-2">
          {!q.trim() && <p className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-as-cream/40">{pick('Accesos rápidos', 'Quick links')}</p>}
          {q.trim() && list.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-as-cream/60">
              {pick('No encontramos nada para', 'We found nothing for')} «{q}».{' '}
              {pick('Prueba con otra palabra o ', 'Try another word or ')}
              <button className="text-as-lime underline underline-offset-4" onClick={() => { close(); navigate('/contacto') }}>{pick('escríbenos', 'write to us')}</button>.
            </div>
          )}
          {list.map((e, i) => (
            <button
              key={`${e.to}-${e.title}-${i}`}
              data-active={i === cursor}
              onMouseEnter={() => setCursor(i)}
              onClick={() => go(e)}
              className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-xl transition ${i === cursor ? 'bg-white/10' : 'hover:bg-white/5'}`}
            >
              <span className="mt-0.5 shrink-0 text-[10px] font-bold uppercase tracking-wide text-as-black bg-as-lime/90 rounded px-1.5 py-0.5">{e.type}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-as-cream truncate">{e.title}</span>
                {e.desc && <span className="block text-xs text-as-cream/55 line-clamp-1">{e.desc}</span>}
              </span>
              {i === cursor && <CornerDownLeft size={14} className="mt-1 text-as-cream/40 shrink-0" />}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center justify-between px-5 py-2.5 border-t border-white/10 text-[11px] text-as-cream/40">
          <span>↑↓ {pick('moverse', 'navigate')} · ↵ {pick('abrir', 'open')} · Esc {pick('cerrar', 'close')}</span>
          <span>{pick('Atajo', 'Shortcut')}: / {pick('o', 'or')} Ctrl/⌘ K</span>
        </div>
      </div>
    </div>
  )
}
