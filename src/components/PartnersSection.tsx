const partners = [
  {
    name: 'MedCore Labs',
    subtitle: 'Pharmaceuticals',
    mark: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="6" className="fill-pharma-600/10 stroke-pharma-600" strokeWidth="1.8" />
        <path d="M16 10v12M10 16h12" className="stroke-pharma-600" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Vanguard Bio',
    subtitle: 'Life Sciences',
    mark: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
        <path d="M8 8l8 16 8-16" className="stroke-navy-900" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="11" r="2.5" className="fill-pharma-500" />
      </svg>
    ),
  },
  {
    name: 'Aurelia Pharma',
    subtitle: 'Global Formulations',
    mark: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" className="stroke-pharma-600" strokeWidth="1.8" />
        <path d="M11 18c2-5 8-5 10 0" className="stroke-navy-900" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="12" r="2" className="fill-pharma-600" />
      </svg>
    ),
  },
  {
    name: 'Nordic Care',
    subtitle: 'Biologics',
    mark: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
        <path d="M16 5l9 5v12l-9 5-9-5V10l9-5z" className="fill-ice-100 stroke-pharma-600" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="3" className="fill-navy-900" />
      </svg>
    ),
  },
  {
    name: 'BioAxis Global',
    subtitle: 'Clinical Supply',
    mark: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
        <circle cx="12" cy="16" r="6" className="stroke-pharma-600" strokeWidth="1.8" />
        <circle cx="20" cy="16" r="6" className="stroke-navy-900" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: 'Apex Diagnostics',
    subtitle: 'MedTech Systems',
    mark: (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
        <path d="M6 22l7-12 5 8 4-5 4 9" className="stroke-pharma-600" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="border-t border-slate-100 bg-ice-50/70 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-5xl">
            Our <span className="text-pharma-600">Partners</span>
          </h2>
        </div>

        {/* Partner Logos Row */}
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="group flex flex-col items-center justify-center rounded-2xl border border-blue-100/80 bg-white px-5 py-7 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-pharma-400/50 hover:shadow-md hover:shadow-navy-900/5"
            >
              <div className="transition-transform duration-200 group-hover:scale-105">
                {partner.mark}
              </div>
              <div className="mt-3 font-display text-sm font-bold tracking-tight text-navy-900">
                {partner.name}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                {partner.subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
