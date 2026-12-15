import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen bg-zinc-950 pt-28 pb-20 text-white">
      <div className="mx-auto max-w-6xl space-y-20 px-6">
        {/* Hero Section */}
        <section className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-red-500" />
              <span className="text-xs font-medium uppercase tracking-[0.35em] text-zinc-400">
                Our Story
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
              Built on restraint. Designed to outlast trends.
            </h1>

            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
              Asterion started with a simple frustration: everyday essentials
              were either overpriced or disposable. We strip away the noise to
              focus on clean silhouettes, durable materials, and functional
              detail—pieces you reach for without thinking twice.
            </p>
          </div>

          {/* Visual Frame */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
              alt="Asterion Studio"
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 text-[11px] uppercase tracking-widest text-zinc-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              Est. 2024 — Independent Studio
            </div>
          </div>
        </section>

        {/* Metrics Strip */}
        <section className="grid grid-cols-2 gap-6 border-y border-white/10 py-10 md:grid-cols-4">
          <div className="space-y-1">
            <p className="text-3xl font-semibold tracking-tight text-white">
              40+
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Countries Shipped
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-semibold tracking-tight text-white">
              12K+
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Active Members
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-semibold tracking-tight text-white">
              98%
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Verified Reviews
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-semibold tracking-tight text-red-500">
              24h
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Express Dispatch
            </p>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-400">
              What Defines Us
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              The Asterion Standard
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900 p-6 transition hover:border-red-500/40">
              <span className="text-xs font-semibold tracking-widest text-red-500">
                01
              </span>
              <h3 className="text-lg font-semibold text-white">
                Material First
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Every piece is sourced from vetted mills and tested for daily
                wear, weight, and longevity before it ever reaches the catalog.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900 p-6 transition hover:border-red-500/40">
              <span className="text-xs font-semibold tracking-widest text-red-500">
                02
              </span>
              <h3 className="text-lg font-semibold text-white">
                Intentional Design
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                No loud logos or seasonal gimmicks. We focus on proportion,
                utility, and monochrome palettes that pair effortlessly.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900 p-6 transition hover:border-red-500/40">
              <span className="text-xs font-semibold tracking-widest text-red-500">
                03
              </span>
              <h3 className="text-lg font-semibold text-white">
                Small-Batch Drops
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                We produce in controlled quantities to eliminate deadstock waste
                and maintain tight quality control on every release.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Ready to explore the lineup?
            </h2>
            <p className="text-sm text-zinc-400">
              Browse our latest curated essentials and seasonal drops.
            </p>
          </div>

          <a
            href="#"
            className="shrink-0 rounded-lg bg-red-500 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-red-600 active:scale-[0.99]"
          >
            Shop Collection
          </a>
        </section>
      </div>
    </div>
  )
}

export default About