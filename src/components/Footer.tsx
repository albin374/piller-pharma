import pillarWhiteLogo from '../assets/White Pillar Pharma Logo on Transparency-Photoroom.png'

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-navy-950 pt-14 pb-10 text-slate-300 lg:pt-16"
    >
      {/* Subtle Decorative Arcs on Top Right */}
      <svg
        className="pointer-events-none absolute -right-24 -top-12 h-80 w-80 text-sky-400/10"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <circle cx="120" cy="80" r="70" />
        <circle cx="120" cy="80" r="95" />
      </svg>

      {/* Subtle Decorative Squares on Bottom Left */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 grid grid-cols-2 opacity-5"
        aria-hidden="true"
      >
        <div className="h-14 w-14 bg-sky-300" />
        <div className="h-14 w-14" />
        <div className="h-14 w-14 bg-sky-300" />
        <div className="h-14 w-14 bg-sky-300" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Rounded Blue CTA Banner Card */}
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-pharma-600 via-pharma-600 to-navy-800 px-8 py-10 shadow-2xl shadow-navy-950/50 sm:px-12 sm:py-12">
          {/* Subtle Grid Overlay on Right of Card */}
          <div
            className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-20"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h2 className="font-display text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl">
              Looking to collaborate or
              <br />
              partner with us?
            </h2>

            <a
              href="mailto:info@pillarpharma.com"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-navy-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-ice-50"
            >
              <span>Let&apos;s Connect</span>
              <svg
                className="h-4 w-4 text-pharma-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7m0 0H9m8 0v8"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* 4-Column Footer Content */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block">
              <img
                src={pillarWhiteLogo}
                alt="Pillar Pharma"
                className="h-12 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-xs text-sm leading-[1.85] text-slate-300">
              Distributing 1,200+ trusted healthcare products worldwide through
              50+ partners with excellence.
            </p>
          </div>

          {/* Column 2: Department Emails */}
          <div className="space-y-5 lg:col-span-3">
            <div>
              <div className="text-xs font-semibold text-slate-400">
                For Business
              </div>
              <a
                href="mailto:info@pillarpharma.com"
                className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-sky-400"
              >
                <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@pillarpharma.com</span>
              </a>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-400">
                For Safety &amp; Quality
              </div>
              <a
                href="mailto:safety@pillarpharma.com"
                className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-sky-400"
              >
                <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>safety@pillarpharma.com</span>
              </a>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-400">
                For Career Opportunities
              </div>
              <a
                href="mailto:careers@pillarpharma.com"
                className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-sky-400"
              >
                <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>careers@pillarpharma.com</span>
              </a>
            </div>
          </div>

          {/* Column 3: Navigation Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/', '#home')
                  }}
                  className="text-slate-200 transition-colors hover:text-sky-400"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/about')
                  }}
                  className="text-slate-200 transition-colors hover:text-sky-400"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/products')
                  }}
                  className="text-slate-200 transition-colors hover:text-sky-400"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/services')
                  }}
                  className="text-slate-200 transition-colors hover:text-sky-400"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#partners"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/', '#partners')
                  }}
                  className="text-slate-200 transition-colors hover:text-sky-400"
                >
                  Partners
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/contact')
                  }}
                  className="text-slate-200 transition-colors hover:text-sky-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact & Address */}
          <div className="space-y-4 text-sm lg:col-span-3">
            <a
              href="tel:+97145876443"
              className="flex items-center gap-3 text-slate-200 transition-colors hover:text-sky-400"
            >
              <svg className="h-4 w-4 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+971 4 587 6443</span>
            </a>

            <a
              href="mailto:info@pillarpharma.com"
              className="flex items-center gap-3 text-slate-200 transition-colors hover:text-sky-400"
            >
              <svg className="h-4 w-4 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@pillarpharma.com</span>
            </a>

            <div className="flex items-start gap-3 text-slate-300">
              <svg className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="leading-relaxed">
                Global Healthcare &amp; Distribution Hub,
                <br />
                Business Bay, Dubai, UAE
              </span>
            </div>
          </div>
        </div>

        {/* Divider with Centered Scroll-to-Top Button */}
        <div className="relative mt-14 border-t border-white/15 pt-8">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="absolute left-1/2 top-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-pharma-600 text-white shadow-lg shadow-blue-600/30 transition-all hover:translate-y-[-58%] hover:bg-pharma-500"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 11l7-7 7 7M5 18l7-7 7 7" />
            </svg>
          </button>

          <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} PILLAR PHARMA. All Rights Reserved.</p>

            <div className="flex items-center gap-4">
              <a
                href="#home"
                aria-label="LinkedIn"
                className="text-slate-400 transition-colors hover:text-sky-400"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="Instagram"
                className="text-slate-400 transition-colors hover:text-sky-400"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
