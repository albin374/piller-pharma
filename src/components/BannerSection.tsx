import bannerHqImg from '../assets/banner-hq.jpg'

export function BannerSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      {/* Right Side Architectural Image */}
      <div className="relative grid min-h-[340px] lg:min-h-[400px] lg:grid-cols-12">
        {/* Background Image positioned on the right */}
        <div className="absolute inset-0 lg:left-[42%]">
          <img
            src={bannerHqImg}
            alt="Pillar Pharma modern glass headquarters"
            className="h-full w-full object-cover object-center"
          />
          {/* Smooth left-to-right fade from deep navy/blue into the image */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/75 to-navy-950/15 lg:via-navy-900/45 lg:to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Subtle Rotating Wireframe Globe Accent on Far Left */}
        <div
          className="pointer-events-none absolute -left-16 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <svg
            className="h-80 w-80 animate-[spin_36s_linear_infinite] text-sky-400/20"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <circle cx="100" cy="100" r="88" />
            <ellipse cx="100" cy="100" rx="52" ry="88" />
            <ellipse cx="100" cy="100" rx="22" ry="88" />
            <line x1="12" y1="100" x2="188" y2="100" />
            <path d="M22 60 Q100 76 178 60" />
            <path d="M22 140 Q100 124 178 140" />
            <path d="M44 30 Q100 44 156 30" />
            <path d="M44 170 Q100 156 156 170" />
          </svg>
        </div>

        {/* Left Side Text */}
        <div className="relative z-10 col-span-12 mx-auto flex w-full max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl leading-[1.22] tracking-tight text-white sm:text-4xl lg:text-5xl">
              <span className="block font-light text-sky-100">
                Redefining Global Healthcare
              </span>
              <span className="mt-1 block font-extrabold">
                Excellence Through Precision
                <br />
                And Trusted Partnerships
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}
