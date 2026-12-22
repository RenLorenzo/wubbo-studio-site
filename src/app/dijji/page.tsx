import StudyLocker from "./study-locker"

export const metadata = {
  title: "Dijji · Semester 3 Maths",
  description: "Two units of worked maths solutions for Fargun.",
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
}

export default function Dijji() {
  return <StudyLocker />
}
