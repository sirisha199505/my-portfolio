import { useEffect, useRef, useState } from 'react'

/** Thin gradient bar at the top showing how far the page is scrolled. */
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none">
      <div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, var(--accent-1), var(--accent-2), var(--accent-3))',
          boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.7)',
        }}
      />
    </div>
  )
}

/** Soft accent-coloured light that follows the mouse (desktop only). */
function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let frame
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`
          ref.current.style.opacity = '1'
        }
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none -z-10 opacity-0 transition-opacity duration-700 hidden md:block"
      style={{ background: 'radial-gradient(circle, rgba(var(--accent-rgb), 0.08), transparent 60%)' }}
    />
  )
}

/** Slowly drifting orbs + faint grid behind the whole page. */
function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-grid" />
      <div className="orb w-[480px] h-[480px] top-[10%] left-[-10%]" style={{ background: 'var(--accent-1)' }} />
      <div
        className="orb w-[420px] h-[420px] top-[50%] right-[-8%]"
        style={{ background: 'var(--accent-2)', animationDelay: '-7s' }}
      />
      <div
        className="orb w-[360px] h-[360px] bottom-[-10%] left-[30%]"
        style={{ background: 'var(--accent-3)', animationDelay: '-14s' }}
      />
    </div>
  )
}

export default function Effects() {
  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <ScrollProgress />
    </>
  )
}
