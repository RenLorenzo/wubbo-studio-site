import { Block, SimplePage } from "@/components/site/simple-page"
import { site } from "@/config/site"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Refund policy · ${site.brand}`,
  description: `When you can get your money back for the ${site.brand} pipeline.`,
}

export default function RefundPage() {
  return (
    <SimplePage title="Refund policy" sub="Updated 29 November 2026.">
      <p>
        The {site.brand} pipeline is a digital download, sold for {site.price} as a one-time payment through Whop. Because it is a download, it can&apos;t be returned once
        you have the files. But if it doesn&apos;t work for you, you get your money back.
      </p>

      <Block title="You get a full refund when">
        <ul>
          <li>
            The pipeline doesn&apos;t run on a PC that meets the <Link href="/#needs">listed requirements</Link>, and we can&apos;t get it working together.
          </li>
          <li>You were charged twice for the same purchase.</li>
        </ul>
      </Block>

      <Block title="How to ask">
        <p>
          Within <strong>14 days</strong> of buying, open a request in Whop&apos;s Resolution Center, or message us through <strong>Support</strong> in the {site.brand} Whop.
          Include the email you bought with and what went wrong (the error message or a screenshot helps).
        </p>
        <p>We&apos;ll reply and try to fix it with you first. If it still won&apos;t run, we refund the full {site.price}.</p>
      </Block>

      <Block title="Not covered">
        <ul>
          <li>Changing your mind after downloading the files.</li>
          <li>A PC that doesn&apos;t meet the requirements: Windows 10 or 11, about 16 GB memory and about 50 GB free disk. Mac and Linux aren&apos;t supported for making videos.</li>
          <li>Claude, ElevenLabs or other subscriptions. You pay those providers directly.</li>
          <li>Views, followers or earnings from the videos you make. Those are never guaranteed.</li>
        </ul>
      </Block>

      <Block title="How refunds are paid">
        <p>Whop processes the payment as merchant of record, so refunds go back through Whop to the payment method you used.</p>
      </Block>
    </SimplePage>
  )
}
