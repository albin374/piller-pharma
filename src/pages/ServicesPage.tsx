import { ChevronRight } from 'lucide-react'
import servicesBannerImg from '../assets/Pharmaceutical Lab_ Pills and Pipette.png'
import { BusinessSegmentsSection } from '../components/BusinessSegmentsSection'
import { ServicesSection } from '../components/ServicesSection'

interface ServicesPageProps {
  onNavigate: (path: string, hash?: string) => void
}

const excellenceSteps = [
  {
    number: '01',
    title: 'Data-Driven Market Intelligence',
    description:
      'Pillar Pharma offers data-driven market intelligence, helping partners stay ahead with emerging therapeutic trends. Our insights empower strategic decisions, giving clients a competitive edge across evolving healthcare markets.',
  },
  {
    number: '02',
    title: 'End-to-End Tender Expertise',
    description:
      'With dedicated tender management expertise, Pillar Pharma ensures accurate pricing, quality sourcing, and reliable fulfillment. Our structured approach secures critical institutional contracts and delivers on-time solutions.',
  },
  {
    number: '03',
    title: 'Tailored Commercial Strategy',
    description:
      'Rooted in our Dubai hub, our commercial and marketing strategies are customized for diverse regional markets. We optimize product positioning and channel reach, driving clinical adoption and sustainable partner growth.',
  },
  {
    number: '04',
    title: 'Validated Logistics & Regulatory Support',
    description:
      'Our cold-chain distribution and regulatory affairs teams ensure safe, compliant transport of medical products. We simplify market entry, dossier registration, and pharmacovigilance to meet region-specific standards.',
  },
]

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <>
      {/* 1. Page Title / Breadcrumb Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
        <img
          src={servicesBannerImg}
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
                Services
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Services
          </h1>
        </div>
      </section>

      {/* 2. Business Segments */}
      <BusinessSegmentsSection />

      {/* 3. Our Services (6-Card Architectural Grid) */}
      <ServicesSection />

      {/* 4. Driving Excellence in Global Healthcare Solutions (4 Numbered Pillars) */}
      <section className="relative overflow-hidden border-t border-slate-100 bg-ice-50/70 py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                How We Deliver
              </span>
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Driving Excellence in Global{' '}
              <span className="text-pharma-600">Healthcare Solutions</span>
            </h2>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            {excellenceSteps.map((step, index) => (
              <div
                key={step.number}
                className={`group flex flex-col p-8 transition-colors duration-200 hover:bg-ice-50/60 ${
                  index < excellenceSteps.length - 1
                    ? 'border-b border-slate-200/80 lg:border-b-0 lg:border-r'
                    : ''
                } ${index % 2 === 0 ? 'sm:border-r sm:border-slate-200/80' : ''} ${
                  index < 2 ? 'sm:border-b lg:border-b-0' : ''
                }`}
              >
                <span className="font-display text-5xl font-extrabold tracking-tight text-pharma-600/20 transition-colors group-hover:text-pharma-600">
                  {step.number}
                </span>

                <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-justify text-sm leading-[1.85] text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
