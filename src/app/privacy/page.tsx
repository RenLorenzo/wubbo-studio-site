import { Block, SimplePage } from "@/components/site/simple-page"
import { site } from "@/config/site"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: `Privacy · ${site.brand}`,
  description: `What ${site.url.replace("https://", "")} collects and who handles your payment.`,
}

export default function PrivacyPage() {
  return (
    <SimplePage title="Privacy" sub="Updated 29 November 2026.">
      <Block title="Visits to this site">
        <p>
          This site uses the <strong>Whop pixel</strong>. It sends Whop the pages you view so we can see how many people visit and which visits lead to a purchase. We don&apos;t
          run any other analytics or ad trackers here.
        </p>
      </Block>

      <Block title="Checkout and payment">
        <p>
          Checkout is handled by Whop as merchant of record, whether it opens on this site or on whop.com. What you enter at checkout (email, payment details, billing address)
          goes to Whop, not to us, and Whop&apos;s <a href="https://whop.com/privacy">privacy policy</a> applies to it. Card statements read WHOP*WUBBOSTUDIO.
        </p>
        <p>As the seller, we see your order in our Whop dashboard: the email you bought with and what you bought.</p>
      </Block>

      <Block title="Questions">
        <p>
          Message us through <strong>Support</strong> in the {site.brand} Whop at <a href={site.whopStoreUrl}>{site.whopStoreUrl.replace("https://", "")}</a>.
        </p>
      </Block>
    </SimplePage>
  )
}
