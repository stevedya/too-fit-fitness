import { useState, type FormEvent } from 'react'
import { EMAIL, PHONE, PHONE_HREF, interests } from '../data/content'
import { Reveal } from '../components/Reveal'
import { buttonClass } from '../components/ui'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'rounded-[14px] border-[1.5px] border-[#333] bg-[#0f0f0f] px-4 py-[15px] text-base text-text outline-none transition-colors placeholder:text-[#77776f] focus:border-lime focus:bg-ink'

export function Contact() {
  const [interest, setInterest] = useState(interests[0])
  const [status, setStatus] = useState<Status>('idle')

  // Netlify Forms: POST url-encoded fields, including form-name, to any static path
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setInterest(interests[0])
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-12 pt-[72px] pb-24">
      <Reveal className="flex flex-col gap-7">
        <span className="eyebrow">Contact me</span>
        <h1 className="display text-[clamp(52px,6.4vw,88px)] leading-[.92] font-[850]">Have a question or just want to chat?</h1>
        <p className="text-[19px] text-body">Contact me below for your free consultation!</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
          <a href={PHONE_HREF} className="flex flex-col gap-1.5 rounded-[22px] border border-lime/40 bg-surface p-6 transition-colors hover:bg-card">
            <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">Call me</span>
            <span className="display-tight text-[26px] font-[750]">{PHONE}</span>
          </a>
          <a href={`mailto:${EMAIL}`} className="flex flex-col gap-1.5 rounded-[22px] border border-white/10 bg-surface p-6 transition-colors hover:bg-card">
            <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">Email me</span>
            <span className="display-tight text-[22px] font-[750] break-all">{EMAIL}</span>
          </a>
        </div>
        <div className="overflow-hidden rounded-[22px] border border-white/10">
          <iframe
            title="Map of St. Albert, AB"
            src="https://www.google.com/maps?q=St.+Albert,+AB&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block aspect-[16/8] w-full [filter:invert(.9)_hue-rotate(180deg)_grayscale(.3)]"
          />
        </div>
      </Reveal>

      <Reveal delay={90} className="flex flex-col gap-5 rounded-[28px] border border-white/5 bg-surface p-6 sm:p-10">
        {status === 'sent' ? (
          <div className="flex flex-col items-start gap-4 py-10" role="status">
            <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-[26px] font-extrabold text-[#111]">✓</span>
            <h2 className="display-tight text-[32px] font-[750]">Thanks, message sent!</h2>
            <p className="text-[17px] leading-relaxed text-muted">I'll get back to you soon to set up your free consultation.</p>
            <button type="button" onClick={() => setStatus('idle')} className="font-bold text-lime hover:text-text">
              Send another →
            </button>
          </div>
        ) : (
          <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="flex flex-col gap-5">
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <h2 className="display-tight text-[30px] font-[750]">Send a message</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Name
                <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Email
                <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={field} />
              </label>
            </div>
            <fieldset className="flex flex-col gap-2 text-sm font-semibold">
              <legend className="mb-2">I'm interested in</legend>
              <input type="hidden" name="interest" value={interest} />
              <div className="flex flex-wrap gap-2">
                {interests.map((l) => {
                  const active = l === interest
                  return (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setInterest(l)}
                      className={`rounded-full border-[1.5px] px-3.5 py-[9px] text-sm font-semibold transition-colors ${
                        active ? 'border-lime bg-lime text-[#111]' : 'border-[#333] bg-[#0f0f0f] text-text hover:border-[#555]'
                      }`}
                    >
                      {l}
                    </button>
                  )
                })}
              </div>
            </fieldset>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Message
              <textarea name="message" rows={5} required placeholder="Tell me a little about your goals" className={`${field} resize-y`} />
            </label>
            {status === 'error' && (
              <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
                Sorry, that didn't go through. Please try again, or call {PHONE}.
              </p>
            )}
            <button type="submit" disabled={status === 'sending'} className={buttonClass('lime', 'py-[17px] text-base disabled:opacity-60')}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}
