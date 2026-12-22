import { readdirSync } from "node:fs"
import { join } from "node:path"
import { Download, FileText } from "lucide-react"

export const metadata = {
  title: "PDFs for Dijji",
  description: "Download shared PDFs.",
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
}

export default function Dijji() {
  const files = readdirSync(join(process.cwd(), "public", "dijji"), { withFileTypes: true })
    .filter(entry => entry.isFile() && /\.pdf$/i.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))

  return (
    <main id="main" className="mx-auto max-w-xl px-6 py-24">
      <h1 className="h-display text-4xl">PDFs for Dijji</h1>
      {files.length === 0 && <p className="mt-4 text-muted-foreground">No PDFs yet.</p>}
      <ul className="mt-8 divide-y">
        {files.map(name => (
          <li key={name}>
            <a href={`/dijji/${encodeURIComponent(name)}`} download={name}
              className="flex items-center gap-3 py-5 hover:underline">
              <FileText aria-hidden className="size-5 shrink-0" />
              <span className="flex-1 [overflow-wrap:anywhere]">{name}</span>
              <span className="text-sm">Download</span>
              <Download aria-hidden className="size-4 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
