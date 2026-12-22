import StudyLocker from "./study-locker"

export const metadata = {
  title: "Dijji · Semester 3 Maths",
  description: "Semester 3 mathematics question bank solutions, topic index and class references.",
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
}

export default function Dijji() {
  return <StudyLocker />
}
