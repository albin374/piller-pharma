import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  ThermometerSnowflake,
} from 'lucide-react'
import homeBannerImg from '../assets/home-banner-hub.jpg'

const highlights = [
  {
    value: '99.8%',
    label: 'Cold-Chain Integrity',
    icon: ThermometerSnowflake,
  },
  {
    value: '50+',
    label: 'Global Manufacturers',
    icon: Globe2,
  },
  {
    value: '100%',
    label: 'WHO-GDP Compliant',
    icon: ShieldCheck,
  },
]

export function BannerSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
      {/* Full-Bleed Generated Background Image */}
      <img
        src={homeBannerImg}
        alt="Pillar Pharma modern pharmaceutical headquarters and cold-chain distribution hub"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Asymmetric Gradient Overlay for Crisp Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-navy-950/70 to-navy-950/25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-300 backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>WHO-GDP Certified Network</span>
            </div>

            <h2 className="mt-5 font-display text-3xl leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-5xl">
              <span className="block font-light text-sky-100/90">
                Redefining Global Healthcare
              </span>
              <span className="mt-1.5 block font-extrabold">
                Excellence Through Precision &amp;{' '}
                <span className="text-sky-400">Trusted Partnerships</span>
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200/90">
              From validated 2°C–8°C warehousing in Dubai to serialized hospital
              delivery across international corridors, we protect every therapy
              from manufacturer dock to patient care.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-pharma-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-pharma-500"
              >
                <span>Partner With Us</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:border-white/40 hover:bg-white/20"
              >
                <span>Our Capabilities</span>
              </a>
            </div>
          </div>

          {/* Right Glassmorphic Assurance Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-slate-950/60 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                Operational Standards
              </div>
              <div className="mt-5 space-y-4">
                {highlights.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-sky-400 to-pharma-600 text-white shadow-md shadow-sky-500/20">
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </div>
                      <div>
                        <div className="font-display text-2xl font-extrabold tracking-tight text-white">
                          {item.value}
                        </div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
