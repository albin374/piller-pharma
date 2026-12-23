import {
  BarChart3,
  BriefcaseMedical,
  Building2,
  ChevronRight,
  ClipboardCheck,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Stethoscope,
  ThermometerSnowflake,
  Truck,
} from 'lucide-react'
import servicesBannerImg from '../assets/Pharmaceutical Lab_ Pills and Pipette.png'

interface ServicesPageProps {
  onNavigate: (path: string, hash?: string) => void
}

const careDivisions = [
  {
    title: 'ACUTE & HOSPITAL CARE',
    description:
      'Direct supply of sterile injectables, ICU therapeutics, and surgical consumables tailored for tertiary hospitals and trauma centers.',
    icon: HeartPulse,
  },
  {
    title: 'DIAGNOSTIC SOLUTIONS',
    description:
      'Rapid point-of-care testing kits, clinical laboratory reagents, and automated screening consumables supporting accurate triage.',
    icon: Microscope,
  },
  {
    title: 'SPECIALTY BIOLOGICS',
    description:
      'End-to-end 2°C–8°C cold-chain handling for temperature-sensitive monoclonal antibodies, vaccines, and immunology therapies.',
    icon: Stethoscope,
  },
  {
    title: 'PHARMACY & RETAIL',
    description:
      'Reliable replenishment of chronic-care oral formulations, respiratory inhalers, and clinical nutrition across regional pharmacy groups.',
    icon: BriefcaseMedical,
  },
]

const serviceOfferings = [
  {
    title: 'Demand Forecasting & Analytics',
    description:
      'Granular regional consumption tracking and formulary gap analysis help our manufacturing partners plan production and inventory with confidence.',
    icon: BarChart3,
  },
  {
    title: 'Public & Private Tenders',
    description:
      'Dedicated bid preparation, compliance documentation, and competitive pricing frameworks for ministry of health and hospital group tenders.',
    icon: ClipboardCheck,
  },
  {
    title: 'Medical & Scientific Outreach',
    description:
      'Field clinical specialists and omnichannel medical education programs that build awareness and adoption among prescribing clinicians.',
    icon: Building2,
  },
  {
    title: 'Customs & Importation',
    description:
      'Streamlined port clearance, import permit management, and batch-release coordination eliminating border delays for time-critical stock.',
    icon: Truck,
  },
  {
    title: 'GDP Cold-Chain Warehousing',
    description:
      'Temperature-mapped 2°C–8°C and 15°C–25°C storage suites equipped with 24/7 telemetry alerts and backup power redundancy.',
    icon: ThermometerSnowflake,
  },
  {
    title: 'Registration & Pharmacovigilance',
    description:
      'Full CTD dossier compilation, product lifecycle renewals, and Qualified Person for Pharmacovigilance (QPPV) safety reporting.',
    icon: ShieldCheck,
  },
]

const deliveryFramework = [
  {
    number: '01',
    title: 'Portfolio Assessment & Licensing',
    description:
      'We evaluate clinical demand, reimbursement pathways, and competitive positioning to build a tailored market-entry roadmap for each partner.',
  },
  {
    number: '02',
    title: 'Regulatory Dossier & Approval',
    description:
      'Our regulatory affairs specialists compile localized submissions, coordinate stability reviews, and secure timely health authority registrations.',
  },
  {
    number: '03',
    title: 'Validated Import & Cold-Chain',
    description:
      'Shipments clear customs into our Dubai GDP facility with full serialization checks and continuous temperature monitoring from origin to dock.',
  },
  {
    number: '04',
    title: 'Hospital & Channel Fulfillment',
    description:
      'Scheduled last-mile delivery and ongoing pharmacovigilance ensure hospitals, clinics, and pharmacies maintain uninterrupted patient supply.',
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
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            End-to-end pharmaceutical commercialization, regulatory affairs,
            tender execution, and GDP-compliant cold-chain logistics.
          </p>
        </div>
      </section>

      {/* 2. Healthcare Focus Areas */}
      <section className="relative overflow-hidden bg-linear-to-b from-ice-50 via-ice-100/60 to-ice-50 py-20 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.18) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                Clinical Coverage
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-5xl">
              Service <span className="text-pharma-600">Divisions</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {careDivisions.map((division, index) => {
              const Icon = division.icon
              const stepNum = `0${index + 1}`
              return (
                <article
                  key={division.title}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-8 shadow-md shadow-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-pharma-600 to-navy-900 text-white shadow-md shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-7 w-7" strokeWidth={1.7} />
                      </div>
                      <span className="rounded-full bg-ice-100 px-3 py-1 font-display text-xs font-extrabold tracking-wider text-pharma-600">
                        {stepNum}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-slate-900">
                      {division.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {division.description}
                    </p>
                  </div>

                  <div className="mt-6 h-1 w-10 rounded-full bg-pharma-600/20 transition-all duration-300 group-hover:w-16 group-hover:bg-pharma-600" />
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Core Service Capabilities (6-Card Architectural Grid) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                Integrated Capabilities
              </span>
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              What We <span className="text-pharma-600">Deliver</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceOfferings.map((service) => {
              const Icon = service.icon

              return (
                <article
                  key={service.title}
                  className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-8 shadow-md shadow-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ice-100 text-pharma-600 transition-colors group-hover:bg-pharma-600 group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-extrabold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. 4-Step Delivery Framework */}
      <section className="relative overflow-hidden border-t border-slate-100 bg-ice-50/70 py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                Execution Model
              </span>
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              From Manufacturer Dock to{' '}
              <span className="text-pharma-600">Point of Care</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryFramework.map((step) => (
              <article
                key={step.number}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-md shadow-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-pharma-600 to-navy-900 font-display text-lg font-extrabold text-white shadow-md shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                      {step.number}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Stage {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-extrabold tracking-tight text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-10 rounded-full bg-pharma-600/20 transition-all duration-300 group-hover:w-16 group-hover:bg-pharma-600" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
