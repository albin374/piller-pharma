import heroVideo from '../assets/1218.mp4'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex h-[85vh] min-h-[540px] w-full items-center overflow-hidden bg-navy-950"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Deep Navy & Blue Gradient Overlay for Crisp White Text Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-900/78 to-pharma-600/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-950/20"
        aria-hidden="true"
      />

      {/* Subtle Clinical Grid Accent on Right */}
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 opacity-20 lg:block"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(147, 197, 253, 0.55) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block font-extrabold">We Deliver</span>
            <span className="mt-1 block font-light text-sky-100">
              Healthcare Excellence
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.85] text-slate-200 sm:text-lg">
            Pillar Pharma is a trusted pharmaceutical partner supplying
            clinically vetted therapeutics, hospital formulations, and
            temperature-controlled logistics from leading global manufacturers.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2.5 rounded-none bg-pharma-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-pharma-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              <span>Explore Products</span>
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-none border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/20"
            >
              <span>Our Services</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
