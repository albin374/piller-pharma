import {
  Award,
  Building2,
  ChevronRight,
  Dna,
  Globe2,
  PackageCheck,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react'
import aboutPharmaImg from '../assets/about-pharma.jpg'
import aboutBannerImg from '../assets/Gemini_Generated_Image (2).png'
import { ExcellenceSection } from '../components/ExcellenceSection'
import { GlobalPresenceSection } from '../components/GlobalPresenceSection'

interface AboutPageProps {
  onNavigate: (path: string, hash?: string) => void
}

const steps = [
  {
    number: '01',
    title: 'Why Choose Us?',
    description:
      'Pillar Pharma is a leader in healthcare distribution with over 25 years of cumulative leadership experience. We offer 1,200+ registered products and maintain strong partnerships with 50+ global companies, earning the trust of healthcare providers across the Middle East and beyond.',
    icon: ShieldCheck,
    active: false,
  },
  {
    number: '02',
    title: 'Global Reach, Local Impact',
    description:
      'Headquartered in Dubai, Pillar Pharma combines global expertise with local market insight. We connect international healthcare solutions to regional markets, serving both private and government sectors so essential therapies reach those who need them.',
    icon: Globe2,
    active: true,
  },
  {
    number: '03',
    title: 'Our Commitment to Quality',
    description:
      'At Pillar Pharma, quality is our highest priority. Every product meets stringent WHO-GDP, safety, and efficacy standards. Representing leading multinational manufacturers, we deliver dependable pharmaceutical and medical products to our partners.',
    icon: Award,
    active: false,
  },
]

const subsidiaries = [
  {
    name: 'Pillar Life Sciences',
    subtitle: 'Genetics & Advanced Diagnostics',
    description:
      'A pioneering life sciences subsidiary dedicated to genetic research, advanced diagnostics, specialty biologics, and innovative healthcare products.',
    icon: Dna,
  },
  {
    name: 'Pillar Veterinary',
    subtitle: 'Animal Health & Nutrition',
    description:
      'Specialized in comprehensive animal health and veterinary solutions, distributing premium medical products to veterinary clinics and distributors globally.',
    icon: Stethoscope,
  },
]

const companyStats = [
  {
    value: '240+',
    label: 'EMPLOYEES',
    icon: Users,
  },
  {
    value: '26+',
    label: 'COUNTRY PRESENCE',
    icon: Globe2,
  },
  {
    value: '1,200+',
    label: 'PRODUCTS',
    icon: PackageCheck,
  },
  {
    value: '25+',
    label: 'YEARS IN BUSINESS',
    icon: Building2,
  },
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
            Pillar Pharma
          </h1>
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
              <h2 className="font-display text-3xl leading-[1.2] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]">
                <span className="block font-light text-slate-600">
                  YOUR TRUSTED PARTNER IN
                </span>
                <span className="mt-1 block font-extrabold text-slate-900">
                  HEALTHCARE AND PHARMACEUTICAL{' '}
                  <span className="text-pharma-600">SOLUTIONS</span>
                </span>
              </h2>

              <p className="mt-6 text-justify text-base leading-[1.9] text-slate-600">
                <strong className="font-bold text-slate-900">
                  Pillar Pharma
                </strong>{' '}
                is a prominent name among healthcare distributors in the
                business, supplying a comprehensive range of medical and
                pharmaceutical products from more than 50+ multinational
                companies across the globe. We have built our brand and
                reputation as a trustworthy, regulatory-compliant, and
                results-oriented organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Steps Area (01, 02, 03) */}
      <section className="bg-white pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => {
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
                  {/* Dashed connector line on desktop */}
                  {index < steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 top-16 hidden w-8 border-t-2 border-dashed border-pharma-400/50 md:block"
                    />
                  )}

                  {/* Icon Circle with Step Number Badge */}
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

      {/* 4. Our Global Presence */}
      <GlobalPresenceSection />

      {/* 5. Corporate Structure Section */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-pharma-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Content Column */}
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                Corporate Structure
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.5rem]">
                Pillar Investments
              </h2>

              <p className="mt-6 text-justify text-base leading-[1.9] text-slate-300">
                <strong className="font-bold text-white">
                  Pillar Investments
                </strong>{' '}
                stands as our parent institution, steering the strategic vision,
                governance, and capital allocation for our entire corporate
                group. As a premier investment holding company, it drives growth
                across diversified portfolios and fosters innovation within its
                key operating entities.
              </p>

              <p className="mt-5 text-justify text-base leading-[1.9] text-slate-300">
                Under the umbrella of Pillar Investments, we operate two leading
                subsidiaries specialized in their respective healthcare and life
                sciences fields:
              </p>
            </div>

            {/* Right Subsidiary Cards Column */}
            <div className="lg:col-span-6">
              <div className="grid gap-6 sm:grid-cols-2">
                {subsidiaries.map((sub) => {
                  const Icon = sub.icon
                  return (
                    <article
                      key={sub.name}
                      className="flex h-full flex-col rounded-xl border-t-4 border-pharma-500 bg-white p-7 text-slate-800 shadow-xl transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="mb-5 flex flex-col items-center text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ice-100 text-pharma-600">
                          <Icon className="h-7 w-7" strokeWidth={1.8} />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-extrabold text-navy-950">
                          {sub.name}
                        </h3>
                        <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-pharma-600">
                          {sub.subtitle}
                        </span>
                      </div>

                      <p className="text-justify text-sm leading-[1.75] text-slate-600">
                        {sub.description}
                      </p>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Driven By Excellence (Mission, Vision, Values, Goals) */}
      <ExcellenceSection />

      {/* 7. Leading the Way in Global Healthcare Solutions + 4-Stat Counter Grid */}
      <section className="relative overflow-hidden bg-ice-50/70 py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Leading the Way in Global Healthcare Solutions
            </h2>
          </div>

          <div className="mt-6 space-y-5 text-justify text-base leading-[1.9] text-slate-600">
            <p>
              Headquartered in Dubai, Pillar Pharma connects healthcare
              providers with high-quality medical, pharmaceutical, and
              diagnostic products from leading international manufacturers. We
              offer a comprehensive portfolio covering human health, veterinary
              care, medical devices, and diagnostic solutions.
            </p>
            <p>
              With a robust distribution network across the GCC, CIS, LATAM,
              South Asia, and African regions, we ensure timely and reliable
              delivery of essential healthcare products, including specialty
              hospital formulations and inhalation anesthetics. Our operations
              are guided by a commitment to excellence, compliance, and
              innovation, fostering long-term partnerships with both government
              and private healthcare organizations.
            </p>
            <p>
              At Pillar Pharma, we don&apos;t just supply products—we provide
              dependable solutions that strengthen healthcare systems and improve
              patient outcomes worldwide.
            </p>
          </div>

          {/* 4-Column Feature / Stat Blocks */}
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
