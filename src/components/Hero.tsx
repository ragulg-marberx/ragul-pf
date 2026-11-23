import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Component, lazy, Suspense, type ReactNode } from "react"
import { heroLinks, heroNodes, heroTech, profile } from "../data/content"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { NodeMap } from "./NodeMap"

const CloudScene = lazy(() => import("./CloudScene"))

const ease = [0.22, 1, 0.36, 1] as const

const headline = [
  { text: "Building", accent: false },
  { text: "Reliable", accent: true },
  { text: "&", accent: true },
  { text: "Scalable", accent: true },
  { text: "Cloud", accent: true },
  { text: "Infrastructure.", accent: false },
]

function HeroVisual() {
  return (
    <div className="glass-panel relative h-full overflow-hidden rounded-[28px]">
      <NodeMap nodes={heroNodes} links={heroLinks} label="Cloud infrastructure study" />
    </div>
  )
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return <HeroVisual />
    return this.props.children
  }
}

export function Hero({ cinematic }: { cinematic: boolean }) {
  const desktop = useMediaQuery("(min-width: 1024px)")
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")
  const showScene = desktop && !reduce
  const base = cinematic ? 0.85 : 0.05

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pt-28 pb-16">
      <div className="shell grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
        <div className="min-w-0">
          <motion.p
            className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-aqua sm:tracking-[0.28em]"
            initial={cinematic ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: base, ease }}
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-aqua" />
            </span>
            {profile.label.toUpperCase()}
          </motion.p>

          <h1 className="mt-6 flex w-full max-w-full flex-wrap gap-x-[0.22em] text-[clamp(1.95rem,8vw,2.3rem)] leading-[0.96] tracking-[-0.045em] text-ink sm:text-[clamp(2.7rem,4.2vw,3.55rem)] lg:text-[clamp(2.85rem,3.15vw,3.9rem)]">
            {headline.map((line, index) => (
              <span key={line.text} className="inline-block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={line.accent ? "gradient-text inline-block" : "inline-block"}
                  initial={cinematic ? { y: "115%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.75, delay: base + index * 0.06, ease }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl border-l border-aqua/50 pl-4 text-base leading-relaxed text-slate-300 sm:text-lg"
            initial={cinematic ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: base + 0.35, ease }}
          >
            I&apos;m Ragul G, a Junior Cloud Engineer working with AWS, Linux, cloud networking, IAM,
            and DevOps fundamentals. I build secure cloud environments and support reliable
            infrastructure.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={cinematic ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: base + 0.45, ease }}
          >
            <a href="#projects" className="btn-primary">
              Explore My Work
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#contact" className="btn-ghost">
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.p
            className="mt-6 font-mono text-xs tracking-wide text-slate-300"
            initial={cinematic ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: base + 0.5 }}
          >
            <a className="text-aqua hover:text-white" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <span className="mx-2 text-white/30">·</span>
            {profile.location}
          </motion.p>

          <motion.ul
            className="mt-8 flex flex-wrap gap-2"
            initial={cinematic ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: base + 0.55 }}
          >
            {heroTech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] tracking-wide text-slate-200"
              >
                {tech}
              </li>
            ))}
          </motion.ul>

          <a
            href="#about"
            className="mt-10 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-muted"
          >
            <span className="scroll-line" aria-hidden />
            Scroll
          </a>
        </div>

        <div className="relative h-[420px] sm:h-[500px] lg:h-[640px]">
          {showScene ? (
            <SceneErrorBoundary>
              <Suspense
                fallback={
                  <div className="absolute inset-0">
                    <HeroVisual />
                  </div>
                }
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, ease }}
                >
                  <CloudScene />
                </motion.div>
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <HeroVisual />
          )}
          <p className="pointer-events-none absolute bottom-3 left-4 right-4 font-mono text-[10px] tracking-[0.16em] text-slate-400 sm:left-5">
            Infrastructure study — not a production diagram
          </p>
        </div>
      </div>
    </section>
  )
}
