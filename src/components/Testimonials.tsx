import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/content'
import { Reveal } from './Reveal'

function Arrow({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

// Reviews longer than this get clamped on mobile
const LONG = 320

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)
  const [expanded, setExpanded] = useState<string | null>(null)
  const count = testimonials.length

  // Keep the dots in sync when the carousel is swiped (mobile only)
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const cards = el.children
      if (cards.length < 2) return
      const step = (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft
      if (step > 0) setSlide(Math.round(el.scrollLeft / step))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    const next = (i + count) % count
    const cards = el.children
    el.scrollTo({ left: (cards[next] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft, behavior: 'smooth' })
    setSlide(next)
  }

  return (
    <section className="bg-band">
      <div className="container-site flex flex-col gap-10 py-24">
        <Reveal className="flex flex-col gap-3">
          <span className="eyebrow">My happy clients</span>
          <h2 className="display text-[clamp(40px,5vw,60px)] leading-[.95] font-extrabold">Success stories</h2>
        </Reveal>

        <Reveal className="flex flex-col gap-6">
          <div ref={track} className="stories" aria-label="Client testimonials">
            {testimonials.map((q) => (
              <figure
                key={q.who}
                className="flex flex-col justify-between gap-5 rounded-[22px] bg-surface p-7 transition duration-300 hover:-translate-y-1.5 hover:-rotate-[.4deg] hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,.7)]"
              >
                <span aria-hidden="true" className="h-6 font-display text-[56px] leading-[.6] font-black text-lime">“</span>
                <div className="flex flex-1 flex-col items-start gap-2">
                  <blockquote
                    className={`text-base leading-relaxed text-pretty text-[#d6d6cf] ${expanded === q.who ? '' : 'max-[700px]:line-clamp-[9]'}`}
                  >
                    {q.text}
                  </blockquote>
                  {q.text.length > LONG && (
                    <button
                      type="button"
                      aria-expanded={expanded === q.who}
                      onClick={() => setExpanded(expanded === q.who ? null : q.who)}
                      className="text-sm font-bold text-lime min-[701px]:hidden"
                    >
                      {expanded === q.who ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>
                <figcaption className="flex items-center gap-2.5 text-sm font-bold">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs text-lime">{q.who}</span>
                  Too Fit client
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 min-[701px]:hidden">
            <button type="button" aria-label="Previous testimonial" onClick={() => goTo(slide - 1)} className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/15 bg-surface">
              <Arrow dir="prev" />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {testimonials.map((q, i) => (
                <button
                  key={q.who}
                  type="button"
                  aria-label={`Show testimonial ${i + 1} of ${count}`}
                  aria-current={i === slide}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === slide ? 'w-[22px] bg-lime' : 'w-2 bg-[#444]'}`}
                />
              ))}
            </div>
            <button type="button" aria-label="Next testimonial" onClick={() => goTo(slide + 1)} className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/15 bg-surface">
              <Arrow dir="next" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
