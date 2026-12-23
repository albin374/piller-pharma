import {
  Award,
  Building2,
  ChevronRight,
  Compass,
  Eye,
  FileCheck2,
  Globe2,
  HeartHandshake,
  PackageCheck,
  ShieldCheck,
  Target,
  ThermometerSnowflake,
} from 'lucide-react'
import aboutPharmaImg from '../assets/about-clinical-care.jpg'
import aboutBannerImg from '../assets/Gemini_Generated_Image (2).png'
import globalMapImg from '../assets/global-map.jpg'
import excellenceBg from '../assets/excellence-bg.webp'

interface AboutPageProps {
  onNavigate: (path: string, hash?: string) => void
}

const pillars = [
  {
    number: '01',
    title: 'Regulatory Rigor',
    description:
      'Every product entering our portfolio undergoes thorough dossier review, serialization verification, and local health authority registration before reaching clinical use.',
    icon: ShieldCheck,
    active: false,
  },
  {
    number: '02',
    title: 'Cold-Chain Precision',
    description:
      'From 2°C–8°C biologics to controlled-ambient hospital injectables, our GDP-validated warehouses and live telemetry protect therapeutic potency at every mile.',
    icon: ThermometerSnowflake,
    active: true,
  },
  {
    number: '03',
    title: 'Institutional Reliability',
    description:
      'We partner directly with public health ministries, private hospital groups, and pharmacy chains to maintain uninterrupted stock of critical-care medicines.',
    icon: Building2,
    active: false,
  },
]

const divisions = [
  {
    name: 'Pillar Logistics & GDP',
    subtitle: 'Warehousing & Telemetry',
    description:
      'Dedicated temperature-mapped storage, customs clearance, and last-mile hospital delivery engineered for zero-excursion pharmaceutical transit.',
    icon: PackageCheck,
  },
  {
    name: 'Pillar Regulatory Affairs',
    subtitle: 'Registration & Pharmacovigilance',
    description:
      'In-house regulatory specialists managing CTD submissions, batch release testing, and post-market safety monitoring across regional authorities.',
    icon: FileCheck2,
  },
]

const guidingPrinciples = [
  {
    title: 'OUR MISSION',
    description:
      'To bridge global pharmaceutical manufacturers with regional healthcare providers through compliant, resilient, and transparent distribution.',
    icon: Target,
  },
  {
    title: 'OUR VISION',
    description:
      'To set the benchmark for specialty healthcare logistics—ensuring clinicians and patients never face delays for life-critical therapies.',
    icon: Eye,
  },
  {
    title: 'OUR VALUES',
    description:
      'Patient safety first, uncompromising ethical sourcing, scientific accountability, and collaborative long-term relationships.',
    icon: Award,
  },
  {
    title: 'OUR COMMITMENT',
    description:
      'Continuous investment in cold-chain infrastructure, digital batch traceability, and clinical education across every market we serve.',
    icon: Compass,
  },
]

const companyStats = [
  {
    value: '50+',
    label: 'GLOBAL MANUFACTURERS',
    icon: Globe2,
  },
  {
    value: '1,200+',
    label: 'REGISTERED SKUS',
    icon: PackageCheck,
  },
  {
    value: '99.8%',
    label: 'COLD-CHAIN INTEGRITY',
    icon: ThermometerSnowflake,
  },
  {
    value: '18+',
    label: 'REGIONAL MARKETS',
    icon: HeartHandshake,
  },
]

const regions = [
  { name: 'LATAM', top: '66%', left: '26%' },
  { name: 'AFRICA', top: '60%', left: '49%' },
  { name: 'GCC', top: '48%', left: '57%' },
  { name: 'CIS', top: '28%', left: '66%' },
  { name: 'ASIA', top: '45%', left: '76%' },
]

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* 1. Page Title / Breadcrumb Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
        <img
          src={aboutBannerImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-slate-950/65 via-navy-950/40 to-navy-900/20"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm font-medium text-sky-300">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/')
                  }}
                  className="transition-colors hover:text-white"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-sky-400/70" />
              </li>
              <li className="text-white" aria-current="page">
                About Us
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            About Pillar Pharma
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Connecting accredited global pharmaceutical manufacturers with
            hospitals, clinics, and national health systems through GDP-certified
            distribution.
          </p>
        </div>
      </section>

      {/* 2. About Intro Section */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div
          className="pointer-events-none absolute right-0 top-0 h-96 w-1/2 rounded-bl-[120px] bg-ice-50/70"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Image Column */}
            <div className="relative lg:col-span-6">
              <div
                className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-3xl border-2 border-pharma-500/20 bg-ice-100/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-2xl shadow-navy-900/15">
                <img
                  src={aboutPharmaImg}
                  alt="Pillar Pharma specialists inspecting sterile vials and cold-chain telemetry"
                  className="aspect-4/3 w-full object-cover object-center"
                />
              </div>
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                  Who We Are
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl leading-[1.2] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]">
                <span className="block font-light text-slate-600">
                  ADVANCING ACCESS TO
                </span>
                <span className="mt-1 block font-extrabold text-slate-900">
                  ESSENTIAL MEDICINES &amp;{' '}
                  <span className="text-pharma-600">CLINICAL CARE</span>
                </span>
              </h2>

              <p className="mt-6 text-justify text-base leading-[1.9] text-slate-600">
                Operating from our Dubai logistics hub,{' '}
                <strong className="font-bold text-slate-900">
                  Pillar Pharma
                </strong>{' '}
                bridges the gap between international pharmaceutical innovation
                and front-line patient care. We manage importation, regulatory
                registration, and cold-chain distribution for over 1,200
                hospital and specialty formulations—ensuring every dose arrives
                verified, potent, and on schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Core Operational Pillars */}
      <section className="bg-white pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {pillars.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className={`relative flex flex-col items-center rounded-3xl p-8 text-center transition-all duration-300 ${
                    step.active
                      ? 'border border-pharma-500/30 bg-ice-50 shadow-xl shadow-navy-900/10'
                      : 'border border-slate-100 bg-white shadow-sm hover:-translate-y-1 hover:shadow-lg'
                  }`}
                >
                  {index < pillars.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 top-16 hidden w-8 border-t-2 border-dashed border-pharma-400/50 md:block"
                    />
                  )}

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-pharma-600 to-navy-900 text-white shadow-lg shadow-blue-600/25 ring-8 ring-ice-100">
                    <Icon className="h-10 w-10" strokeWidth={1.6} />
                    <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-navy-950 font-display text-xs font-extrabold text-white shadow">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-extrabold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-justify text-sm leading-[1.85] text-slate-600">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Regional Distribution & Market Access */}
      <section className="border-t border-slate-100 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                  Distribution Footprint
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Connected Across{' '}
                <span className="text-pharma-600">Key Corridors</span>
              </h2>

              <p className="mt-6 text-justify text-base leading-[1.9] text-slate-600">
                Pillar Pharma coordinates cross-border pharmaceutical supply
                chains linking European, North American, and Asian manufacturers
                with healthcare markets across the Middle East, Africa, CIS, and
                Latin America.
              </p>

              <p className="mt-5 text-justify text-base leading-[1.9] text-slate-600">
                By pairing centralized customs and cold-chain staging in Dubai
                with local regulatory expertise in each destination country, we
                shorten lead times and eliminate supply bottlenecks for
                acute-care hospitals and pharmacies.
              </p>
            </div>

            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl bg-white p-2 sm:p-4">
                <div className="relative w-full">
                  <img
                    src={globalMapImg}
                    alt="Pillar Pharma international distribution corridors"
                    className="w-full object-contain"
                  />

                  {regions.map((region) => (
                    <div
                      key={region.name}
                      style={{ top: region.top, left: region.left }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="rounded-md border border-blue-200 bg-white/95 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-navy-900 shadow-sm backdrop-blur-xs sm:px-2.5 sm:text-[10px]">
                          {region.name}
                        </span>
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pharma-400 opacity-60" />
                          <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white bg-pharma-600 shadow-xs" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Specialized Operational Divisions */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-pharma-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                Operational Architecture
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.5rem]">
                Pillar Healthcare Group
              </h2>

              <p className="mt-6 text-justify text-base leading-[1.9] text-slate-300">
                <strong className="font-bold text-white">
                  Pillar Healthcare Group
                </strong>{' '}
                unifies commercial sourcing, quality assurance, and temperature-
                controlled logistics under one governance framework. Our
                integrated model gives manufacturing partners a single point of
                accountability from port clearance to hospital pharmacy.
              </p>

              <p className="mt-5 text-justify text-base leading-[1.9] text-slate-300">
                Within the group, two dedicated operational units power every
                shipment and market authorization:
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-6 sm:grid-cols-2">
                {divisions.map((div) => {
                  const Icon = div.icon
                  return (
                    <article
                      key={div.name}
                      className="flex h-full flex-col rounded-xl border-t-4 border-pharma-500 bg-white p-7 text-slate-800 shadow-xl transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="mb-5 flex flex-col items-center text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ice-100 text-pharma-600">
                          <Icon className="h-7 w-7" strokeWidth={1.8} />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-extrabold text-navy-950">
                          {div.name}
                        </h3>
                        <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-pharma-600">
                          {div.subtitle}
                        </span>
                      </div>

                      <p className="text-justify text-sm leading-[1.75] text-slate-600">
                        {div.description}
                      </p>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Guiding Principles */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24">
        <img
          src={excellenceBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-br from-slate-950/85 via-navy-950/75 to-slate-950/85"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            What Guides Us
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guidingPrinciples.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-white/15 bg-slate-950/65 p-7 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-slate-950/80"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-pharma-600 text-white shadow-lg shadow-sky-500/25">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-extrabold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-justify text-sm leading-[1.85] text-slate-200/90">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. Closing Overview & Key Metrics */}
      <section className="relative overflow-hidden bg-ice-50/70 py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Built for Modern Healthcare Supply Chains
            </h2>
          </div>

          <div className="mt-6 space-y-5 text-justify text-base leading-[1.9] text-slate-600">
            <p>
              Modern clinical care depends on predictable access to verified
              medicines, sterile consumables, and specialty biologics. Pillar
              Pharma partners with accredited manufacturers worldwide to bring
              vital therapies into hospital formularies and community pharmacies
              without disruption.
            </p>
            <p>
              Every shipment is backed by serialized batch tracking, automated
              temperature logging, and proactive regulatory coordination—helping
              healthcare institutions reduce stockouts and uphold the highest
              patient-safety standards.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-pharma-500/40 hover:shadow-lg"
                >
                  <div>
                    <div className="font-display text-3xl font-extrabold tracking-tight text-navy-900">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-600">
                      {stat.label}
                    </div>
                  </div>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice-100 text-pharma-600 transition-colors group-hover:bg-pharma-600 group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.7} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
