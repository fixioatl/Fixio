'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, Boxes, ShieldCheck, TrendingUp } from 'lucide-react'

const floatingCards = [
  {
    icon: TrendingUp,
    title: 'Product Intelligence',
    subtitle: 'High-potential signals',
    className: 'left-0 top-10',
    delay: 0.2,
  },
  {
    icon: Boxes,
    title: 'Supplier Network',
    subtitle: 'Verified partners',
    className: 'right-0 top-1/3',
    delay: 0.4,
  },
  {
    icon: ShieldCheck,
    title: 'Quality Verified',
    subtitle: 'Inspected before ship',
    className: 'bottom-8 left-6',
    delay: 0.6,
  },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 lg:pb-32 lg:pt-44"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(142,77,255,0.35) 0%, rgba(9,5,18,0) 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Sourcing &amp; Procurement Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">Finding Better Products.</span>
            <br />
            <span className="text-gradient-purple">Building Better Business.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            We help businesses identify high-potential products, connect with
            trusted suppliers and simplify sourcing from discovery to delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:shadow-[0_0_40px_-8px_rgba(142,77,255,0.8)]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#process"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-white/20 hover:bg-card"
            >
              How We Work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6"
          >
            {[
              { value: '40+', label: 'Countries sourced' },
              { value: '99%', label: 'Quality pass rate' },
              { value: '24/7', label: 'Supply visibility' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — animated visual */}
        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative h-full w-full"
          >
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative h-full w-full"
            >
              <Image
                src="/hero-orb.png"
                alt="Abstract sphere of interconnected glowing nodes representing FIXIO's global supply network"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-contain"
              />
            </motion.div>

            {/* Floating product cards */}
            {floatingCards.map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: card.delay }}
                className={`absolute ${card.className}`}
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 5 + card.delay * 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: card.delay,
                  }}
                  className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-accent">
                    <card.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-foreground">
                      {card.title}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {card.subtitle}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
