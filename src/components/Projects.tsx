import { useState } from "react"
import { architectureLinks, architectureNodes, projects } from "../data/content"
import { cx } from "../lib/cx"
import { NodeMap } from "./NodeMap"
import { Section, SectionHeading } from "./Section"
import { TiltCard } from "./TiltCard"

export function Projects() {
  const [activeId, setActiveId] = useState(architectureNodes[0].id)
  const active = architectureNodes.find((node) => node.id === activeId) ?? architectureNodes[0]
  const featured = projects[0]

  return (
    <Section id="projects">
      <SectionHeading index="04" eyebrow="Projects" title="Cloud infrastructure I supported.">
        One cloud engagement, limited to the AWS, Linux, networking, and IAM work I actually did.
      </SectionHeading>

      <div className="mt-12 space-y-6">
        <TiltCard className="glow-card glass-panel overflow-hidden rounded-[1.8rem]">
          <article className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-aqua">
                {featured.index} / FEATURED
              </p>
              <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.7rem)] leading-tight tracking-[-0.04em]">
                {featured.title}
              </h3>
              <p className="mt-3 font-mono text-[11px] tracking-wide text-slate-400">
                {featured.category}
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-300">{featured.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.badges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="relative hidden h-[430px] md:block">
                <NodeMap
                  nodes={architectureNodes}
                  links={architectureLinks}
                  activeId={active.id}
                  onActivate={setActiveId}
                  label="Components supported in the AWS cloud deployment"
                />
              </div>
              <ul className="grid gap-2 md:hidden">
                {architectureNodes.map((node) => (
                  <li key={node.id}>
                    <button
                      type="button"
                      aria-pressed={active.id === node.id}
                      onClick={() => setActiveId(node.id)}
                      className={cx(
                        "w-full rounded-2xl border px-4 py-3 text-left text-sm",
                        active.id === node.id
                          ? "border-aqua/50 bg-aqua/10 text-ink"
                          : "border-white/10 text-slate-300",
                      )}
                    >
                      {node.label}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">{active.detail}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{featured.note}</p>
            </div>
          </article>
        </TiltCard>
      </div>
    </Section>
  )
}
