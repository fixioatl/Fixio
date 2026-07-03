'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { Reveal } from './reveal'

const faqs = [
  {
    q: 'How do you identify suppliers?',
    a: 'We combine market data, direct outreach and our evaluated partner base to shortlist manufacturers and distributors that match your product goals, capacity needs and quality standards.',
  },
  {
    q: 'Can you source internationally?',
    a: 'Yes. FIXIO coordinates sourcing across global markets, connecting you with qualified partners wherever the best opportunity and value exist.',
  },
  {
    q: 'Do you perform supplier verification?',
    a: 'We verify supplier credentials, assess production capabilities and arrange product inspections and verification before shipment to protect your brand.',
  },
  {
    q: 'Can you coordinate logistics?',
    a: 'We manage supplier communication, production updates and movement end to end, giving you complete visibility from order to delivery.',
  },
  {
    q: 'Can FIXIO support ongoing sourcing?',
    a: 'Absolutely. We build long-term sourcing systems and partnerships designed to expand your capabilities as your business grows.',
  },
]

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal delay={0.04 * index}>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
          aria-expanded={open}
        >
          <span className="text-base font-semibold text-foreground sm:text-lg">
            {q}
          </span>
          <span
            className={`flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary/12 text-accent transition-transform duration-300 ${
              open ? 'rotate-45' : ''
            }`}
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="text-center text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Frequently asked questions.
          </h2>
        </Reveal>
        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
