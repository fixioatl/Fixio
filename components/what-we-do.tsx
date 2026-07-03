'use client'

import {
  Brain,
  Search,
  LineChart,
  ClipboardList,
  BadgeCheck,
  Truck,
} from 'lucide-react'
import { Reveal } from './reveal'

const items = [
  {
    icon: Brain,
    title: 'Product Intelligence',
    desc: 'Data-led signals on what to source and why.',
  },
  {
    icon: Search,
    title: 'Supplier Discovery',
    desc: 'Locate and shortlist qualified manufacturers.',
  },
  {
    icon: LineChart,
    title: 'Market Research',
    desc: 'Understand demand before you commit.',
  },
  {
    icon: ClipboardList,
    title: 'Procurement Strategy',
    desc: 'Structured plans built for scale.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Verification',
    desc: 'Inspections that protect your brand.',
  },
  {
    icon: Truck,
    title: 'Logistics Coordination',
    desc: 'Movement managed end to end.',
  },
]

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            What We Do
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            From Product Discovery to Reliable Supply.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            FIXIO helps businesses uncover new product opportunities, evaluate
            suppliers, negotiate efficiently and build dependable sourcing
            strategies without unnecessary complexity.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-white/15 hover:bg-[#171423]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-accent transition-colors group-hover:bg-primary/20">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
