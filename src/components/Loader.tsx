import { motion } from "motion/react"
import { useState } from "react"

export function Loader() {
  const [gone, setGone] = useState(false)

  if (gone) return null

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight"
      aria-hidden
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.9, delay: 1.15, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        try {
          sessionStorage.setItem("rg-intro", "1")
        } catch {
          /* Ignore private-mode storage failures. */
        }
        setGone(true)
      }}
    >
      <div className="w-[min(320px,78vw)]">
        <p className="font-mono text-[11px] tracking-[0.38em] text-aqua">RAGUL G</p>
        <p className="mt-3 font-display text-3xl tracking-[-0.04em] text-ink">Cloud portfolio</p>
        <motion.span
          className="mt-6 block h-px origin-left bg-gradient-to-r from-electric via-aqua to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-muted">
          AWS · LINUX · NETWORK · IAM
        </p>
      </div>
    </motion.div>
  )
}
