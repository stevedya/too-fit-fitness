import { ButtonLink } from '../components/ui'

export function NotFound() {
  return (
    <section className="container-site flex flex-col items-start gap-6 py-32">
      <span className="eyebrow">404</span>
      <h1 className="display text-[clamp(48px,6vw,80px)] leading-[.9] font-[850]">Page not found</h1>
      <p className="text-lg text-body">That page doesn't exist. Head back home to keep going.</p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </section>
  )
}
