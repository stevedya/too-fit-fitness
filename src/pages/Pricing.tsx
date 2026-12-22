import { useState } from 'react'
import { Link } from 'react-router'
import { PHONE, PHONE_HREF, homeGymText, onlineText, priceLabels, prices } from '../data/content'
import { Reveal } from '../components/Reveal'
import { Toggle, buttonClass } from '../components/ui'

type Loc = 'home' | 'online'
type Kind = keyof typeof prices

export function Pricing() {
  const [loc, setLoc] = useState<Loc>('home')
  const [kind, setKind] = useState<Kind>('personal')
  const list = prices[kind]

  return (
    <>
      <Reveal as="section" className="container-site flex flex-col gap-5 pt-[72px] pb-10">
        <span className="eyebrow">Pricing</span>
        <h1 className="display max-w-[900px] text-[clamp(40px,7vw,96px)] leading-[.9] font-[850]">Increase your accountability and save</h1>
        <p className="max-w-[720px] text-[19px] leading-relaxed text-body">
          By increasing your number of sessions each week, you are increasing your accountability, pursuing your goals, and saving!
        </p>
      </Reveal>

      <section className="container-site flex flex-wrap items-start gap-6 pb-24">
        <Reveal as="aside" className="flex max-w-full flex-[1_1_300px] flex-col gap-7 rounded-[28px] border border-white/10 bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">1 · Choose a training option</span>
            <Toggle
              stretch
              label="Training option"
              value={loc}
              onChange={setLoc}
              options={[
                { value: 'home', label: 'In home' },
                { value: 'online', label: 'Online' },
              ]}
            />
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">2 · Choose a training type</span>
            <Toggle
              stretch
              label="Training type"
              value={kind}
              onChange={setKind}
              options={[
                { value: 'personal', label: 'Personal' },
                { value: 'partner', label: 'Partner' },
              ]}
            />
          </div>
          <div className="flex flex-col gap-1.5 rounded-[18px] bg-card p-[18px]">
            <span className="font-bold">A minimum 3-month contract is required to ensure consistency and progress.</span>
            <span className="text-sm text-dim">*All pricing is subject to GST</span>
          </div>
          <Link to="/contact" className={buttonClass('lime', 'py-4')}>
            Book a free consult
          </Link>
        </Reveal>

        <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-6">
          {loc === 'home' ? (
            <>
              <Reveal className="rounded-[28px] bg-surface px-6 py-3 sm:px-8">
                <ul key={kind} aria-live="polite">
                  {priceLabels.map((label, i) => (
                    <li
                      key={label}
                      className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 py-[22px] last:border-b-0 motion-safe:animate-[price-in_.42s_cubic-bezier(.2,.7,.2,1)_backwards]"
                      style={{ animationDelay: `${i * 45}ms` }}
                    >
                      <div className="flex flex-col gap-1.5">
                        <span className="display-tight text-[26px] font-[750]">{label}</span>
                        {i > 0 && (
                          <span className="self-start rounded-full bg-lime/15 px-2.5 py-1 text-[13px] font-bold text-lime-soft">
                            Save ${list[0] - list[i]} per session
                          </span>
                        )}
                      </div>
                      <span className="flex items-baseline gap-1.5">
                        <span className="display text-5xl leading-none font-[850]">${list[i]}</span>
                        <span className="text-[15px] text-dim">{i === 0 ? 'single' : '/ session'}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] items-center gap-6 rounded-[28px] bg-band p-6 sm:p-8">
                <div className="flex flex-col gap-2.5">
                  <h2 className="display-tight text-2xl font-[750]">Inside the home gym</h2>
                  <p className="text-[15px] leading-relaxed text-pretty text-body">{homeGymText}</p>
                </div>
                <img src="/assets/curl.jpg" alt="Dumbbell curl in the home gym" loading="lazy" className="block aspect-[4/3] w-full rounded-[20px] object-cover object-[center_40%]" />
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-[18px] rounded-[28px] bg-surface p-6 sm:p-10">
              <h2 className="display-tight text-[32px] font-[750]">Online training</h2>
              <p className="max-w-[640px] text-[17px] leading-[1.65] text-body">{onlineText}</p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/contact" className={buttonClass('light', 'px-6 py-3.5')}>
                  Contact me for online pricing
                </Link>
                <span className="text-[15px] text-muted">
                  or call <a href={PHONE_HREF} className="text-lime hover:underline">{PHONE}</a>
                </span>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
