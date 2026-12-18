import globalMapImg from '../assets/global-map.jpg'

const regions = [
  { name: 'LATAM', top: '66%', left: '26%' },
  { name: 'AFRICA', top: '60%', left: '49%' },
  { name: 'GCC', top: '48%', left: '57%' },
  { name: 'CIS', top: '28%', left: '66%' },
  { name: 'ASIA', top: '45%', left: '76%' },
]

export function GlobalPresenceSection() {
  return (
    <section
      id="global-presence"
      className="border-t border-slate-100 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 rounded-full bg-pharma-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-pharma-600">
                International Reach
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Global <span className="text-pharma-600">Presence</span>
            </h2>

            <p className="mt-6 text-justify text-base leading-[1.9] text-slate-600">
              Pillar Pharma maintains a strong and expanding international
              footprint, operating strategically across the GCC, CIS, LATAM,
              South Asia, and African regions. Backed by an agile commercial and
              cold-chain distribution network, we deliver seamless market access
              and dependable product availability across diverse healthcare
              systems.
            </p>

            <p className="mt-6 text-justify text-base leading-[1.9] text-slate-600">
              Through long-term manufacturer alliances and strict adherence to
              global regulatory and GDP standards, Pillar Pharma ensures
              continuity of supply, clinical integrity, and operational
              reliability for hospitals, pharmacies, and national health
              institutions.
            </p>
          </div>

          {/* Right Column: World Map Visual */}
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl bg-white p-2 sm:p-4">
              {/* Top-right Global Callout */}
              <div className="mb-3 flex justify-end sm:mb-0 sm:pr-4">
                <div className="inline-flex flex-col items-end">
                  <span className="font-display text-2xl font-extrabold tracking-tight text-pharma-600 sm:text-3xl">
                    Global Network
                  </span>
                </div>
              </div>

              {/* Map Container with Crisp HTML Region Pins */}
              <div className="relative w-full">
                <img
                  src={globalMapImg}
                  alt="Pillar Pharma global distribution network map"
                  className="w-full object-contain"
                />

                {regions.map((region) => (
                  <div
                    key={region.name}
                    style={{ top: region.top, left: region.left }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span className="rounded-md border border-blue-200 bg-white/95 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-navy-900 shadow-sm backdrop-blur-xs sm:px-2.5 sm:text-[10px]">
                        {region.name}
                      </span>
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pharma-400 opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white bg-pharma-600 shadow-xs" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
