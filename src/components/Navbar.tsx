import { useState } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import pillarLogo from '../assets/Pillar Pharma Glossy Blue Logo.png'

const navLinks = [
  { label: 'Home', path: '/', hash: '#home' },
  { label: 'About', path: '/about', hash: undefined },
  { label: 'Products', path: '/products', hash: undefined },
  { label: 'Services', path: '/services', hash: undefined },
  { label: 'Contact', path: '/contact', hash: undefined },
]

interface NavbarProps {
  currentPath: string
  onNavigate: (path: string, hash?: string) => void
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Top Utility Bar (scrolls away naturally) */}
      <div className="relative overflow-hidden bg-navy-900 text-xs text-slate-200">
        {/* 70% dark left zone with crisp '/' diagonal split */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full bg-slate-950"
          style={{
            clipPath:
              'polygon(0 0, calc(70% + 14px) 0, calc(70% - 14px) 100%, 0 100%)',
          }}
        />
        {/* Subtle '/' diagonal border highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full bg-sky-400/60"
          style={{
            clipPath:
              'polygon(calc(70% + 14px) 0, calc(70% + 16px) 0, calc(70% - 12px) 100%, calc(70% - 14px) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href="mailto:info@pillarpharma.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-sky-300"
            >
              <svg
                className="h-3.5 w-3.5 text-sky-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>info@pillarpharma.com</span>
            </a>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <svg
                className="h-3.5 w-3.5 text-sky-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Global Healthcare &amp; Distribution Hub</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-medium text-sky-100 md:inline">
              WHO-GDP Compliant Partner
            </span>
            <div className="flex items-center gap-2 border-l border-white/25 pl-3">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="text-white/90 transition-colors hover:text-sky-200"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky White & Blue Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white shadow-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
            className="group flex items-center"
          >
            <img
              src={pillarLogo}
              alt="Pillar Pharma"
              className="h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Main">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/about'
                  ? currentPath === '/about'
                  : link.path === '/products'
                    ? currentPath === '/products'
                    : link.path === '/services'
                      ? currentPath === '/services'
                      : link.path === '/contact'
                        ? currentPath === '/contact'
                        : currentPath === '/' && link.label === 'Home'
              const href = link.hash ? `${link.path}${link.hash}` : link.path
              return (
                <a
                  key={link.label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(link.path, link.hash)
                  }}
                  className={`relative whitespace-nowrap py-2 text-sm font-semibold transition-colors hover:text-pharma-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-pharma-600 after:transition-all after:duration-200 hover:after:w-full ${
                    isActive
                      ? 'text-pharma-600 after:w-full'
                      : 'text-slate-700 after:w-0'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Right Contact & CTA */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="tel:+97145876443"
              className="group flex items-center gap-2.5 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ice-100">
                <DotLottieReact
                  src="https://lottie.host/4b335773-3a78-4e2c-ba9d-b6bbececb4e1/S89rvnkLh0.lottie"
                  loop
                  autoplay
                  className="h-7 w-7"
                />
              </span>
              <div className="leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Direct Line
                </span>
                <span className="text-sm font-bold text-navy-900">
                  +971 4 587 6443
                </span>
              </div>
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="rounded-lg bg-pharma-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-navy-900 hover:shadow-md"
            >
              Partner With Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-700 hover:bg-ice-50 hover:text-pharma-600 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
            <span>Menu</span>
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.path === '/about'
                    ? currentPath === '/about'
                    : link.path === '/products'
                      ? currentPath === '/products'
                      : link.path === '/services'
                        ? currentPath === '/services'
                        : link.path === '/contact'
                          ? currentPath === '/contact'
                          : currentPath === '/' && link.label === 'Home'
                const href = link.hash ? `${link.path}${link.hash}` : link.path
                return (
                  <a
                    key={link.label}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault()
                      setMobileOpen(false)
                      onNavigate(link.path, link.hash)
                    }}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-ice-50 text-pharma-600'
                        : 'text-slate-700 hover:bg-ice-50 hover:text-pharma-600'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault()
                  setMobileOpen(false)
                  onNavigate('/contact')
                }}
                className="mt-2 rounded-lg bg-pharma-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Partner With Us
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
