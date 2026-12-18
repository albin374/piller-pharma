import {
  Brain,
  Dna,
  HeartPulse,
  Stethoscope,
  Syringe,
  Wind,
} from 'lucide-react'
import { handleCoinFlipEnter, handleCoinFlipLeave } from '../utils/coinFlip'

const products = [
  {
    title: 'Inhalation Anesthetics',
    description:
      'High-purity volatile anesthetics including Sevoflurane, Isoflurane, and Desflurane supplied to operating theaters with validated safety packaging.',
    icon: <Wind className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Sterile Injectables',
    description:
      'Ampoules, lyophilized vials, IV antibiotics, and critical care infusions manufactured in GMP-certified facilities for acute hospital care.',
    icon: <Syringe className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Cardiovascular & Metabolic',
    description:
      'Clinically proven oral therapeutics supporting long-term management of hypertension, dyslipidemia, and diabetes across primary care.',
    icon: <HeartPulse className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Biologics & Oncology',
    description:
      'Temperature-sensitive monoclonal antibodies, targeted oncology therapies, and immunology treatments delivered under 2°C–8°C control.',
    icon: <Dna className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'CNS & Respiratory',
    description:
      'Targeted central nervous system formulations, bronchodilators, and respiratory inhalation therapies engineered for daily patient relief.',
    icon: <Brain className="h-7 w-7" strokeWidth={1.8} />,
  },
  {
    title: 'Clinical Nutrition & Devices',
    description:
      'Parenteral nutrition, pediatric supplements, and point-of-care diagnostic kits trusted by hospitals, clinics, and pharmacies.',
    icon: <Stethoscope className="h-7 w-7" strokeWidth={1.8} />,
  },
]

export function ProductsSection() {
  return (
    <section
      id="products"
      className="relative z-10 bg-white py-20 shadow-[0_-12px_40px_rgba(15,23,42,0.18)] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            OUR <span className="text-pharma-600">PRODUCTS</span>
          </h2>
        </div>

        {/* 6-Card Architectural Grid (matching Services card model) */}
        <div className="mt-14 grid overflow-hidden rounded-2xl border border-slate-200/80 bg-white sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const borderClasses = [
              'border-b border-slate-200/80 last:border-b-0',
              index % 2 === 0 ? 'sm:border-r sm:border-slate-200/80' : 'sm:border-r-0',
              index < 4 ? 'sm:border-b' : 'sm:border-b-0',
              index % 3 !== 2 ? 'lg:border-r lg:border-slate-200/80' : 'lg:border-r-0',
              index < 3 ? 'lg:border-b' : 'lg:border-b-0',
            ].join(' ')

            return (
              <div
                key={product.title}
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
                    {product.icon}
                  </div>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold text-slate-900">
                  {product.title}
                </h3>

                <p className="mt-3 text-justify text-sm leading-[1.85] text-slate-600">
                  {product.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
