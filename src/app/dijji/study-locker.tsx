"use client"

import { useState, type FormEvent } from "react"
import { BookOpen, Download, Eye, EyeOff, FolderLock, LockKeyhole, LockKeyholeOpen, MoveUpRight } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const units = [
    {
      title: "Vector spaces and linear transformations",
      pages: 48,
      topics: [["Linear combinations", 2], ["Spans and bases", 5], ["Linear maps", 17], ["Rotations", 22], ["Rank and nullity", 29], ["Change of basis", 44]],
      sources: "Question bank, printed pages 5–9. Class notes: maths unit 1_, pages 1–49.",
    },
    {
      title: "Dimensionality reduction techniques",
      pages: 71,
      topics: [["Subspaces", 2], ["Projections", 5], ["Gram–Schmidt", 12], ["QR", 23], ["Least squares", 28], ["Eigenvectors", 36], ["Diagonalization", 44], ["SVD", 61], ["PCA", 69]],
      sources: "Question bank, printed pages 10–15. For subspaces, see maths unit 1_, pages 50–53. For projections, see orthogonal stuff jp. For QR and least squares, see maths u2 partial chevuri. For diagonalization, SVD and PCA, see maths remaining topics.",
    },
  ] as const

const errors = [
  "Nice try. The lock has seen your working and disagrees.",
  "Still locked. Check those capital letters, professor.",
  "At this rate, the lock is getting more revision than you.",
]

// A playful prompt only. The PDF links intentionally work without it.
const answer = "IaMaGaYLiLFaG"

function Padlock({ peeking, wrong }: { peeking: boolean; wrong: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 220 144" className="mx-auto w-52">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="110" cy="133" rx="48" ry="5" fill="#000" opacity=".35" />
        <g stroke="#89849c" strokeWidth="2.5">
          <path d="m23 64 10-10m-10 0 10 10m9 32h11m-5-6v12M174 44h15m-7-7v14m-16 47 9-9m-9 0 9 9" />
          <path stroke="#f8c978" d="m58 31 5 7m-16 4 8 3m99-25-4 9m13 1-7 5"/>
        </g>
        <g transform="rotate(-6 110 82)" stroke="#09090c" strokeWidth="4">
          <path d="M85 68V46a25 25 0 0 1 50 0v22" strokeWidth="22" />
          <path d="M85 68V46a25 25 0 0 1 50 0v22" stroke="#a79edb" strokeWidth="14" />
          <path d="M81 49v-4q2-24 27-27" stroke="#e5e0ff" strokeWidth="4" />
          <rect x="64" y="57" width="94" height="70" rx="17" fill="#d09843"/>
          <rect x="62" y="53" width="94" height="68" rx="16" fill="#ffd37d"/>
          <path d="M70 73q-1-13 13-13h22" stroke="#fff0c0" />
          {peeking ? <path d="m84 88 12-3-12-4m48 7-12-3 12-4" /> :
            <g fill="#171318" stroke="none"><ellipse cx="90" cy="86" rx="4" ry="7"/><ellipse cx="126" cy="86" rx="4" ry="7"/></g>}
          <path d={wrong ? "m83 72 13 5m24 0 13-5M101 105q6-8 14 0" : "m83 75 12-3m26-2 12 4M101 100q7 6 15-2"} strokeWidth="3.5"/>
          <path d="M78 96h8m44 0h8" stroke="#ed9961" strokeWidth="5"/>
        </g>
      </g>
    </svg>
  )
}

function Gate({ onOpen }: { onOpen: () => void }) {
  const [shown, setShown] = useState(false)
  const [tries, setTries] = useState(0)
  const [error, setError] = useState("")
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = event.currentTarget.querySelector("input")!
    if (input.value === answer) {
      onOpen()
      return
    }
    setError(errors[tries % errors.length])
    setTries(tries + 1)
    input.select()
  }
  return (
    <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center pb-12">
      <Padlock peeking={shown} wrong={!!error} />
      <h1 className="mt-6 text-center text-[clamp(28px,7vw,36px)] leading-tight font-bold tracking-[-.045em]">Prove you’re Fargun.</h1>
      <p className="mt-2 text-center text-[15px] text-zinc-400">Relax. It’s the only proof in here.</p>
      <div className="mt-7 rounded-xl border border-dashed border-violet-300/25 bg-violet-300/5 px-3 py-3 text-center select-none [-webkit-touch-callout:none]"
        onCopy={event => event.preventDefault()} onContextMenu={event => event.preventDefault()} onDragStart={event => event.preventDefault()}>
        <p className="text-sm text-zinc-400">Your password</p>
        <code className="mt-1 block font-mono text-[22px] font-medium tracking-widest text-violet-200">{answer}</code>
      </div>
      <form onSubmit={submit} className="mt-5">
        <label htmlFor="password" className="text-sm font-medium">Type it here, capitals and all</label>
        <div className="relative mt-2">
          <input id="password" type={shown ? "text" : "password"} autoComplete="off" required spellCheck={false} autoCapitalize="none"
            onPaste={event => {event.preventDefault(); setError("Nice try, Fargun. Type it like you mean it.")}}
            onDrop={event => {event.preventDefault(); setError("Dragging it counts as cheating too.")}}
            onChange={() => setError("")} aria-invalid={!!error} aria-describedby="feedback" placeholder="Enter the password"
            className="h-12 w-full rounded-xl border border-white/15 bg-[#1b1b21] pr-12 pl-4 text-base shadow-sm outline-none placeholder:text-zinc-500 focus:border-violet-300 focus:ring-3 focus:ring-violet-300/15 aria-invalid:border-rose-400" />
          <Button variant="ghost" size="icon" type="button" aria-label={shown ? "Hide password" : "Show password"}
            onClick={() => setShown(!shown)} className="absolute top-1 right-1 size-10 text-zinc-400 hover:text-white">
            {shown ? <EyeOff /> : <Eye />}
          </Button>
        </div>
        <Button type="submit" className="mt-3 h-12 w-full rounded-xl bg-[#d1c5ff] text-[15px] font-semibold text-[#1a1330] hover:bg-[#dfd6ff]"><LockKeyholeOpen />Unlock maths</Button>
        <p id="feedback" role="status" className={"mt-4 min-h-10 text-center text-sm " + (error ? "text-rose-300" : "text-zinc-400")}>
          {error || "Open-book exam. No copy-pasting."}
        </p>
      </form>
    </div>
  )
}

function Library() {
  return (
    <div className="my-auto py-10 sm:py-16">
      <h1 tabIndex={-1} ref={node => { node?.focus({ preventScroll: true }) }} className="text-4xl font-bold tracking-[-.045em] outline-none sm:text-5xl">You’re in, Fargun.</h1>
      <p className="mt-3 text-zinc-400">119 pages of maths. Somehow the password was the hard part.</p>
      <div className="mt-8 space-y-4">
        {units.map(({ title, pages, topics }, i) => {
          const url = "/dijji-files/Unit-" + (i + 1) + "-Solutions.pdf"
          return (
            <Card key={title} className="gap-0 rounded-2xl bg-[#19191f] px-5 py-5 text-zinc-100 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="min-w-0 flex-1 basis-64">
                  <p className="mb-1.5 flex items-center gap-2 text-[13px] font-medium text-zinc-400">
                    <span className={i ? "text-amber-200" : "text-violet-300"}>Unit {i + 1}</span> · {pages} pages · PDF
                  </p>
                  <h2 className="max-w-[350px] text-xl leading-[1.18] font-semibold tracking-tight">{title}</h2>
                </div>
                <div className="flex gap-2 max-sm:w-full">
                  <a href={url} target="_blank" rel="noopener" aria-label={"View Unit " + (i + 1) + " PDF in a new tab"}
                    className={buttonVariants({ variant: "outline", className: "h-10 flex-1 px-3.5" })}><BookOpen />View PDF</a>
                  <a href={url} download aria-label={"Download Unit " + (i + 1) + " PDF"}
                    className={buttonVariants({ className: "h-10 flex-1 bg-zinc-100 px-3.5 text-zinc-950 hover:bg-white" })}><Download />Download</a>
                </div>
              </div>
              <Accordion className="mt-5 border-t border-white/10">
                <AccordionItem value="topics">
                  <AccordionTrigger className="pt-4 pb-0 text-zinc-300">Jump to a topic</AccordionTrigger>
                  <AccordionContent>
                    <div className="mt-3 grid gap-x-5 sm:grid-cols-2">
                      {topics.map(([label, page]) => (
                        <a key={label} href={url + "#page=" + page} target="_blank" rel="noopener"
                          className="flex items-center justify-between gap-2 rounded-lg px-2 py-2.5 text-zinc-300 no-underline! hover:bg-white/5 hover:text-white">
                          {label}<span className="flex items-center gap-1 text-xs whitespace-nowrap text-zinc-400">p. {page}<MoveUpRight size={13}/></span>
                        </a>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Card>
          )
        })}
      </div>
      <Accordion className="mt-7 text-zinc-300">
        {[
          ["How to use the solutions", "Match the question number to the bank. Start with the blue formula box, try the first step on paper, then check your work against the green result. Page 1 of each PDF has a clickable guide. Definitions, proofs and derivations are left out."],
          ["Question bank corrections", "Unit 1, Q7 has no solution as printed. Q40(ii), Q49 and Q50 have output-space mismatches. In Unit 2, Q9(ii) uses −21 as printed and also covers −2. The two Q20(iii) problems are labelled (iii-a) and (iii-b)."],
          ["References and class notes", ...units.map((unit, i) => "Unit " + (i + 1) + " · " + unit.sources)],
        ].map(([label, ...paragraphs]) => (
          <AccordionItem key={label} value={label}>
            <AccordionTrigger className="py-4">{label}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-zinc-400">
              {paragraphs.map(text => <p key={text}>{text}</p>)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

export default function StudyLocker() {
  const [open, setOpen] = useState(false)
  return (
    <main className="min-h-dvh bg-[#101014] text-zinc-100 [--ring:#c4b5fd] selection:bg-violet-500">
      <div className="mx-auto flex min-h-dvh w-full max-w-[820px] flex-col px-5 sm:px-9">
        <header className="flex h-20 shrink-0 items-center gap-2.5">
          <FolderLock className="size-5 text-violet-300" />
          <span className="font-semibold tracking-tight">Dijji</span>
          <span className="text-zinc-600">/</span>
          <span className="text-sm text-zinc-400">Semester 3 Maths</span>
          {open && <Button variant="ghost" onClick={() => {setOpen(false); window.scrollTo(0, 0)}} className="ml-auto text-zinc-300"><LockKeyhole />Lock</Button>}
        </header>
        {open ? <Library /> : <Gate onOpen={() => setOpen(true)} />}
      </div>
    </main>
  )
}
