import { ButtonLink } from './ui'
import { Reveal } from './Reveal'

export function CtaBand() {
  return (
    <section className="container-site py-24">
      <Reveal className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-lime px-8 py-12 md:px-12 md:py-14">
        <h2 className="display max-w-[640px] text-[clamp(36px,4.2vw,56px)] leading-[.95] font-[850] text-balance text-[#111]">
          Call for your free consultation and we'll build a plan around your goals.
        </h2>
        <ButtonLink to="/contact" variant="dark" className="px-[30px] py-[18px] text-[17px]">
          Book with me →
        </ButtonLink>
      </Reveal>
    </section>
  )
}
