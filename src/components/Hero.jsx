import { useEffect, useState } from 'react'
import Counter from './Counter'

// Fixed positions so particles don't jump between renders
const particles = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 2 + (i % 4),
  duration: 9 + ((i * 7) % 10),
  delay: -((i * 13) % 18),
}))

const roles = ['Full Stack Developer', 'Frontend Developer', 'UI/UX Expert', 'Software Tester']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section id="home" className="relative min-h-screen bg-[#0d0d0d] overflow-hidden">
      {/* Rising particles */}
      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              background: i % 3 === 0 ? 'var(--accent-3)' : i % 3 === 1 ? 'var(--accent-2)' : 'var(--accent-1)',
            }}
          />
        ))}
      </div>

      {/* ── Desktop layout: image pinned left ── */}
      <div className="hidden md:block absolute left-0 top-0 h-full w-[45%]">
        <img
          src="/sirisha1.jpeg"
          alt="Sirisha Lakhanapuram"
          className="hero-img h-full w-full object-cover object-top"
        />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#0d0d0d] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0d0d0d] to-transparent" />
      </div>

      {/* ── Mobile layout: image as top banner ── */}
      <div className="md:hidden relative w-full h-72 sm:h-80">
        <img
          src="/sirisha1.jpeg"
          alt="Sirisha Lakhanapuram"
          className="hero-img w-full h-full object-cover object-top"
        />
        {/* fade bottom into page bg */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
        {/* fade top for navbar */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0d0d0d] to-transparent" />
      </div>

      {/* ── Text content ── */}
      {/* Desktop: offset right of image; Mobile: normal flow below image */}
      <div className="relative z-10 md:absolute md:top-40 md:left-0 md:right-0 md:bottom-0 md:flex md:flex-col md:justify-center md:pl-[50%] md:pr-16 px-6 pb-16 pt-4">

        
        {/* <div className="inline-flex items-center gap-2 px-0.5 py-0.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium mb-8 w-fit">
          <span className="w-1.5 h-0.5 bg-green-400 rounded-full animate-pulse" />
          Available for new opportunities
        </div> */}

        {/* Big bold name */}
        <h1 className="hero-in font-black uppercase leading-none mb-5 text-white" style={{ '--d': '1150ms' }}>
          <span className="block text-4xl sm:text-5xl md:text-7xl lg:text-8xl gradient-text">Sirisha</span>
          <span className="block text-2xl sm:text-3xl md:text-5xl lg:text-6xl tracking-widest mt-1">Lakhanapuram</span>
        </h1>

        {/* Typing role */}
        <div className="hero-in text-lg md:text-2xl font-semibold text-slate-300 mb-6 h-8" style={{ '--d': '1350ms' }}>
          <span>{displayed}</span>
          <span className="cursor text-purple-400">|</span>
        </div>

        {/* Tagline */}
        <p className="hero-in text-slate-400 text-sm md:text-base leading-relaxed mb-10 max-w-md" style={{ '--d': '1500ms' }}>
          Crafting elegant, performant web experiences with modern technologies.
          I turn ideas into{' '}
          <span className="text-purple-400 font-semibold">beautiful, functional products</span>.
        </p>

        {/* Buttons */}
        <div className="hero-in flex flex-wrap gap-4 mb-14" style={{ '--d': '1650ms' }}>
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-shine hover:-translate-y-0.5 px-7 py-3.5 rounded-full font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white transition-all duration-200 glow text-sm"
          >
            View My Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="hover:-translate-y-0.5 px-7 py-3.5 rounded-full font-semibold border border-white/20 text-white hover:border-purple-400 hover:text-purple-300 transition-all duration-200 text-sm"
          >
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div className="hero-in flex gap-10" style={{ '--d': '1800ms' }}>
          {[
            { value: 15, suffix: '+', label: 'Projects Built' },
            { value: 9, suffix: '', label: 'Products Supported' },
            { value: 100, suffix: '%', label: 'Commitment' },
          ].map(({ value, suffix, label }) => (
            <div key={label}>
              <div className="text-2xl md:text-3xl font-black gradient-text">
                <Counter to={value} suffix={suffix} delay={1800} />
              </div>
              <div className="text-xs text-slate-500 mt-0.5 font-medium">{label}</div>
            </div>
          ))}
        </div>

      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="hero-in hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors"
        style={{ '--d': '2000ms' }}
        aria-label="Scroll to About section"
      >
        <span className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
          <span className="scroll-dot w-1 h-2 rounded-full bg-current" />
        </span>
        <span className="text-[10px] font-code uppercase tracking-widest">Scroll</span>
      </button>
    </section>
  )
}
