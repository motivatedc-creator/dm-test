export default function DriverMadeHomepageRedesign() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-white/10 to-violet-500/20 ring-1 ring-white/10 flex items-center justify-center overflow-hidden">
              <div className="text-lg font-black tracking-tight">DM</div>
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.2em] uppercase text-white">DriverMade</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/45">Engineering-led automotive</div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/70 lg:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#brands" className="transition hover:text-white">Brands</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:bg-white/10 lg:inline-flex">
              WhatsApp
            </button>
            <button className="rounded-2xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_40px_rgba(139,92,246,0.35)] transition hover:bg-violet-500">
              Book Now
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.22),transparent_35%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.06),transparent_30%)]" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:64px_64px]" />

          <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-violet-200">
                Abu Dhabi · Performance & Technical Care
              </div>

              <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                Precision for
                <span className="block text-violet-400">drivers who care</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/68 sm:text-lg">
                DriverMade is built around measured performance, diagnostics-first repair, and execution without guesswork. Premium standards. Real workshop credibility. Zero generic garage energy.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button className="rounded-2xl bg-violet-600 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_50px_rgba(139,92,246,0.35)] transition hover:bg-violet-500">
                  Explore Builds
                </button>
                <button className="rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/10">
                  View Services
                </button>
              </div>

              <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
                <div>
                  <div className="text-2xl font-bold text-white">2</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">Divisions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">Diagnostics</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">Before replacement</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">Abu Dhabi</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">Musaffah M2</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-10 rounded-[40px] bg-violet-500/15 blur-3xl" />
              <div className="relative rounded-[32px] border border-white/10 bg-white/[0.03] p-4 shadow-2xl backdrop-blur-sm">
                <div className="aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
                  <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/10 bg-black/60 p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-[0.28em] text-white/45">DriverMade</div>
                        <div className="mt-2 max-w-[14rem] text-3xl font-black uppercase leading-none tracking-[-0.04em] text-white">
                          Engineering-led
                        </div>
                      </div>
                      <div className="rounded-2xl border border-violet-400/30 bg-violet-500/15 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-violet-200">
                        Premium Standard
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="text-xs uppercase tracking-[0.22em] text-white/45">Performance Division</div>
                        <div className="mt-2 text-sm text-white/75">Calibration, build direction, measured gains, safety margins.</div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="text-xs uppercase tracking-[0.22em] text-white/45">Repair Division</div>
                        <div className="mt-2 text-sm text-white/75">Precision repair, technical care, diagnostics-first workflow.</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-5">
                      <div>
                        <div className="text-xs uppercase tracking-[0.22em] text-white/45">Brand language</div>
                        <div className="mt-2 text-sm text-white/80">Sharp. Dark. Technical. Controlled.</div>
                      </div>
                      <div className="h-12 w-12 rounded-2xl bg-violet-600 shadow-[0_0_35px_rgba(139,92,246,0.45)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
