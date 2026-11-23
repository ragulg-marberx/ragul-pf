import { MotionConfig } from "motion/react"
import { useState } from "react"
import { About } from "./components/About"
import { Background } from "./components/Background"
import { Contact } from "./components/Contact"
import { Experience } from "./components/Experience"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { InsideCloud } from "./components/InsideCloud"
import { Loader } from "./components/Loader"
import { Navbar } from "./components/Navbar"
import { PointerGlow } from "./components/PointerGlow"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { useActiveSection } from "./hooks/useActiveSection"

function readCinematic() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    return sessionStorage.getItem("rg-intro") !== "1"
  } catch {
    return false
  }
}

export default function App() {
  const [cinematic] = useState(readCinematic)
  const [active, setActive] = useActiveSection()

  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <PointerGlow />
      {cinematic ? <Loader /> : null}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-midnight"
      >
        Skip to content
      </a>
      <div className="relative z-10">
        <Navbar active={active} onNavigate={setActive} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero cinematic={cinematic} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <InsideCloud />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
