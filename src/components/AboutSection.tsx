import aboutPharmaImg from '../assets/about-pharma.jpg'

const stats = [
  { value: '50+', label: 'Global Pharma', sublabel: 'Partners' },
  { value: '1,200+', label: 'Registered', sublabel: 'Formulations' },
  { value: '99.8%', label: 'Cold-Chain', sublabel: 'Integrity' },
]

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Subtle background ice-blue accent */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-96 w-1/2 rounded-bl-[120px] bg-ice-50/70"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Custom Pharmaceutical Visual */}
          <div className="relative lg:col-span-6">
            {/* Decorative offset blue frame */}
            <div
              className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-3xl border-2 border-pharma-500/20 bg-ice-100/50 sm:block"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-2xl shadow-navy-900/15">
              <img
                src={aboutPharmaImg}
                alt="Pillar Pharma specialists inspecting sterile vials and cold-chain telemetry"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Editorial Copy & 3-Stat Card */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                About Pillar Pharma
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl leading-[1.18] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]">
              <span className="block font-light text-slate-600">
                YOUR TRUSTED PARTNER
              </span>
              <span className="mt-1 block font-extrabold text-slate-900">
                <span className="block">IN HEALTHCARE AND</span>
                <span className="block">
                  PHARMACEUTICAL{' '}
                  <span className="text-pharma-600">SOLUTIONS</span>
                </span>
              </span>
            </h2>

            <p className="mt-5 text-justify text-base leading-[1.9] text-slate-600">
              Pillar Pharma connects leading global pharmaceutical manufacturers
              with hospitals, clinics, and pharmacies. Every shipment is backed
              by strict serial verification, regulatory rigor, and validated
              temperature-controlled logistics.
            </p>

            {/* 3-Stat Row */}
            <div className="mt-8 grid grid-cols-3 divide-x divide-slate-200/70">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center px-2 text-center sm:px-4"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-pharma-600 to-navy-900 text-white shadow-md shadow-blue-600/20 ring-4 ring-ice-100 sm:h-24 sm:w-24">
                    <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                      {stat.value}
                    </span>
                  </div>
                  <div className="mt-4 text-xs font-bold text-navy-900 sm:text-sm">
                    {stat.label}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {stat.sublabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
