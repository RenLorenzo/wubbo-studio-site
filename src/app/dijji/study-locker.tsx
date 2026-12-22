"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import Image from "next/image"
import { ArrowUpRight, BookOpen, Bookmark, Check, Download, Eye, EyeOff, FileText, Grid2X2, Library, List, LockKeyhole, Search, Share2, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import "./dijji.css"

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


const answer = "IaMaGaYLiLFaG"
const tabs = ["Solutions", "Topics", "References"] as const
type Tab = typeof tabs[number]
const pdf = (unit: number) => "/dijji-files/Unit-" + unit + "-Solutions.pdf"
const action = "h-9 rounded-[5px] font-medium px-3 text-[13px]"

// An ordered dot pattern with two crossing curves, drawn once per viewport size.
function Wave() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext("2d")!
    function draw() {
      const w = el.clientWidth, h = el.clientHeight
      const dpi = Math.min(window.devicePixelRatio, 2)
      el.width = w * dpi
      el.height = h * dpi
      ctx.scale(dpi, dpi)
      const density = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
      for (let x = 0; x < w; x += 4) {
        const u = x / w
        const edge = Math.pow(Math.abs(2 * u - 1), 1.4)
        const a = 0.58 + 0.16 * Math.sin(u * 8.6 + 0.6)
        const b = 0.66 + 0.15 * Math.cos(u * 12 - 1.9)
        for (let y = 0; y < h; y += 4) {
          const v = y / h
          const intensity = (center: number, spread: number) => Math.exp(-(((v - center) / spread) ** 2))
          const strength = (0.09 + 0.9 * edge) * (intensity(a, .07) + .75 * intensity(b, .045) + .45 * intensity(.52,.33))
          const d = density[(x / 4 % 4) + 4 * (y / 4 % 4)] / 16
          if (strength < d * .85) continue
          ctx.fillStyle = "rgba(0,93,255," + Math.min(1, .12 + strength * .65) + ")"
          const size = strength > .78 + d * .54 ? 4 : 2
          ctx.fillRect(x,y,size,size)
        }
      }
    }
    const observer = new ResizeObserver(draw)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}

function Password({ unlock }: { unlock: () => void }) {
  const [shown, setShown] = useState(false)
  const [error, setError] = useState("")
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = event.currentTarget.querySelector("input")!
    if (input.value === answer) return unlock()
    setError("The password doesn’t match. Check the capital letters.")
    input.select()
  }
  return (
    <form onSubmit={submit} className="relative mx-auto w-full max-w-[412px]">
      <div className="mt-4 mb-5 flex items-center justify-center gap-3 text-sm text-neutral-300 select-none [-webkit-touch-callout:none]"
        onCopy={e => e.preventDefault()} onContextMenu={e => e.preventDefault()} onDragStart={e => e.preventDefault()}>
        <label htmlFor="password">Password</label>
        <code className="font-mono text-[17px] font-medium tracking-wider text-white">{answer}</code>
      </div>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <LockKeyhole className="absolute top-3.5 left-3.5 size-4 text-neutral-400"/>
          <input id="password" type={shown ? "text" : "password"} autoComplete="off" required spellCheck={false} autoCapitalize="none"
            onPaste={e => {e.preventDefault(); setError("Type it by hand. No pasting.")}}
            onDrop={e => {e.preventDefault(); setError("Type the password shown above.")}}
            onChange={() => setError("")} aria-invalid={!!error} aria-describedby="feedback" placeholder="Type the password"
            className="h-11 w-full rounded-md border border-white/15 bg-[#202126] px-10 text-base text-white outline-none placeholder:text-neutral-400 focus:border-blue-400 aria-invalid:border-red-400 sm:text-sm" />
          <Button variant="ghost" size="icon" type="button" aria-label={shown ? "Hide password" : "Show password"}
            onClick={() => setShown(!shown)} className="absolute top-1 right-1 size-9 text-neutral-400 hover:text-white">
            {shown ? <EyeOff /> : <Eye />}
          </Button>
        </div>
        <Button type="submit" className="h-11 rounded-md bg-white px-5 text-black hover:bg-neutral-200">Unlock</Button>
      </div>
      <p id="feedback" role="status" className="absolute top-full mt-2 w-full text-[13px] text-rose-200">{error}</p>
    </form>
  )
}

function Cover({ index }: { index: number }) {
  return (
    <div aria-hidden className="dijji-cover">
      <div className="relative z-10">
        <div className="text-[clamp(29px,3.2vw,48px)] leading-none font-semibold tracking-[-.055em]">Unit {index + 1}</div>
        <div className="mt-2 text-xs font-medium text-white/80 sm:text-sm">{units[index].pages} pages · PDF</div>
      </div>
      {[1,0].map(n => <Image key={n} alt="" width={697} height={990} src={"/dijji-files/" + (index + 1) + "-" + n + ".jpg"} />)}
    </div>
  )
}

export default function StudyLocker() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<Tab>("Solutions")
  const [query, setQuery] = useState("")
  const [saved, setSaved] = useState<number[]>([])
  const [onlySaved, setOnlySaved] = useState(false)
  const [list, setList] = useState(false)
  const [shared, setShared] = useState(false)
  const [shareFallback, setShareFallback] = useState(false)
  const search = useRef<HTMLInputElement>(null)
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("dijji-units") || "[]")
      if (Array.isArray(ids)) queueMicrotask(() => setSaved(ids))
    } catch { /* Storage is optional. */ }
  }, [])
  function bookmark(i: number) {
    const next = saved.includes(i) ? saved.filter(x => x !== i) : [...saved, i]
    setSaved(next)
    try { localStorage.setItem("dijji-units", JSON.stringify(next)) } catch { /* Session only. */ }
  }
  function select(t: Tab) {
    setOnlySaved(false)
    setTab(t)
    setQuery("")
    window.scrollTo(0, 0)
  }
  function prompt() {
    document.getElementById("password")?.focus()
    window.scrollTo(0, 0)
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(location.origin + "/dijji")
      setShared(true)
      setTimeout(() => setShared(false), 1800)
    } catch { setShareFallback(true) }
  }
  const filter = query.trim().toLowerCase()
  const matches = units.map((unit,i) => {
    const full = ("unit " + (i + 1) + " " + unit.title).toLowerCase().includes(filter)
    const topics = unit.topics.filter(([name]) => full || name.toLowerCase().includes(filter))
    return { ...unit, i, topics }
  }).filter(u => (!onlySaved || saved.includes(u.i)) && u.topics.length)
  return (
    <main className="dijji-root">
      <aside className="dijji-rail" aria-label="Quick links">
        <button aria-label="All solutions" title="All solutions" onClick={() => select("Solutions")} className="dijji-logo">∑</button>
        <button title="Search topics" aria-label="Search topics" onClick={() => { select("Topics"); requestAnimationFrame(() => search.current?.focus()) }}><Search/></button>
        <button title="Solutions" aria-label="Solution library" aria-pressed={tab==="Solutions" && !onlySaved} onClick={() => select("Solutions")}><Library/></button>
        <button title="Saved units" aria-label="Saved units" aria-pressed={onlySaved} onClick={() => {select("Solutions");setOnlySaved(!onlySaved)}}><Bookmark/></button>
        <button title="References" aria-label="Study references" aria-pressed={tab==="References"} onClick={() => select("References")}><BookOpen/></button>
      </aside>
      <header className="dijji-header">
        <nav aria-label="Maths library">{tabs.map(t => <button key={t} aria-pressed={tab===t} onClick={() => select(t)}>{t}</button>)}</nav>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Copy page link" title="Copy page link" onClick={share} className="rounded-[4px]">{shared ? <Check/> : <Share2/>}</Button>
          <Button className="hidden rounded-[4px] bg-white text-black hover:bg-neutral-200 sm:inline-flex" onClick={() => open ? setOpen(false) : prompt()}><LockKeyhole/>{open ? "Lock" : "Unlock PDFs"}</Button>
        </div>
      </header>
      {shareFallback && <div className="flex items-center justify-center gap-3 py-2 text-sm">ecimortos.dev/dijji<button aria-label="Dismiss link" onClick={() => setShareFallback(false)}><X size={16}/></button></div>}
      <section className="dijji-hero">
        <Wave/>
        <div className="relative w-full">
          <p className="mb-3 text-[13px] font-medium text-neutral-300">Semester 3</p>
          <h1>Maths question bank</h1>
          {!open ? <Password unlock={() => setOpen(true)}/> : <>
            <p className="mt-3 text-sm text-neutral-300">2 units · 119 pages of worked solutions</p>
            <button onClick={() => setOpen(false)} className="mt-4 inline-flex items-center gap-2 rounded-md border border-white/20 bg-black/50 px-3 py-2 text-sm sm:hidden"><LockKeyhole size={14}/>Lock</button>
          </>}
        </div>
      </section>
      <section className="mx-auto max-w-[1180px] px-4 pt-7 pb-16 sm:px-8 sm:pt-9">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"><span className="text-xl text-[#6996ff]" aria-hidden>✦</span>{onlySaved ? "Saved units" : tab==="Solutions" ? "Unit solutions" : tab}</h2>
          {tab==="Solutions" && <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Saved only" aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}><Bookmark fill={onlySaved ? "currentColor" : "none"}/></Button>
            <Button variant="ghost" size="icon" aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><Grid2X2/></Button>
            <Button variant="ghost" size="icon" aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List/></Button>
          </div>}
        </div>
        {tab==="Solutions" && <div className={list ? "divide-y divide-white/10" : "grid gap-x-5 gap-y-8 md:grid-cols-2"}>
          {matches.map(({title, pages, i}) => (
            <article key={title} className={list ? "flex flex-wrap items-center justify-between gap-4 py-5" : ""}>
              {!list && (open ? <a className="block" href={pdf(i+1)} target="_blank" rel="noopener" aria-label={"Preview unit " + (i + 1)}><Cover index={i}/></a> : <button className="block w-full text-left" onClick={prompt} aria-label={"Unlock unit " + (i + 1)}><Cover index={i}/></button>)}
              <div className={"flex items-center gap-3 " + (list ? "min-w-0 flex-1 basis-64" : "mt-3")}>
                <div className="flex-1">
                  {list && <p className="mb-1 text-xs text-neutral-400">Unit {i+1} · {pages} pages</p>}
                  <h3 className="text-[15px] leading-snug font-medium">{title}</h3>
                </div>
                <Button title="Save unit" aria-label={"Save unit " + (i+1)} aria-pressed={saved.includes(i)} variant="ghost" size="icon" onClick={() => bookmark(i)}><Bookmark fill={saved.includes(i) ? "currentColor" : "none"}/></Button>
              </div>
              <div className={"flex items-center gap-2 " + (list ? "" : "mt-2")}>
                {open ? <>
                  <a className={buttonVariants({className: action+" bg-white text-black! hover:bg-neutral-200"})} href={pdf(i+1)} target="_blank" rel="noopener"><BookOpen/>View PDF</a>
                  <a className={buttonVariants({variant:"outline",className:action})} href={pdf(i+1)} download><Download/>Download</a>
                </> : <button onClick={prompt} className="inline-flex items-center gap-2 py-1 text-[13px] text-neutral-400 hover:text-white"><LockKeyhole size={13}/>Unlock to view and download</button>}
              </div>
            </article>
          ))}
          {!matches.length && <p className="text-sm text-neutral-400">No saved units yet. Use the bookmark beside a title to save it here.</p>}
        </div>}
        {tab==="Topics" && <>
          <div className="mb-5 flex max-w-md items-center gap-2 rounded-md border border-white/15 bg-neutral-900 px-3"><Search size={16}/><input ref={search} aria-label="Search topics" type="search" className="h-10 w-full outline-none" placeholder="Search topics" value={query} onChange={e => setQuery(e.target.value)}/></div>
          <div className="grid gap-8 md:grid-cols-2">
            {matches.map(({i,topics}) => <div key={i}>
              <h3 className="mb-2 text-sm text-neutral-400">Unit {i+1}</h3>
              {topics.map(([name,page]) => {
                const row = <><span>{name}</span><span className="flex items-center gap-2 text-xs text-neutral-400">p. {page}{open ? <ArrowUpRight size={14}/> : <LockKeyhole size={13}/>}</span></>
                return open ? <a key={name} className="dijji-row" href={pdf(i+1)+"#page="+page} target="_blank" rel="noopener">{row}</a> : <button key={name} className="dijji-row" onClick={prompt}>{row}</button>
              })}
            </div>)}
            {!matches.length && <p className="text-sm text-neutral-400">No matching topics. Try “QR” or “basis”.</p>}
          </div>
        </>}
        {tab==="References" && <Accordion>
          {[
            ["How to use the solutions", "Match the question number to the bank. Start with the blue formula box, try the first step on paper, then check your work against the green result. Page 1 has a clickable guide. Definitions, proofs and derivations are omitted."],
            ...units.map((u,i) => ["Unit "+(i+1)+" · "+u.title, u.sources]),
            ["Question bank corrections", "Unit 1, Q7 has no solution as printed. Q40(ii), Q49 and Q50 have output-space mismatches. In Unit 2, Q9(ii) uses −21 as printed and also covers −2. The two Q20(iii) problems are labelled (iii-a) and (iii-b)."],
          ].map(([label,text]) => <AccordionItem key={label} value={label}>
            <AccordionTrigger className="items-center gap-3 py-4"><FileText size={16} className="shrink-0 text-neutral-400"/>{label}</AccordionTrigger>
            <AccordionContent className="max-w-2xl leading-relaxed text-neutral-400">{text}</AccordionContent>
          </AccordionItem>)}
        </Accordion>}
      </section>
    </main>
  )
}
