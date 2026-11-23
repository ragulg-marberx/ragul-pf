import { motion } from "motion/react"
import type { ReactNode } from "react"
import { cx } from "../lib/cx"

const ease = [0.22, 1, 0.36, 1] as const

export function Section({
  id,
  children,
  className,
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cx(
        "relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32",
        className,
      )}
    >
      <div className="shell">{children}</div>
    </section>
  )
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string
  eyebrow: string
  title: string
  children?: ReactNode
}) {
  return (
    <Reveal>
      <p className="font-mono text-[11px] tracking-[0.28em] text-aqua uppercase">
        {index} <span className="text-white/30">/</span> {eyebrow}
      </p>
      <h2 className="mt-4 max-w-3xl text-balance text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.045em] text-ink">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</p>
      ) : null}
    </Reveal>
  )
}
