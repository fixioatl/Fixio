'use client'

import { Database, ShieldCheck, Eye, Handshake } from 'lucide-react'
import { Reveal } from './reveal'

const reasons = [
  {
    icon: Database,
    title: 'Data-Driven Decisions',
    desc: 'Every sourcing move is informed by real demand and market signals.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Network',
    desc: 'A vetted base of manufacturing and distribution partners.',
  },
  {
    icon: Eye,
    title: 'Transparent Process',
    desc: 'Complete visibility from opportunity to delivery.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnerships',
    desc: 'We build sourcing systems designed to grow with you.',
  },
]

export function WhyFixio() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Why FIXIO
          </span>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={0.06 * i} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/15">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-accent">
                  <r.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {r.desc}
                </p>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
