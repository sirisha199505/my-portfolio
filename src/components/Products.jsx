import { useRef, useState } from 'react'
import Reveal from './Reveal'
import Counter from './Counter'

/*
  Products I develop and support.
  status: any of 'live' | 'support' | 'progress' | 'template'
*/
const products = [
  {
    name: 'CraveBetter',
    category: 'E-commerce',
    description: 'Protein bar storefront with product listings, cart and a smooth checkout.',
    url: 'https://cravebetter4u.com/',
    emoji: '💪',
    color: 'from-violet-500 to-purple-500',
    status: ['live', 'support'],
  },
  {
    name: 'SohamQuiz',
    category: 'EdTech · Quiz Platform',
    description: 'Online quiz platform with student login, timed quizzes and score tracking.',
    url: 'https://sohamrobotics.org/quiz/login',
    emoji: '🧠',
    color: 'from-sky-500 to-blue-500',
    status: ['live', 'support'],
  },
  {
    name: 'Soham Robotics',
    category: 'Education · Website',
    description: 'Website for the Soham Robotics programme, with ongoing updates and maintenance.',
    url: 'https://sohamrobotics.org/',
    emoji: '🤖',
    color: 'from-indigo-500 to-sky-500',
    status: ['support'],
  },
  {
    name: 'Tenju Tofu',
    category: 'Food Brand',
    description: 'Brand website for Tenju Tofu, showing the products and the story behind them.',
    url: 'https://tenjutofu.com/',
    emoji: '🥢',
    color: 'from-lime-500 to-emerald-500',
    status: ['live', 'support'],
  },
  {
    name: 'Comfort Cool Systems',
    category: 'Daikin · Business Website',
    description: 'Daikin air-conditioning dealer website with a product showcase and enquiry flow.',
    url: 'https://comfortcoolsystems.in/',
    emoji: '❄️',
    color: 'from-cyan-500 to-blue-500',
    status: ['live', 'support'],
  },
  {
    name: 'Daikin Inventory',
    category: 'Inventory Management',
    description: 'Secure inventory system for tracking stock, products and day-to-day operations.',
    url: 'https://daikin.snst.cloud/login',
    emoji: '📦',
    color: 'from-blue-500 to-indigo-500',
    status: ['live', 'support'],
  },
  {
    name: 'Himalayan Furniture Mart',
    category: 'E-commerce · Furniture',
    description: 'Online furniture showroom with category browsing, product galleries and cart.',
    url: 'https://hf-dev.snst.cloud/',
    emoji: '🪑',
    color: 'from-amber-500 to-orange-500',
    status: ['live', 'support'],
  },
  {
    name: 'Abivya Group',
    category: 'Real Estate',
    description: 'Real estate website showing projects, property details and lead enquiries.',
    url: 'https://www.abivyagroup.com/',
    emoji: '🏡',
    color: 'from-emerald-500 to-teal-500',
    status: ['live', 'support'],
  },
  {
    name: 'Arasanapalli',
    category: 'Web Platform',
    description: 'New web platform, currently in active design and development.',
    url: 'https://arashanapalli.vercel.app/',
    emoji: '🚧',
    color: 'from-orange-500 to-rose-500',
    status: ['progress'],
  },
  {
    name: 'Srinishtha',
    category: 'Company Website',
    description: 'Corporate website for Srinishtha, presenting services, work and contact.',
    url: 'https://www.srinishtha.com/',
    emoji: '🏢',
    color: 'from-purple-500 to-indigo-500',
    status: ['live', 'support'],
  },
  {
    name: 'Vaachakalekhini',
    category: 'Website Template',
    description: 'Reusable, reader-first website template built for content and services.',
    url: 'https://vaachakalekhini.in/',
    emoji: '✍️',
    color: 'from-fuchsia-500 to-pink-500',
    status: ['template'],
  },
]

const statusMeta = {
  live: {
    label: 'Live',
    className: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    dot: 'bg-emerald-400',
    pulse: true,
  },
  support: {
    label: 'Support',
    className: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    icon: '🛠',
  },
  progress: {
    label: 'In Progress',
    className: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    dot: 'bg-amber-400',
    pulse: true,
  },
  template: {
    label: 'Template',
    className: 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/30',
    icon: '◧',
  },
}

const filters = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'support', label: 'Support' },
  { id: 'progress', label: 'In Progress' },
  { id: 'template', label: 'Template' },
]

const countOf = (id) =>
  id === 'all' ? products.length : products.filter((p) => p.status.includes(id)).length

const hostOf = (url) => new URL(url).host.replace(/^www\./, '') + new URL(url).pathname.replace(/\/$/, '')

function StatusBadge({ status }) {
  const meta = statusMeta[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${meta.className}`}
    >
      {meta.dot && (
        <span className="relative flex w-1.5 h-1.5">
          {meta.pulse && <span className={`absolute inset-0 rounded-full ${meta.dot} ping-soft`} />}
          <span className={`relative w-1.5 h-1.5 rounded-full ${meta.dot}`} />
        </span>
      )}
      {meta.icon && <span aria-hidden="true">{meta.icon}</span>}
      {meta.label}
    </span>
  )
}

function ProductCard({ product, index }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="card-in h-full" style={{ '--d': `${index * 70}ms` }}>
      <a
        ref={ref}
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="tilt-card glow-border group relative flex flex-col h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 overflow-hidden hover:border-white/15"
      >
        <div className="spotlight absolute inset-0 pointer-events-none" />
        <div
          className={`absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br ${product.color} opacity-10 blur-2xl group-hover:opacity-25 group-hover:scale-125 transition-all duration-500`}
        />

        {/* Top row */}
        <div className="relative flex items-start justify-between gap-3 mb-5">
          <div
            className={`icon-float bob w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center text-2xl shadow-lg`}
          >
            {product.emoji}
          </div>
          <div className="flex flex-wrap justify-end gap-1.5">
            {product.status.map((s) => (
              <StatusBadge key={s} status={s} />
            ))}
          </div>
        </div>

        {/* Text */}
        <p className="relative font-code text-[11px] uppercase tracking-widest text-slate-500 mb-1.5">
          {product.category}
        </p>
        <h3 className="relative text-xl font-bold text-white mb-2 group-hover:translate-x-1 transition-transform duration-300">
          {product.name}
        </h3>
        <p className="relative text-sm text-slate-400 leading-relaxed mb-6">{product.description}</p>

        {/* Footer link */}
        <div className="relative mt-auto flex items-center justify-between pt-4 border-t border-white/5">
          <span className="font-code text-xs text-slate-500 truncate group-hover:text-slate-300 transition-colors">
            {hostOf(product.url)}
          </span>
          <span
            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-slate-400 group-hover:text-white group-hover:bg-gradient-to-br ${product.color} transition-all duration-300 group-hover:rotate-45`}
            aria-hidden="true"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </a>
    </div>
  )
}

export default function Products() {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? products : products.filter((p) => p.status.includes(filter))

  const stats = [
    { value: products.length, label: 'Products Delivered' },
    { value: countOf('live'), label: 'Live in Production' },
    { value: countOf('support'), label: 'Actively Supported' },
    { value: countOf('progress') + countOf('template'), label: 'In Progress & Templates' },
  ]

  return (
    <section id="products" className="py-20 scroll-mt-20 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-indigo-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-purple-900/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <Reveal className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-code text-purple-400 text-sm font-medium mb-2">Built, shipped &amp; supported</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Products</h2>
            <div className="section-divider" />
          </div>
          <p className="text-slate-400 max-w-md leading-relaxed">
            Real-world products I&apos;ve developed for clients and continue to maintain, from
            storefronts to inventory systems.
          </p>
        </Reveal>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((s, i) => (
            <Reveal key={s.label} variant="zoom" delay={i * 100}>
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 text-center card-hover">
                <div className="text-3xl md:text-4xl font-black gradient-text">
                  <Counter to={s.value} />
                </div>
                <div className="text-xs text-slate-500 font-medium mt-1">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Filter tabs */}
        <Reveal delay={100} className="mb-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter products by status">
            {filters.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                    active
                      ? 'text-white border-transparent bg-gradient-to-r from-purple-600 to-indigo-600 glow-sm scale-105'
                      : 'text-slate-400 border-white/10 bg-white/[0.03] hover:text-white hover:border-white/20'
                  }`}
                >
                  {f.label}
                  <span
                    className={`ml-2 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[10px] font-code ${
                      active ? 'bg-white/20' : 'bg-white/5 text-slate-500'
                    }`}
                  >
                    {countOf(f.id)}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid: keyed on filter so the cards re-animate on change */}
        <Reveal variant="blur">
          <div key={filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((p, i) => (
              <ProductCard key={p.name} product={p} index={i} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
