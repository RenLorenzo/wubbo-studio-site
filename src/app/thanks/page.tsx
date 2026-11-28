import { CheckoutModal } from "@/components/site/checkout-modal"
import { Footer } from "@/components/site/closing"
import { SimpleHeader } from "@/components/site/simple-page"
import { site } from "@/config/site"
import type { Metadata } from "next"
import { ThanksBody } from "./thanks-body"

export const metadata: Metadata = {
  title: `Thanks · ${site.brand}`,
  description: "How to get your files after buying.",
  robots: { index: false, follow: false },
}

export default function ThanksPage() {
  return (
    <>
      <SimpleHeader />
      <main id="main" className="mx-auto max-w-[760px] px-4 pt-14 pb-20 sm:px-6">
        <ThanksBody />
      </main>
      <Footer />
      {/* the "Try again" button on a failed payment reopens the embedded checkout */}
      <CheckoutModal />
    </>
  )
}
