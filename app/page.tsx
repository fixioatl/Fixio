import { CursorGlow } from '@/components/cursor-glow'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { WhatWeDo } from '@/components/what-we-do'
import { Capabilities } from '@/components/capabilities'
import { Process } from '@/components/process'
import { WhyFixio } from '@/components/why-fixio'
import { Statement } from '@/components/statement'
import { Industries } from '@/components/industries'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <Capabilities />
        <Process />
        <WhyFixio />
        <Statement />
        <Industries />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
