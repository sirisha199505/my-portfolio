const rowOne = [
  'Full Stack Development', 'UI/UX Design', 'Software Testing', 'React', 'Tailwind CSS',
  'Ruby & Roda', 'PostgreSQL', 'Responsive Design', 'QA & Bug Fixing',
]
const rowTwo = [
  'CraveBetter', 'SohamQuiz', 'Tenju Tofu', 'Comfort Cool Systems', 'Daikin Inventory',
  'Himalayan Furniture Mart', 'Abivya Group', 'Srinishtha', 'Vaachakalekhini', 'Arasanapalli',
]

function Row({ items, reverse = false, outlined = false }) {
  // Items are doubled so the loop is seamless
  const all = [...items, ...items]
  return (
    <div className={`marquee overflow-hidden ${reverse ? 'marquee-reverse' : ''}`}>
      <div className="marquee-track">
        {all.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span
              className={
                outlined
                  ? 'px-6 text-2xl md:text-4xl font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] hover:[-webkit-text-stroke:1px_var(--accent-1)] transition-all'
                  : 'px-6 text-lg md:text-2xl font-bold text-slate-300'
              }
            >
              {item}
            </span>
            <span className="text-purple-400 text-xl" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** Two infinite scrolling strips: skills one way, products the other. */
export default function Marquee() {
  return (
    <div className="relative py-10 border-y border-white/5 bg-white/[0.015] -rotate-1 my-6 flex flex-col gap-5 overflow-hidden">
      <Row items={rowOne} />
      <Row items={rowTwo} reverse outlined />
    </div>
  )
}
