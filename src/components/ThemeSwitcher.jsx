import { useEffect, useRef, useState } from 'react'

const themes = [
  { id: 'violet', name: 'Violet', colors: ['#a855f7', '#6366f1'] },
  { id: 'ocean', name: 'Ocean', colors: ['#22d3ee', '#3b82f6'] },
  { id: 'sunset', name: 'Sunset', colors: ['#f97316', '#f43f5e'] },
  { id: 'emerald', name: 'Emerald', colors: ['#10b981', '#14b8a6'] },
  { id: 'rose', name: 'Rose', colors: ['#ec4899', '#c084fc'] },
]

const STORAGE_KEY = 'portfolio-theme'

function applyTheme(id, animate) {
  const root = document.documentElement
  if (animate) {
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 600)
  }
  if (id === 'violet') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', id)
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'violet'
    } catch {
      return 'violet'
    }
  })
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    applyTheme(theme, false)
  }, [theme])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (id) => {
    applyTheme(id, true)
    setTheme(id)
    try {
      localStorage.setItem(STORAGE_KEY, id)
    } catch {
      /* storage unavailable – theme still applies for this visit */
    }
  }

  return (
    <div ref={panelRef} className="fixed bottom-6 left-6 z-50">
      {/* Panel */}
      <div
        className={`absolute bottom-16 left-0 w-52 rounded-2xl border border-white/10 bg-[#111118]/95 nav-blur p-3 shadow-2xl origin-bottom-left transition-all duration-300 ${
          open ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-3 pointer-events-none'
        }`}
        role="dialog"
        aria-label="Choose a colour theme"
      >
        <p className="px-2 pt-1 pb-2 text-[11px] font-code uppercase tracking-widest text-slate-500">
          Theme
        </p>
        <ul className="flex flex-col gap-1">
          {themes.map((t) => (
            <li key={t.id}>
              <button
                onClick={() => choose(t.id)}
                className={`w-full flex items-center gap-3 px-2 py-2 rounded-xl text-sm transition-colors ${
                  theme === t.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
                aria-pressed={theme === t.id}
              >
                <span
                  className="w-6 h-6 rounded-full ring-2 ring-white/10"
                  style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}
                />
                {t.name}
                {theme === t.id && <span className="ml-auto text-xs">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="group w-12 h-12 rounded-full flex items-center justify-center text-white glow transition-transform duration-300 hover:scale-110"
        style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
        aria-label="Change colour theme"
        aria-expanded={open}
      >
        <svg
          className={`w-5 h-5 transition-transform duration-500 ${open ? 'rotate-180' : 'group-hover:rotate-45'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      </button>
    </div>
  )
}
