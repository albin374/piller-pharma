import { useMemo, useState } from 'react'
import {
  Activity,
  ChevronRight,
  Droplets,
  FileCheck2,
  FlaskConical,
  HeartPulse,
  Microscope,
  PackageCheck,
  Search,
  ShieldCheck,
  Syringe,
  ThermometerSnowflake,
} from 'lucide-react'
import productsBannerImg from '../assets/products.png'

interface ProductsPageProps {
  onNavigate: (path: string, hash?: string) => void
}

type Category =
  | 'All'
  | 'Hospital & Critical Care'
  | 'Anti-Infectives'
  | 'Chronic & Metabolic'
  | 'Specialty Biologics'
  | 'Surgical & Wound Care'
  | 'Clinical Diagnostics'

interface ProductItem {
  name: string
  category: Exclude<Category, 'All'>
  form: string
  storage: string
  description: string
}

const therapeuticDivisions: {
  title: Exclude<Category, 'All'>
  description: string
  icon: typeof Syringe
}[] = [
  {
    title: 'Hospital & Critical Care',
    description:
      'Essential ICU sedatives, emergency injectables, and electrolyte infusions formulated for high-acuity operating rooms and emergency departments.',
    icon: Syringe,
  },
  {
    title: 'Anti-Infectives',
    description:
      'Broad-spectrum parenteral antibiotics, antifungals, and targeted antimicrobials supporting hospital stewardship programs.',
    icon: FlaskConical,
  },
  {
    title: 'Chronic & Metabolic',
    description:
      'Once-daily oral cardiovascular, lipid-lowering, and glycemic control therapies trusted by outpatient clinics and retail pharmacies.',
    icon: HeartPulse,
  },
  {
    title: 'Specialty Biologics',
    description:
      'Biosimilars, immunomodulators, and oncology supportive-care therapies managed under strict 2°C–8°C cold-chain telemetry.',
    icon: Activity,
  },
  {
    title: 'Surgical & Wound Care',
    description:
      'Sterile irrigation solutions, hemostatic agents, and advanced antimicrobial dressings designed for post-operative recovery.',
    icon: Droplets,
  },
  {
    title: 'Clinical Diagnostics',
    description:
      'Rapid point-of-care assay kits, laboratory reagents, and sterile specimen collection consumables for timely clinical decisions.',
    icon: Microscope,
  },
]

const categories: Category[] = [
  'All',
  'Hospital & Critical Care',
  'Anti-Infectives',
  'Chronic & Metabolic',
  'Specialty Biologics',
  'Surgical & Wound Care',
  'Clinical Diagnostics',
]

const catalog: ProductItem[] = [
  {
    name: 'Dexmedetomidine HCl 200 mcg',
    category: 'Hospital & Critical Care',
    form: '2 ml Sterile Concentrate Vial',
    storage: '15°C–25°C Controlled',
    description:
      'Selective alpha-2 adrenergic agonist indicated for continuous sedation of intubated and mechanically ventilated ICU patients.',
  },
  {
    name: 'Norepinephrine Bitartrate IV',
    category: 'Hospital & Critical Care',
    form: '4 mg / 4 ml Glass Ampoule',
    storage: 'Below 25°C (Light Protected)',
    description:
      'First-line vasopressor formulation for acute hemodynamic stabilization and blood pressure restoration in shock.',
  },
  {
    name: 'Piperacillin / Tazobactam 4.5 g',
    category: 'Anti-Infectives',
    form: 'Lyophilized Powder for IV Infusion',
    storage: 'Below 25°C',
    description:
      'Extended-spectrum beta-lactam/beta-lactamase inhibitor combination for polymicrobial hospital infections.',
  },
  {
    name: 'Voriconazole 200 mg IV',
    category: 'Anti-Infectives',
    form: 'Single-Dose Lyophilized Vial',
    storage: '15°C–30°C Controlled',
    description:
      'Triazole antifungal therapy indicated for invasive aspergillosis and serious fungal infections in immunocompromised patients.',
  },
  {
    name: 'Rosuvastatin / Ezetimibe',
    category: 'Chronic & Metabolic',
    form: '10 mg / 10 mg Film-Coated Tablet',
    storage: 'Below 30°C',
    description:
      'Dual-mechanism lipid-lowering combination supporting intensive LDL-cholesterol reduction in high-risk cardiovascular patients.',
  },
  {
    name: 'Empagliflozin 10 mg / 25 mg',
    category: 'Chronic & Metabolic',
    form: 'Blister Pack (30 Tablets)',
    storage: '15°C–30°C Controlled',
    description:
      'SGLT2 inhibitor supporting glycemic control in Type 2 diabetes alongside cardiorenal risk reduction.',
  },
  {
    name: 'Pegfilgrastim 6 mg/0.6 ml',
    category: 'Specialty Biologics',
    form: 'Pre-Filled Safety Syringe',
    storage: '2°C–8°C Cold-Chain',
    description:
      'Long-acting granulocyte colony-stimulating factor reducing febrile neutropenia risk during myelosuppressive chemotherapy.',
  },
  {
    name: 'Adalimumab Biosimilar 40 mg',
    category: 'Specialty Biologics',
    form: 'Auto-Injector Pen',
    storage: '2°C–8°C Cold-Chain',
    description:
      'Citrate-free monoclonal antibody formulation for rheumatoid arthritis, Crohn’s disease, and plaque psoriasis.',
  },
  {
    name: 'Silver Alginate Wound Matrix',
    category: 'Surgical & Wound Care',
    form: '10 cm × 10 cm Sterile Dressing',
    storage: 'Dry Ambient Storage',
    description:
      'Sustained-release antimicrobial dressing engineered for exuding surgical wounds, ulcers, and post-trauma care.',
  },
  {
    name: 'Sodium Chloride 0.9% Irrigation',
    category: 'Surgical & Wound Care',
    form: '1,000 ml Sterile Pour Bottle',
    storage: 'Below 25°C',
    description:
      'Pyrogen-free isotonic sterile solution for intraoperative tissue irrigation and wound cleansing.',
  },
  {
    name: 'Troponin-I Quantitative Cassette',
    category: 'Clinical Diagnostics',
    form: '25-Test Immunoassay Box',
    storage: '2°C–8°C Validated',
    description:
      'High-sensitivity point-of-care cardiac biomarker assay delivering quantitative emergency triage results in under 15 minutes.',
  },
  {
    name: 'Multiplex Respiratory PCR Panel',
    category: 'Clinical Diagnostics',
    form: 'Sealed Reagent Cartridges',
    storage: '2°C–8°C Cold-Chain',
    description:
      'Rapid molecular diagnostic panel detecting common viral and bacterial respiratory pathogens from a single swab.',
  },
]

const qualityStandards = [
  {
    title: 'GMP-Verified Sourcing',
    description:
      'Every product is procured directly from WHO-GMP, EU-GMP, or FDA-inspected manufacturing sites.',
    icon: ShieldCheck,
  },
  {
    title: '2°C–8°C Active Telemetry',
    description:
      'Continuous digital temperature logging safeguards biologics and diagnostic reagents from warehouse to ward.',
    icon: ThermometerSnowflake,
  },
  {
    title: 'Batch Serialization',
    description:
      'Full GS1 barcode traceability and anti-tamper packaging ensure end-to-end supply chain authenticity.',
    icon: PackageCheck,
  },
  {
    title: 'CTD Dossier Readiness',
    description:
      'Complete regulatory files, stability data, and Certificate of Analysis (CoA) documentation per batch.',
    icon: FileCheck2,
  },
]

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return catalog.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.form.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [selectedCategory, searchQuery])

  return (
    <>
      {/* 1. Page Title / Breadcrumb Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
        <img
          src={productsBannerImg}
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
                Products
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Product Catalog
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Hospital critical-care injectables, anti-infectives, specialty
            biologics, and clinical diagnostics curated for institutional and
            pharmacy supply.
          </p>
        </div>
      </section>

      {/* 2. Therapeutic Divisions Grid */}
      <section className="relative z-10 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                Therapeutic Scope
              </span>
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Core <span className="text-pharma-600">Categories</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {therapeuticDivisions.map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-8 shadow-md shadow-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ice-100 text-pharma-600 transition-colors group-hover:bg-pharma-600 group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Filterable Product Portfolio */}
      <section
        id="formulary-portfolio"
        className="border-t border-slate-100 bg-ice-50/60 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                  Formulary Index
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Representative <span className="text-pharma-600">Products</span>
              </h2>
            </div>

            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formulations, dosage forms..."
                aria-label="Search products"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-xs transition-colors focus:border-pharma-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-pharma-600 text-white shadow-sm shadow-blue-600/25'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-pharma-400 hover:text-pharma-600'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-lg"
                >
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-navy-900/80">
                      {product.form}
                    </p>

                    <p className="mt-3 text-justify text-sm leading-[1.8] text-slate-600">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate('/contact')
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pharma-600 transition-colors hover:text-navy-900"
                    >
                      <span>Request Dossier / Quote</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                No matching formulations found
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try adjusting your search term or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All')
                  setSearchQuery('')
                }}
                className="mt-5 rounded-lg bg-pharma-600 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-900"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Quality & Compliance Assurance Strip */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {qualityStandards.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200/80 bg-ice-50/50 p-7 transition-all hover:-translate-y-1 hover:border-pharma-400/40 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-pharma-600 to-navy-900 text-white shadow-sm">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
