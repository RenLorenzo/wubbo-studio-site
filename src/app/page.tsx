import { BuyBar } from "@/components/site/buy-bar"
import { FinalCta, Footer, Results } from "@/components/site/closing"
import { Crew } from "@/components/site/crew"
import { Examples } from "@/components/site/examples"
import { Faq } from "@/components/site/faq"
import { Hero } from "@/components/site/hero"
import { How } from "@/components/site/how"
import { Included } from "@/components/site/included"
import { Nav } from "@/components/site/nav"
import { Pipeline } from "@/components/site/pipeline"
import { Pricing } from "@/components/site/pricing"
import { Studio } from "@/components/site/studio"

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Results />
        <Examples />
        <How />
        <Studio />
        <Pipeline />
        <Crew />
        <Included />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <BuyBar />
    </>
  )
}
