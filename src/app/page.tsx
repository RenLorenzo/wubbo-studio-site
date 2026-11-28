import { InlineCta } from "@/components/site/buy"
import { BuyBar } from "@/components/site/buy-bar"
import { CheckoutModal } from "@/components/site/checkout-modal"
import { FilmTicker } from "@/components/site/cinema"
import { FinalCta, Footer, Results } from "@/components/site/closing"
import { Compare } from "@/components/site/compare"
import { Crew } from "@/components/site/crew"
import { Examples } from "@/components/site/examples"
import { Faq } from "@/components/site/faq"
import { FullShort } from "@/components/site/full-short"
import { Hero, HeroStats } from "@/components/site/hero"
import { PromoFilm } from "@/components/site/promo-film"
import { Included } from "@/components/site/included"
import { Journey } from "@/components/site/journey"
import { ScrollProgress, Spotlight } from "@/components/site/motion-bits"
import { Nav } from "@/components/site/nav"
import { Pipeline } from "@/components/site/pipeline"
import { Pricing } from "@/components/site/pricing"
import { Studio } from "@/components/site/studio"
import { VideoWall } from "@/components/site/video-wall"

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <ScrollProgress />
      <Spotlight />
      <Nav />
      <main id="main">
        <Hero />
        <PromoFilm />
        <HeroStats />
        <VideoWall />
        <Results />
        <Examples />
        <Journey />
        <InlineCta title="Want this crew making your shorts?" sub="Get the same pipeline that made every clip on this page." />
        <FullShort />
        <Studio />
        <FilmTicker words={["Pitch", "Write", "Voice", "Build", "Animate", "Light", "Caption", "Render"]} />
        <Pipeline />
        <InlineCta title="The whole pipeline, ready to run." sub="Agents, Blender tools and the asset library in one package." />
        <Compare />
        <Crew />
        <InlineCta title="Hire the whole crew for one price." sub="No monthly fee for the pipeline. Pay once, keep it." cta="Hire the crew" />
        <Included />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <BuyBar />
      <CheckoutModal />
    </>
  )
}
