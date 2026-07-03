'use client'

import { Reveal } from './reveal'

const steps = [
  {
    n: '01',
    title: 'Opportunity Analysis',
    desc: 'Understand your product goals.',
  },
  {
    n: '02',
    title: 'Supplier Identification',
    desc: 'Locate qualified manufacturers and distributors.',
  },
  {
    n: '03',
    title: 'Evaluation',
    desc: 'Compare pricing, capabilities and production quality.',
  },
  {
    n: '04',
    title: 'Coordination',
    desc: 'Manage sourcing and production efficiently.',
  },
  {
    n: '05',
    title: 'Delivery',
    desc: 'Reliable supply with complete visibility.',
  },
]

export function Process() {
  return (
    <section id="process" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            A Better Way to Source Globally.
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-1/2"
          />

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={0.05 * i}>
                <div
                  className={`relative flex items-start gap-6 sm:w-1/2 ${
                    i % 2 === 1
                      ? 'sm:ml-auto sm:flex-row sm:pl-12'
                      : 'sm:flex-row-reverse sm:pr-12 sm:text-right'
                  }`}
                >
                  {/* node */}
                  <div className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-2xl border border-border bg-card text-sm font-bold text-accent shadow-[0_0_30px_-10px_rgba(142,77,255,0.6)]">
                    {step.n}
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
