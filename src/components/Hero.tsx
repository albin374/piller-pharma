import { ArrowRight } from 'lucide-react'
import heroBannerImg from '../assets/Pharmaceutical Cleanroom Quality Control.png'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[580px] w-full items-center overflow-hidden bg-navy-950 py-20 lg:min-h-[640px] lg:py-24"
    >
      {/* Background Image */}
      <img
        src={heroBannerImg}
        alt="Pillar Pharma cleanroom quality control and sterile pharmaceutical inspection"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Asymmetric Gradient Overlay for Crisp White Text Readability */}
      <div
        className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-navy-950/70 to-navy-950/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-navy-950/60 via-transparent to-navy-950/20"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block font-extrabold">We Deliver</span>
            <span className="mt-1.5 block font-light text-sky-100">
              Healthcare{' '}
              <span className="font-bold text-sky-400">Excellence</span>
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
              className="inline-flex items-center gap-2.5 rounded-xl bg-pharma-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-pharma-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/20"
            >
              <span>Our Services</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
