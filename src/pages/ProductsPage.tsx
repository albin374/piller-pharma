import { useMemo, useState } from 'react'
import {
  ChevronRight,
  FileCheck2,
  PackageCheck,
  Search,
  ShieldCheck,
  ThermometerSnowflake,
} from 'lucide-react'
import productsBannerImg from '../assets/products.png'
import { ProductsSection } from '../components/ProductsSection'

interface ProductsPageProps {
  onNavigate: (path: string, hash?: string) => void
}

type Category =
  | 'All'
  | 'Inhalation Anesthetics'
  | 'Sterile Injectables'
  | 'Cardiovascular & Metabolic'
  | 'Biologics & Oncology'
  | 'CNS & Respiratory'
  | 'Clinical Nutrition & Devices'

interface ProductItem {
  name: string
  category: Exclude<Category, 'All'>
  form: string
  storage: string
  description: string
}

const categories: Category[] = [
  'All',
  'Inhalation Anesthetics',
  'Sterile Injectables',
  'Cardiovascular & Metabolic',
  'Biologics & Oncology',
  'CNS & Respiratory',
  'Clinical Nutrition & Devices',
]

const catalog: ProductItem[] = [
  {
    name: 'Sevoflurane USP',
    category: 'Inhalation Anesthetics',
    form: '250 ml Volatile Liquid Bottle',
    storage: '15°C–30°C Controlled',
    description:
      'High-purity general inhalation anesthetic for induction and maintenance of anesthesia in adult and pediatric surgical procedures.',
  },
  {
    name: 'Isoflurane USP',
    category: 'Inhalation Anesthetics',
    form: '100 ml / 250 ml Amber Bottle',
    storage: '15°C–30°C Controlled',
    description:
      'Reliable halogenated ether anesthetic engineered for stable hemodynamic maintenance in hospital operating theaters.',
  },
  {
    name: 'Desflurane',
    category: 'Inhalation Anesthetics',
    form: '240 ml Vaporizer-Ready Bottle',
    storage: '15°C–30°C Controlled',
    description:
      'Rapid-onset, rapid-recovery volatile anesthetic supporting fast-track ambulatory and inpatient surgical workflows.',
  },
  {
    name: 'Meropenem IV',
    category: 'Sterile Injectables',
    form: '500 mg / 1 g Lyophilized Vial',
    storage: 'Below 25°C',
    description:
      'Broad-spectrum carbapenem antibiotic for severe hospital-acquired bacterial infections and ICU critical care.',
  },
  {
    name: 'Propofol 1% Emulsion',
    category: 'Sterile Injectables',
    form: '20 ml Ampoule / 50 ml Vial',
    storage: '2°C–25°C (Do Not Freeze)',
    description:
      'Short-acting intravenous anesthetic agent for procedural sedation, ICU sedation, and general anesthesia induction.',
  },
  {
    name: 'Enoxaparin Sodium',
    category: 'Cardiovascular & Metabolic',
    form: '40 mg / 60 mg Pre-Filled Syringe',
    storage: 'Below 25°C',
    description:
      'Low-molecular-weight heparin indicated for DVT prophylaxis, acute coronary syndrome, and perioperative anticoagulation.',
  },
  {
    name: 'Insulin Glargine 100 IU/ml',
    category: 'Cardiovascular & Metabolic',
    form: '3 ml Pre-Filled Pen',
    storage: '2°C–8°C Cold-Chain',
    description:
      'Long-acting basal insulin analog providing consistent 24-hour glycemic control for Type 1 and Type 2 diabetes.',
  },
  {
    name: 'Targeted Oncology mAbs',
    category: 'Biologics & Oncology',
    form: 'Single-Dose Sterile Vial',
    storage: '2°C–8°C Cold-Chain',
    description:
      'Temperature-controlled monoclonal antibody formulations sourced from GMP-certified global biologics manufacturers.',
  },
  {
    name: 'Budesonide / Formoterol',
    category: 'CNS & Respiratory',
    form: 'Dry Powder / Metered Inhaler',
    storage: 'Below 25°C',
    description:
      'Dual-action inhaled corticosteroid and LABA therapy for maintenance and reliever management of asthma and COPD.',
  },
  {
    name: 'Levetiracetam Oral & IV',
    category: 'CNS & Respiratory',
    form: '500 mg Tablet / 500 mg Vial',
    storage: '15°C–25°C Controlled',
    description:
      'Broad-spectrum antiepileptic therapy supporting acute hospital neurology and long-term outpatient seizure control.',
  },
  {
    name: 'Total Parenteral Nutrition',
    category: 'Clinical Nutrition & Devices',
    form: '3-Chamber IV Nutrition Bag',
    storage: 'Below 25°C',
    description:
      'Balanced amino acid, lipid, and glucose infusion bags formulated for neonatal, pediatric, and adult ICU nutritional support.',
  },
  {
    name: 'Point-of-Care Diagnostic Kits',
    category: 'Clinical Nutrition & Devices',
    form: 'Rapid Assay Cartridges & Strips',
    storage: '2°C–30°C Validated',
    description:
      'CE-marked rapid clinical diagnostics for cardiac markers, infectious disease screening, and hospital laboratory workflows.',
  },
]

const qualityPillars = [
  {
    title: 'WHO-GDP Certified',
    description:
      'Every warehouse and transit lane operates under Good Distribution Practice protocols.',
    icon: ShieldCheck,
  },
  {
    title: '2°C–8°C Cold-Chain',
    description:
      'Continuous real-time telemetry protects temperature-sensitive biologics and vaccines.',
    icon: ThermometerSnowflake,
  },
  {
    title: 'Full Serialization',
    description:
      'End-to-end batch traceability and anti-counterfeit verification on every shipment.',
    icon: PackageCheck,
  },
  {
    title: 'Regulatory Dossiers',
    description:
      'Complete CTD documentation and pharmacovigilance support for regional approvals.',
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
            Products
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            1,200+ registered pharmaceutical formulations, specialty hospital
            therapies, and clinical diagnostics sourced from 50+ global
            manufacturers.
          </p>
        </div>
      </section>

      {/* 2. Therapeutic Categories Overview */}
      <ProductsSection />

      {/* 3. Filterable Product Catalog */}
      <section className="border-t border-slate-100 bg-ice-50/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                  Featured Formulations
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Product <span className="text-pharma-600">Portfolio</span>
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, forms, or categories..."
                aria-label="Search products"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-xs transition-colors focus:border-pharma-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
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

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-ice-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-pharma-600">
                        {product.category}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {product.storage}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-extrabold text-slate-900">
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
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pharma-600 transition-colors hover:text-navy-900"
                    >
                      <span>Request Dossier / Inquiry</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                No matching products found
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try clearing your search or selecting another therapeutic
                category.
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
            {qualityPillars.map((pillar) => {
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
