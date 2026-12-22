import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { EMAIL, PHONE, PHONE_HREF } from '../data/content'
import { buttonClass } from './ui'
import { CtaBand } from './CtaBand'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
]

export function Layout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b border-white/5 bg-black text-[13px] text-cream">
        <div className="container-site flex flex-wrap justify-between gap-4 py-2">
          <span className="opacity-80">Personal training in St. Albert, AB</span>
          <span className="flex gap-5">
            <a href={PHONE_HREF} className="font-semibold text-lime">{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="opacity-80 hover:opacity-100">{EMAIL}</a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/90 backdrop-blur-md">
        <div className="container-site flex items-center justify-between gap-6 py-3">
          <Link to="/" aria-label="Too Fit Fitness home" className="shrink-0">
            <img src="/assets/logo.png" alt="Too Fit Fitness" className="block h-12 w-auto brightness-[1.7] saturate-[1.1] md:h-[58px]" />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden gap-1.5 md:flex">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end
                className={({ isActive }) =>
                  `rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors duration-300 ${
                    isActive ? 'bg-lime text-[#111]' : 'text-text hover:bg-white/10'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className={buttonClass('lime', 'px-5 py-3 text-[15px] max-md:hidden')}>
            Book a free consult
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" aria-label="Main" className="container-site flex flex-col gap-1 pb-5 md:hidden">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-lg font-semibold ${isActive ? 'bg-lime text-[#111]' : 'text-text hover:bg-white/10'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link to="/contact" className={buttonClass('lime', 'mt-2 px-5 py-4')}>
              Book a free consult
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
        {pathname !== '/contact' && <CtaBand />}
      </main>

      <footer className="border-t border-white/5 bg-black text-cream">
        <div className="container-site flex flex-col gap-12 pt-16 pb-8">
          <div className="flex flex-wrap justify-between gap-10">
            <div className="flex max-w-[360px] flex-col gap-3">
              <span className="display text-[40px] leading-[.9] font-[850]">
                Too Fit <span className="text-lime">Fitness</span>
              </span>
              <span className="text-[15px] text-dim">Personal training in St. Albert, AB with Jessica Rose</span>
            </div>
            <div className="flex flex-wrap gap-14 text-[15px]">
              <div className="flex flex-col gap-2.5">
                <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">Explore</span>
                <Link to="/services" className="hover:text-lime">Services</Link>
                <Link to="/pricing" className="hover:text-lime">Pricing</Link>
                <Link to="/contact" className="hover:text-lime">Contact</Link>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="text-[13px] font-bold tracking-[.06em] text-lime uppercase">Contact</span>
                <a href={PHONE_HREF} className="hover:text-lime">{PHONE}</a>
                <a href={`mailto:${EMAIL}`} className="hover:text-lime">{EMAIL}</a>
              </div>
            </div>
          </div>
          <div className="border-t border-[#2a2a2a] pt-5 text-[13px] text-[#8a8a83]">© {new Date().getFullYear()} Too Fit Fitness</div>
        </div>
      </footer>
    </div>
  )
}
