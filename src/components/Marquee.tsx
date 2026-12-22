import { marqueeItems } from '../data/content'

const icons = [
  <><path d="M11 16h10" /><rect x="6" y="9" width="5" height="14" rx="1.5" /><rect x="21" y="9" width="5" height="14" rx="1.5" /><path d="M3 13v6M29 13v6" /></>,
  <><path d="M11 12a5 5 0 1 1 10 0" /><path d="M9.5 12h13l2.5 4.5a9 9 0 1 1-18 0z" /></>,
  <path d="M16 28c-6 0-9-4-9-9 0-6 6-8 5-15 4 2 7 6 7 10 1-1 2-3 2-4 3 3 4 6 4 9 0 5-3 9-9 9z" />,
  <path d="M3 17h6l3-7 5 14 3-7h9" />,
  <><circle cx="16" cy="18" r="10" /><path d="M16 18v-5M13 4h6M16 4v4M25 9l2-2" /></>,
]

// Four copies so the -50% loop is seamless on wide screens
const items = Array.from({ length: 4 }, () => marqueeItems).flat()

export function Marquee() {
  return (
    <div className="overflow-hidden bg-lime py-[18px]" aria-label={marqueeItems.join(', ')} role="img">
      <div className="display flex w-max animate-marquee text-[26px] font-extrabold text-[#111]" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
            {t}
            <svg viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              {icons[(i % marqueeItems.length) % icons.length]}
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
