import { useEffect, useRef } from 'react'

const sentences = [
  'IRB Consultant was founded by Itay and Reut Ben Ner, two independent specialists who believe that real expertise still needs real people.',
  'In a world where AI and automation are reshaping how businesses approach finance and technology, we embrace these tools as a genuine advantage.',
  'We use modern technologies, AI workflows, and the latest methodologies to work smarter and deliver better outcomes for our clients.',
  'But at the center of everything we do is human judgment, years of hands-on experience, and a real commitment to the businesses and people we serve.',
  'We are not a large agency.',
  'We are two people, fully invested in your growth.',
]

export default function About() {
  const ref = useRef(null)

  // Signature moment: each sentence brightens as it travels up through the reading zone.
  useEffect(() => {
    const spans = Array.from(ref.current.querySelectorAll('.stmt'))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => s.style.setProperty('--lit', 1))
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      spans.forEach((s) => {
        const r = s.getBoundingClientRect()
        const mid = r.top + Math.min(r.height, vh * 0.3) / 2
        // fully lit by 55% of the viewport, dim below 88%
        const t = (vh * 0.88 - mid) / (vh * 0.33)
        s.style.setProperty('--lit', Math.max(0, Math.min(1, t)).toFixed(3))
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="about" id="about" aria-labelledby="about-h" ref={ref}>
      <div className="wrap">
        <h2 id="about-h" className="section-title">About Us</h2>
        <p className="statement">
          {sentences.map((t) => (
            <span key={t} className="stmt">{t} </span>
          ))}
        </p>
      </div>
    </section>
  )
}
