import { Link, type LinkProps } from 'react-router'

const base = 'inline-flex items-center justify-center rounded-full font-bold transition duration-300 hover:-translate-y-0.5'

const variants = {
  lime: 'bg-lime text-[#111] hover:bg-cream',
  light: 'bg-cream text-[#111] hover:bg-lime',
  outline: 'border-[1.5px] border-cream/50 text-cream hover:bg-white/10',
  outlineLime: 'border-[1.5px] border-lime text-lime hover:bg-lime hover:text-[#111]',
  dark: 'bg-[#111] text-lime hover:bg-[#17502c] hover:text-white',
}

type Variant = keyof typeof variants

export function ButtonLink({ variant = 'lime', className = '', ...props }: LinkProps & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} px-7 py-4 text-base ${className}`} {...props} />
}

export function buttonClass(variant: Variant, extra = '') {
  return `${base} ${variants[variant]} ${extra}`
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`eyebrow ${className}`}>{children}</span>
}

type ToggleOption<T extends string> = { value: T; label: string }

export function Toggle<T extends string>({
  options,
  value,
  onChange,
  label,
  stretch = false,
}: {
  options: ToggleOption<T>[]
  value: T
  onChange: (v: T) => void
  label: string
  stretch?: boolean
}) {
  return (
    <div role="radiogroup" aria-label={label} className={`flex gap-1 rounded-full bg-ink p-1 ${stretch ? '' : 'self-start'}`}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`rounded-full px-6 py-3 font-bold transition-colors duration-300 ${stretch ? 'flex-1' : ''} ${
              active ? 'bg-lime text-[#111]' : 'text-muted hover:text-text'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
