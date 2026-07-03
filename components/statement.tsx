'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

export function Statement() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:py-36">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border">
        <Image
          src="/statement-bg.png"
          alt=""
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

        {/* animated glow */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
          style={{
            background:
              'radial-gradient(circle, rgba(142,77,255,0.4) 0%, rgba(9,5,18,0) 70%)',
          }}
        />

        <div className="relative px-6 py-24 text-center sm:px-12 lg:py-32">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-3xl text-balance text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
          >
            We don&apos;t simply locate products. We build{' '}
            <span className="text-gradient-purple">sourcing systems</span> that
            create long-term business opportunities.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
