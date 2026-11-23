import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react"
import { useRef, type MouseEvent, type ReactNode } from "react"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { cx } from "../lib/cx"

export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const fine = useMediaQuery("(pointer: fine)")
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")
  const enabled = fine && !reduce
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const lift = useSpring(0, { stiffness: 220, damping: 22 })
  const rotateX = useTransform(py, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(px, [-0.5, 0.5], [-8, 8])
  const shineX = useTransform(px, [-0.5, 0.5], ["0%", "100%"])
  const shineY = useTransform(py, [-0.5, 0.5], ["0%", "100%"])
  const shine = useMotionTemplate`radial-gradient(460px circle at ${shineX} ${shineY}, rgba(34,211,238,0.16), transparent 42%)`

  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
    lift.set(-8)
  }

  const leave = () => {
    px.set(0)
    py.set(0)
    lift.set(0)
  }

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={leave}
        className={cx("group relative will-change-transform", className)}
        style={
          enabled
            ? { rotateX, rotateY, y: lift, transformStyle: "preserve-3d" }
            : undefined
        }
      >
        {enabled ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: shine }}
          />
        ) : null}
        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  )
}
