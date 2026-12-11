import { useEffect, useState } from 'react'

/** Short branded intro shown while the page first loads. */
export default function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1300)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={`loader ${done ? 'done' : ''}`} aria-hidden="true">
      <div className="text-center">
        <div className="loader-logo gradient-text">&lt;Sirisha /&gt;</div>
        <div className="loader-bar">
          <span />
        </div>
      </div>
    </div>
  )
}
