import { AnimatePresence, motion } from "motion/react"
import { useState, type KeyboardEvent } from "react"
import { conceptLinks, concepts } from "../data/content"
import { cx } from "../lib/cx"
import { NodeMap } from "./NodeMap"
import { Section, SectionHeading } from "./Section"

export function InsideCloud() {
  const [activeId, setActiveId] = useState(concepts[0].id)
  const active = concepts.find((concept) => concept.id === activeId) ?? concepts[0]

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = concepts.findIndex((concept) => concept.id === activeId)
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault()
      setActiveId(concepts[(index + 1) % concepts.length].id)
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault()
      setActiveId(concepts[(index - 1 + concepts.length) % concepts.length].id)
    }
  }

  return (
    <Section id="infrastructure">
      <SectionHeading index="05" eyebrow="Inside the Cloud" title="Inside the Cloud.">
        An educational map of five ideas: cloud, network, security, compute, and deployment. Hover
        or select a node to read the idea. This is not a claim that every service here ran in
        production.
      </SectionHeading>

      <div
        className="mt-12 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]"
        onKeyDown={onKeyDown}
      >
        <div className="glass-panel relative min-h-[420px] overflow-hidden rounded-[28px] p-3 sm:min-h-[480px]">
          <div className="hidden h-full md:block">
            <NodeMap
              nodes={concepts}
              links={conceptLinks}
              activeId={active.id}
              onActivate={setActiveId}
              label="Cloud concepts"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 p-2 md:hidden" role="tablist" aria-label="Cloud concepts">
            {concepts.map((concept) => (
              <button
                key={concept.id}
                type="button"
                role="tab"
                aria-selected={active.id === concept.id}
                onClick={() => setActiveId(concept.id)}
                className={cx(
                  "min-h-12 rounded-2xl border px-3 text-sm",
                  active.id === concept.id
                    ? "border-aqua/60 bg-aqua/10 text-ink"
                    : "border-white/10 text-slate-300",
                )}
              >
                {concept.label}
              </button>
            ))}
          </div>
        </div>

        <article className="glass-panel flex flex-col justify-between rounded-[28px] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-mono text-[11px] tracking-[0.22em] text-aqua uppercase">Concept</p>
              <h3 className="mt-3 text-4xl tracking-[-0.04em]">{active.label}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{active.detail}</p>
            </motion.div>
          </AnimatePresence>
          <p className="mt-8 border-t border-white/10 pt-4 text-xs leading-relaxed text-muted">
            Concept overview for learning. Not a diagram of a production system I designed.
          </p>
        </article>
      </div>
    </Section>
  )
}
