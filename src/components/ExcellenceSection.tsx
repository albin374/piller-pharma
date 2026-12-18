import { Award, Compass, Eye, Target } from 'lucide-react'
import excellenceBg from '../assets/excellence-bg.webp'
import excellenceVideo from '../assets/7230300-uhd_3840_2160_25fps.mp4'

const pillars = [
  {
    title: 'OUR MISSION',
    description:
      'To support global healthcare distribution by delivering quality-assured pharmaceuticals, resilient cold-chain logistics, and strict regulatory compliance across every market we serve.',
    icon: <Target className="h-6 w-6" strokeWidth={1.8} />,
  },
  {
    title: 'OUR VISION',
    description:
      'To be the most trusted pharmaceutical distribution partner globally—recognized for clinical integrity, operational speed, and seamless access to life-enhancing therapies.',
    icon: <Eye className="h-6 w-6" strokeWidth={1.8} />,
  },
  {
    title: 'OUR VALUES',
    description:
      'Integrity, transparency, and patient-first accountability guide every decision—backed by ethical sourcing, GDP precision, and continuous quality improvement.',
    icon: <Award className="h-6 w-6" strokeWidth={1.8} />,
  },
  {
    title: 'OUR GOALS',
    description:
      'To expand our international distribution footprint, deepen long-term manufacturer alliances, and guarantee uninterrupted access to essential medicines worldwide.',
    icon: <Compass className="h-6 w-6" strokeWidth={1.8} />,
  },
]

export function ExcellenceSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          className="h-full w-full object-cover object-center"
          src={excellenceVideo}
          poster={excellenceBg}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Crisp Dark Slate-Navy Overlay (lets cleanroom video show clearly without haze) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-950/75 via-navy-950/55 to-slate-950/70"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Content & Cards */}
      <div className="relative z-10 flex items-center py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Driven By Excellence
          </h2>

          {/* 4 Glassmorphic Pillar Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-white/15 bg-slate-950/65 p-7 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-slate-950/80"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-pharma-600 text-white shadow-lg shadow-sky-500/25">
                  {item.icon}
                </div>

                <h3 className="mt-6 font-display text-xl font-extrabold uppercase tracking-wide text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-justify text-sm leading-[1.85] text-slate-200/90">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
