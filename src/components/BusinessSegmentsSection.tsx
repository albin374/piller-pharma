import {
  Factory,
  HeartHandshake,
  Microscope,
  PawPrint,
} from 'lucide-react'

const segments = [
  {
    title: 'HUMAN HEALTHCARE',
    description:
      'We specialize in procuring and distributing high-quality medicines, ensuring reliable access to essential therapies across all our established healthcare markets.',
    icon: <HeartHandshake className="h-11 w-11" strokeWidth={1.6} />,
  },
  {
    title: 'DIAGNOSTICS',
    description:
      'We supply precision diagnostic solutions and clinical testing products, supporting timely detection and patient care across hospitals and laboratories.',
    icon: <Microscope className="h-11 w-11" strokeWidth={1.6} />,
  },
  {
    title: 'VETERINARY',
    description:
      'We represent trusted veterinary pharmaceutical brands, delivering reliable animal health formulations and specialized distribution to regional partners.',
    icon: <PawPrint className="h-11 w-11" strokeWidth={1.6} />,
  },
  {
    title: 'MANUFACTURING',
    description:
      'Committed to delivering compliant, quality-assured pharmaceutical and medical solutions through GMP-certified manufacturing partnerships.',
    icon: <Factory className="h-11 w-11" strokeWidth={1.6} />,
  },
]

export function BusinessSegmentsSection() {
  return (
    <section
      id="segments"
      className="relative overflow-hidden bg-gradient-to-b from-ice-50 via-ice-100/60 to-ice-50 py-20 lg:py-24"
    >
      {/* Subtle Blue Dot-Wave Background Pattern */}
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
              Our Divisions
            </span>
          </div>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-5xl">
            Business <span className="text-pharma-600">Segments</span>
          </h2>
        </div>

        {/* 4 Minimalist White Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map((segment) => (
            <article
              key={segment.title}
              className="group flex flex-col items-center border border-blue-100/80 bg-white px-7 py-10 text-center shadow-lg shadow-navy-900/5 transition-all duration-200 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-xl hover:shadow-blue-900/10"
            >
              <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-slate-900 sm:text-lg">
                {segment.title}
              </h3>

              <div className="my-7 text-pharma-600 transition-transform duration-200 group-hover:scale-110">
                {segment.icon}
              </div>

              <p className="text-justify text-sm leading-[1.85] text-slate-600">
                {segment.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
