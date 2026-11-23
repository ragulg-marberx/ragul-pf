import { useState } from "react"
import { aboutLinks, aboutNodes, facts, profile } from "../data/content"
import { NodeMap } from "./NodeMap"
import { Section, SectionHeading } from "./Section"

export function About() {
  const [activeId, setActiveId] = useState(aboutNodes[0].id)
  const active = aboutNodes.find((node) => node.id === activeId) ?? aboutNodes[0]

  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading index="01" eyebrow="About" title="Engineering My Way Into the Cloud.">
            Junior Cloud Engineer with hands-on AWS experience across cloud deployments, Linux
            server maintenance, and cloud networking. I work with IAM and secure access, Git-based
            workflows, and the fundamentals of Docker, Kubernetes (EKS), and CI/CD.
          </SectionHeading>
          <dl className="mt-8 grid grid-cols-2 gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="glass-panel rounded-2xl px-4 py-3">
                <dt className="font-mono text-[10px] tracking-[0.18em] text-aqua uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 break-all text-sm text-ink">
                  {fact.label === "Email" ? (
                    <a className="hover:text-aqua" href={`mailto:${profile.email}`}>
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <div className="glass-panel relative h-[420px] overflow-hidden rounded-[28px] sm:h-[480px]">
            <NodeMap
              nodes={aboutNodes}
              links={aboutLinks}
              activeId={active.id}
              onActivate={setActiveId}
              label="Areas of cloud engineering work"
            />
          </div>
          <p className="mt-4 min-h-12 text-sm leading-relaxed text-muted">{active.detail}</p>
        </div>
      </div>
    </Section>
  )
}
