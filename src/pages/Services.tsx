import { useState } from 'react'
import { Link } from 'react-router'
import { aboutText, trainingOptions, trainingTypes } from '../data/content'
import { Reveal } from '../components/Reveal'
import { Toggle, buttonClass } from '../components/ui'

type Opt = keyof typeof trainingOptions

export function Services() {
  const [opt, setOpt] = useState<Opt>('inhome')
  const current = trainingOptions[opt]

  return (
    <>
      <section className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-14 pt-[72px] pb-20">
        <Reveal className="flex flex-col gap-[22px]">
          <span className="eyebrow">Services</span>
          <h1 className="display text-[clamp(56px,7vw,96px)] leading-[.9] font-[850]">About my services</h1>
          <p className="text-[19px] leading-relaxed text-pretty text-body">{aboutText}</p>
        </Reveal>
        <Reveal as="img" delay={90} src="/assets/jessica.jpg" alt="Jessica Rose" className="block aspect-square w-full rounded-[28px] object-cover object-[center_30%]" />
      </section>

      <section className="container-site pb-24">
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-10 rounded-[28px] bg-surface p-6 sm:p-10">
          <div className="flex flex-col gap-[18px]">
            <h2 className="display text-[44px] leading-[.95] font-extrabold">Training options</h2>
            <p className="text-muted">Please select a training option below to learn more about it.</p>
            <Toggle
              label="Training option"
              value={opt}
              onChange={setOpt}
              options={[
                { value: 'inhome', label: 'In home' },
                { value: 'online', label: 'Online' },
              ]}
            />
          </div>
          <div className="flex flex-col gap-4" aria-live="polite">
            <h3 className="display-tight text-[28px] font-[750]">{current.title}</h3>
            <p className="text-[17px] leading-[1.65] text-pretty text-body">{current.text}</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-band text-cream">
        <div className="container-site flex flex-col gap-10 py-24">
          <Reveal className="flex flex-col gap-3.5">
            <span className="eyebrow">Training types</span>
            <h2 className="display text-[clamp(40px,5vw,64px)] leading-[.95] font-extrabold">Call for your free consultation</h2>
            <p className="text-lg text-[#bdbdb6]">Or use the book now button to get started</p>
          </Reveal>
          <div className="flex flex-col gap-4">
            {trainingTypes.map((t) => (
              <Reveal
                as="article"
                key={t.name}
                className="grid overflow-hidden rounded-3xl bg-card md:min-h-[300px] md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)_260px]"
              >
                <img src={t.img} alt="" loading="lazy" className="block h-56 w-full object-cover md:h-full" style={{ objectPosition: t.pos }} />
                <div className="flex min-w-0 flex-col gap-3.5 p-6 sm:p-8">
                  <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">{t.tag}</span>
                  <h3 className="display-tight text-[32px] leading-none font-[750]">{t.name}</h3>
                  <p className="leading-relaxed text-pretty text-[#cfcfc8]">{t.desc}</p>
                  <div className="mt-auto flex gap-2 pt-2">
                    {t.home && <span className="rounded-full border border-[#3a3a3a] px-3 py-1.5 text-[13px] font-semibold">In home</span>}
                    {t.online && <span className="rounded-full border border-[#3a3a3a] px-3 py-1.5 text-[13px] font-semibold">Online</span>}
                  </div>
                </div>
                <div className="flex min-w-0 flex-col justify-between gap-5 border-t border-[#2a2a2a] p-6 sm:p-8 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l">
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] font-semibold tracking-[.06em] text-dim uppercase">{t.priceLabel}</span>
                    <span className="display text-[56px] leading-none font-[850] text-lime normal-case">{t.price}</span>
                    <span className="text-sm text-dim">{t.unit}</span>
                  </div>
                  <Link to="/contact" className={buttonClass('lime', 'px-5 py-3.5')}>
                    {t.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site pt-20">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-2">
            <h2 className="display text-[44px] font-extrabold">Pricing charts</h2>
            <p className="text-[17px] text-muted">Interested in more detailed pricing information?</p>
          </div>
          <Link to="/pricing" className={buttonClass('light', 'px-7 py-4')}>
            See pricing charts →
          </Link>
        </div>
      </section>
    </>
  )
}
