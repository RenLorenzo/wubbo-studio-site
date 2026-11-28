"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { site } from "@/config/site"
import { Section, SectionHeading } from "./section"

const faqs: [string, React.ReactNode][] = [
  [
    "Do I need to know Blender or animation?",
    "No. The agents drive Blender for you. You look at stills and previews and say what to change in plain words, like \"the camera is too close\" or \"make him jump higher\". Blender knowledge helps for tiny tweaks but isn't needed.",
  ],
  ["What exactly do I get after paying?", "Access to the complete pipeline project, the asset library and the setup guide through Whop. Log in at whop.com with the email you bought with to find it."],
  ["Which AI tools do I need?", "Claude Code (Claude Pro or Max plan) runs the agents, and ElevenLabs makes the voice. Blender, Python and ffmpeg are free."],
  [
    "Will it work on my computer?",
    "It's built and used on Windows. Our own shorts are made on a PC with 16 GB of memory and built-in AMD graphics. Mac and Linux aren't supported for making videos, though the cloud render kit runs on a Linux GPU server.",
  ],
  ["How long does one short take?", "Picking the idea and approving the voice takes minutes. The agents build the shots over several hours while you do other things, and the full-resolution render runs overnight."],
  ["Can I make my own characters and channel style?", "Yes. There's a guide for new characters, and the agents build new props and sets when a story needs them. Everything new is saved to your library for the next short."],
  ["Can I post the videos on TikTok, YouTube and Instagram?", "Yes, the videos you make are yours to post. Each platform has its own rules for content and monetization. Views and earnings are never guaranteed."],
  ["Is this an official Roblox, Anthropic or Blender product?", "No. This is an independent product that uses those tools. It's not affiliated with or endorsed by Roblox Corporation, Anthropic, the Blender Foundation or ElevenLabs."],
]

export function Faq() {
  const items = site.refundUrl
    ? [
        ...faqs,
        [
          "What's the refund policy?",
          <>
            See our{" "}
            <a href={site.refundUrl} target="_blank" rel="noopener">
              refund policy
            </a>
            .
          </>,
        ] as [string, React.ReactNode],
      ]
    : faqs
  return (
    <Section id="faq">
      <SectionHeading pill="FAQ" title="Questions?" sub="Answers." />
      <div className="mx-auto mt-14 max-w-3xl">
        <Accordion className="gap-2.5">
          {items.map(([q, a], i) => (
            <AccordionItem key={i} value={String(i)} className="rounded-2xl border border-white/8 bg-panel px-5 not-last:border-b">
              <AccordionTrigger className="py-5 text-base font-medium hover:no-underline sm:text-[17px]">{q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
