import { Link } from 'react-router'
import { aboutText, certifications, heroText, specialties, trainingTypes } from '../data/content'
import { Marquee } from '../components/Marquee'
import { Reveal } from '../components/Reveal'
import { Testimonials } from '../components/Testimonials'
import { ButtonLink, buttonClass } from '../components/ui'

const stats = [
  { big: 'Free', small: 'consultation' },
  { big: 'From $61', small: 'per hour' },
  { big: 'Home + online', small: 'train where it suits you' },
]

export function Home() {
  return (
    <>
      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-black text-cream">
        <div
          aria-hidden="true"
          className="hero-img absolute inset-y-0 right-0 w-[66%] bg-cover bg-no-repeat brightness-[.82] contrast-[1.06]"
          style={{ backgroundImage: 'url(/assets/overhead-squat.jpg)', backgroundPosition: '50% 22%' }}
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
        <div className="container-site relative w-full py-24">
          <Reveal className="flex max-w-[600px] flex-col gap-[26px]">
            <span className="eyebrow inline-flex items-center gap-2 self-start">
              <span className="h-2 w-2 animate-pulse-ring rounded-full bg-lime" />
              Personal training in St. Albert, AB
            </span>
            <h1 className="display flex flex-col gap-3 font-[850]">
              <span className="text-[clamp(60px,8vw,112px)] leading-[.86] text-balance">Too Fit Fitness</span>
              <span className="text-[clamp(28px,3vw,44px)] leading-none font-[750] text-lime [font-stretch:85%]">with Jessica Rose</span>
            </h1>
            <p className="max-w-[520px] text-xl leading-[1.55] text-pretty text-[#d6d6cf]">{heroText}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/contact">Book with me</ButtonLink>
              <ButtonLink to="/services" variant="outline" className="px-[26px] py-[15px]">
                Explore services
              </ButtonLink>
            </div>
            <dl className="flex flex-wrap gap-7 border-t border-white/10 pt-2">
              {stats.map((s) => (
                <div key={s.big} className="flex flex-col-reverse gap-0.5 pt-4">
                  <dt className="text-sm text-muted">{s.small}</dt>
                  <dd className="display text-[32px] font-extrabold normal-case">{s.big}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <Marquee />

      <section className="bg-band text-cream">
        <div className="container-site flex flex-col gap-11 py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-[620px] flex-col gap-3.5">
              <span className="eyebrow">Training types</span>
              <h2 className="display text-[clamp(40px,5vw,64px)] leading-[.95] font-extrabold">Find the training that fits you</h2>
              <p className="text-lg leading-[1.55] text-[#bdbdb6]">To learn more about the services available and pricing options, please click the link below.</p>
            </div>
            <Link to="/pricing" className={buttonClass('outlineLime', 'px-6 py-3.5')}>
              Services and pricing →
            </Link>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
            {trainingTypes.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <Link
                  to="/services"
                  className="flex h-full flex-col overflow-hidden rounded-[22px] bg-card transition duration-300 hover:-translate-y-2 hover:bg-card-hover hover:shadow-[0_24px_48px_-16px_rgba(150,215,11,.35)]"
                >
                  <img src={t.img} alt="" loading="lazy" className="block aspect-[4/4.4] w-full object-cover" style={{ objectPosition: t.pos }} />
                  <div className="flex flex-col gap-1.5 px-5 pt-5 pb-[22px]">
                    <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">{t.tag}</span>
                    <span className="display-tight text-2xl leading-[1.05] font-[750]">{t.name}</span>
                    <span className="mt-1.5 text-sm text-dim">{t.priceShort}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-14 py-24">
        <Reveal as="img" src="/assets/gym.jpg" alt="The Too Fit Fitness home gym" loading="lazy" className="block aspect-[5/4] w-full rounded-[28px] object-cover object-[55%_center]" />
        <Reveal className="flex flex-col gap-5" delay={90}>
          <span className="eyebrow">About my services</span>
          <h2 className="display text-[clamp(40px,5vw,60px)] leading-[.95] font-extrabold">For all fitness levels</h2>
          <p className="text-lg leading-relaxed text-pretty text-body">{aboutText}</p>
          <ul className="flex flex-wrap gap-2">
            {specialties.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-surface px-3.5 py-2 text-sm font-semibold">{s}</li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-2">
            <h3 className="eyebrow">Certifications</h3>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
              {certifications.map((c) => (
                <li key={c.title} className="flex items-start gap-3.5 rounded-[18px] border border-white/10 bg-surface px-5 py-[18px]">
                  <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-lime/15">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#96d70b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="9" r="6" />
                      <path d="M8.5 13.9L7 22l5-3 5 3-1.5-8.1" />
                    </svg>
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="display-tight text-[21px] leading-[1.1] font-[750]">{c.title}</span>
                    <span className="text-sm text-muted">{c.org}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <Testimonials />
    </>
  )
}
