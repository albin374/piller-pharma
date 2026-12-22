import { useState } from 'react'
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import contactBannerImg from '../assets/Healthcare Contact Icons and Stethoscope.png'

interface ContactPageProps {
  onNavigate: (path: string, hash?: string) => void
}

const departmentEmails = [
  {
    label: 'For Business & Partnerships',
    email: 'info@pillarpharma.com',
  },
  {
    label: 'For Safety & Quality (PV)',
    email: 'safety@pillarpharma.com',
  },
  {
    label: 'For Career Opportunities',
    email: 'careers@pillarpharma.com',
  },
]

const regionalHubs = [
  {
    region: 'GCC & Middle East',
    detail: 'Regional headquarters in Dubai serving UAE, KSA, Oman, Kuwait, Bahrain, and Qatar.',
  },
  {
    region: 'CIS Region',
    detail: 'Dedicated regulatory, tender, and specialty hospital distribution across Central Asia & CIS.',
  },
  {
    region: 'Africa & South Asia',
    detail: 'Institutional supply and cold-chain logistics supporting public and private healthcare.',
  },
  {
    region: 'LATAM Markets',
    detail: 'Strategic manufacturer alliances and dossier registration across Latin America.',
  },
]

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    inquiryType: 'Business Partnership',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      inquiryType: 'Business Partnership',
      message: '',
    })
    setSubmitted(false)
  }

  return (
    <>
      {/* 1. Page Title / Breadcrumb Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
        <img
          src={contactBannerImg}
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
                Contact Us
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Connect with our Dubai headquarters for pharmaceutical distribution,
            tender collaborations, regulatory affairs, and strategic healthcare
            partnerships.
          </p>
        </div>
      </section>

      {/* 2. Contact Information & Inquiry Form */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Direct Contact Details */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                    Get In Touch
                  </span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Let&apos;s Start a{' '}
                  <span className="text-pharma-600">Conversation</span>
                </h2>
                <p className="mt-4 text-justify text-base leading-[1.85] text-slate-600">
                  Whether you are a global pharmaceutical manufacturer seeking
                  regional market access or a healthcare institution looking for
                  reliable supply, our team is ready to assist.
                </p>
              </div>

              {/* Primary Contact Cards */}
              <div className="space-y-4">
                <a
                  href="tel:+97145876443"
                  className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-ice-50/50 p-5 transition-all hover:border-pharma-400/50 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-pharma-600 to-navy-900 text-white shadow-sm">
                    <Phone className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Direct Line
                    </span>
                    <div className="mt-0.5 font-display text-base font-extrabold text-navy-950">
                      +971 4 587 6443
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-ice-50/50 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-pharma-600 to-navy-900 text-white shadow-sm">
                    <MapPin className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Headquarters
                    </span>
                    <div className="mt-0.5 font-display text-base font-bold text-navy-950">
                      Global Healthcare &amp; Distribution Hub
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600">
                      Business Bay, Dubai, United Arab Emirates
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-ice-50/50 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-pharma-600 to-navy-900 text-white shadow-sm">
                    <Clock className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Business Hours
                    </span>
                    <div className="mt-0.5 text-sm font-semibold text-navy-950">
                      Monday – Friday: 9:00 AM – 6:00 PM (GST)
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Emails */}
              <div className="rounded-2xl border border-slate-200/80 bg-navy-950 p-6 text-white">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-sky-300">
                  Department Directory
                </h3>
                <div className="mt-4 space-y-3.5">
                  {departmentEmails.map((dept) => (
                    <div key={dept.email}>
                      <div className="text-xs text-slate-400">{dept.label}</div>
                      <a
                        href={`mailto:${dept.email}`}
                        className="mt-0.5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-sky-300"
                      >
                        <Mail className="h-4 w-4 text-sky-400" />
                        <span>{dept.email}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/80 bg-ice-50/60 p-8 shadow-sm sm:p-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pharma-600 text-white">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-slate-900">
                      Send Us a Message
                    </h3>
                    <p className="text-xs text-slate-500">
                      Our team typically responds within one business day.
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-xs">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h4 className="mt-4 font-display text-xl font-extrabold text-slate-900">
                      Thank You, {formData.name || 'Partner'}
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Your inquiry regarding{' '}
                      <strong className="text-slate-900">
                        {formData.inquiryType}
                      </strong>{' '}
                      has been recorded. You can also reach us directly at{' '}
                      <a
                        href="mailto:info@pillarpharma.com"
                        className="font-semibold text-pharma-600 underline"
                      >
                        info@pillarpharma.com
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 rounded-xl bg-pharma-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          placeholder="Dr. Sarah Al Mansoor"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-pharma-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              company: e.target.value,
                            }))
                          }
                          placeholder="Hospital or Pharma Partner"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-pharma-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-pharma-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          placeholder="+971 50 000 0000"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-pharma-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="contact-type"
                        value={formData.inquiryType}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            inquiryType: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-pharma-500 focus:outline-none"
                      >
                        <option value="Business Partnership">
                          Business Partnership
                        </option>
                        <option value="Product & Tender Inquiry">
                          Product &amp; Tender Inquiry
                        </option>
                        <option value="Regulatory & Pharmacovigilance">
                          Regulatory &amp; Pharmacovigilance
                        </option>
                        <option value="Careers">Careers</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder="Tell us about your product portfolio, regional requirements, or partnership goals..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-pharma-500 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pharma-600 px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-navy-900 sm:w-auto"
                    >
                      <span>Submit Inquiry</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Location Map */}
      <section className="border-t border-slate-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                  Find Us
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Our Dubai <span className="text-pharma-600">Headquarters</span>
              </h2>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Business+Bay+Dubai+UAE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-ice-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy-900 transition-colors hover:border-pharma-500 hover:bg-pharma-600 hover:text-white sm:self-auto"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-ice-50 shadow-lg shadow-navy-900/5">
            <iframe
              title="Pillar Pharma Headquarters - Business Bay, Dubai, UAE"
              src="https://maps.google.com/maps?q=Business%20Bay%2C%20Dubai%2C%20UAE&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[380px] w-full border-0 sm:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* 4. Regional Coverage Strip */}
      <section className="border-t border-slate-100 bg-ice-50/70 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Regional <span className="text-pharma-600">Support Hubs</span>
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Coordinated commercial, regulatory, and cold-chain operations
              across 26+ countries.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {regionalHubs.map((hub) => (
              <div
                key={hub.region}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-pharma-400/50 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ice-100 text-pharma-600">
                  <Globe2 className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900">
                  {hub.region}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {hub.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
