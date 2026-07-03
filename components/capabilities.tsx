'use client'

import {
  BarChart3,
  Network,
  PiggyBank,
  ShieldCheck,
  Radio,
  Sprout,
} from 'lucide-react'
import { Reveal } from './reveal'

const capabilities = [
  {
    icon: BarChart3,
    title: 'Market Analysis',
    desc: 'We analyze demand, competition and product potential before sourcing begins.',
  },
  {
    icon: Network,
    title: 'Supplier Network',
    desc: 'Access to carefully evaluated manufacturing partners.',
  },
  {
    icon: PiggyBank,
    title: 'Cost Optimization',
    desc: 'Helping reduce purchasing costs without sacrificing quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    desc: 'Product inspections and verification before shipment.',
  },
  {
    icon: Radio,
    title: 'Supply Coordination',
    desc: 'Managing supplier communication and production updates.',
  },
  {
    icon: Sprout,
    title: 'Growth Support',
    desc: 'Helping businesses expand sourcing capabilities over time.',
  },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(176,123,255,0.25) 0%, rgba(9,5,18,0) 70%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Everything Needed to Source with Confidence.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={0.04 * i} className="h-full">
              <div className="group relative h-full bg-card p-8 transition-colors duration-300 hover:bg-[#171423]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                  <cap.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {cap.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
