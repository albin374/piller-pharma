import {
  Building2,
  FileCheck2,
  Megaphone,
  ShieldCheck,
  ThermometerSnowflake,
  TrendingUp,
} from 'lucide-react'
import { handleCoinFlipEnter, handleCoinFlipLeave } from '../utils/coinFlip'

const services = [
  {
    title: 'Market Intelligence',
    description:
      'Actionable therapeutic trend analysis and demand forecasting equip Pillar Pharma partners with clear insights to navigate evolving healthcare markets.',
    icon: <TrendingUp className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Tender Management',
    description:
      'Precision tender preparation, competitive sourcing, and compliant documentation ensure reliable participation across national and hospital tenders.',
    icon: <FileCheck2 className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Commercial & Marketing',
    description:
      'Tailored omnichannel medical outreach and regional launch strategies help partner brands establish strong, lasting clinical adoption.',
    icon: <Megaphone className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Institutional Supply',
    description:
      'Dedicated fulfillment for public ministries, private hospital networks, and centralized healthcare groups backed by vetted global manufacturers.',
    icon: <Building2 className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Cold-Chain & Logistics',
    description:
      'Validated 2°C–8°C warehousing, customs clearance, and real-time telemetry safeguard product potency from international ports to point of care.',
    icon: <ThermometerSnowflake className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Regulatory Affairs',
    description:
      'Experienced dossier compilation, product registration, and pharmacovigilance teams ensuring smooth approvals across regional health authorities.',
    icon: <ShieldCheck className="h-7 w-7" strokeWidth={1.8} />,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            OUR <span className="text-pharma-600">SERVICES</span>
          </h2>
        </div>

        {/* 6-Card Architectural Grid */}
        <div className="mt-14 grid overflow-hidden rounded-2xl border border-slate-200/80 bg-white sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const borderClasses = [
              'border-b border-slate-200/80 last:border-b-0',
              index % 2 === 0 ? 'sm:border-r sm:border-slate-200/80' : 'sm:border-r-0',
              index < 4 ? 'sm:border-b' : 'sm:border-b-0',
              index % 3 !== 2 ? 'lg:border-r lg:border-slate-200/80' : 'lg:border-r-0',
              index < 3 ? 'lg:border-b' : 'lg:border-b-0',
            ].join(' ')

            return (
              <div
                key={service.title}
                onMouseEnter={handleCoinFlipEnter}
                onMouseLeave={handleCoinFlipLeave}
                className={`group relative flex flex-col items-center p-8 text-center transition-colors duration-200 hover:bg-ice-50/40 sm:p-10 ${borderClasses}`}
              >
              {/* Subtle Circular Grid Watermark Behind Icon */}
              <div className="relative flex items-center justify-center">
                <div
                  className="pointer-events-none absolute h-36 w-36 rounded-full opacity-45"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(37, 99, 235, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.12) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                    maskImage:
                      'radial-gradient(circle, black 35%, transparent 72%)',
                    WebkitMaskImage:
                      'radial-gradient(circle, black 35%, transparent 72%)',
                  }}
                />
                <div
                  data-coin-flip
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-pharma-600 to-navy-900 text-white shadow-lg shadow-blue-600/20 ring-4 ring-ice-100 will-change-transform"
                >
                  {service.icon}
                </div>
              </div>

              <h3 className="mt-7 font-display text-xl font-bold text-slate-900">
                {service.title}
              </h3>

              <p className="mt-3 text-justify text-sm leading-[1.85] text-slate-600">
                {service.description}
              </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
