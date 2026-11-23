import { motion, useScroll, useSpring } from "motion/react"
import { useRef } from "react"
import { experiences } from "../data/content"
import { cx } from "../lib/cx"
import { Reveal, Section, SectionHeading } from "./Section"

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.001 })

  return (
    <Section id="experience">
      <SectionHeading index="03" eyebrow="Experience" title="Where the cloud work happened.">
        Current cloud infrastructure work at Marbex Technology. AWS, Linux, networking, and IAM.
      </SectionHeading>

      <ol ref={ref} className="relative mt-16 space-y-8">
        <div className="pointer-events-none absolute bottom-2 left-[5px] top-2 w-px bg-white/10 md:left-1/2" aria-hidden />
        <motion.div
          style={{ scaleY }}
          className="pointer-events-none absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-electric via-aqua to-transparent md:left-1/2"
          aria-hidden
        />
        {experiences.map((job, index) => (
          <li key={job.company} className="relative pl-10 md:grid md:grid-cols-2 md:gap-x-16 md:pl-0">
            <span
              className={cx(
                "absolute left-[5px] top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-aqua shadow-[0_0_16px_#22d3ee] md:left-1/2",
                job.current && "animate-pulse",
              )}
              aria-hidden
            />
            <Reveal className={index % 2 === 1 ? "md:col-start-2" : undefined}>
              <article className="glass-panel rounded-[1.6rem] p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-aqua uppercase">
                    {job.kind}
                  </p>
                  <time dateTime={job.dateTime} className="font-mono text-[11px] text-muted">
                    {job.period}
                  </time>
                </div>
                <h3 className="mt-3 text-2xl tracking-[-0.03em] text-ink">{job.company}</h3>
                <p className="mt-1 text-slate-300">{job.role}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
