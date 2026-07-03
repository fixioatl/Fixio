'use client'

import {
  ShoppingBag,
  Home,
  Sparkles,
  HeartPulse,
  Cpu,
  Mountain,
  Shirt,
  Briefcase,
  PawPrint,
  Factory,
} from 'lucide-react'
import { Reveal } from './reveal'

const industries = [
  { icon: ShoppingBag, label: 'Consumer Goods' },
  { icon: Home, label: 'Home' },
  { icon: Sparkles, label: 'Beauty' },
  { icon: HeartPulse, label: 'Health' },
  { icon: Cpu, label: 'Electronics' },
  { icon: Mountain, label: 'Outdoor' },
  { icon: Shirt, label: 'Lifestyle' },
  { icon: Briefcase, label: 'Office' },
  { icon: PawPrint, label: 'Pet' },
  { icon: Factory, label: 'Industrial Products' },
]

export function Industries() {
  return (
    <section id="industries" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Industries
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Sourcing across every category.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind, i) => (
            <Reveal key={ind.label} delay={0.03 * i} className="h-full">
              <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-white/15 hover:bg-[#171423]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-accent transition-transform duration-300 group-hover:scale-110">
                  <ind.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {ind.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
