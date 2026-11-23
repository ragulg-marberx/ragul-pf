import { useEffect, useRef } from "react"
import { useMediaQuery } from "../hooks/useMediaQuery"

export function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useMediaQuery("(pointer: fine)")
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")

  useEffect(() => {
    const element = ref.current
    if (!element || !fine || reduce) return

    const onMove = (event: PointerEvent) => {
      element.style.opacity = "1"
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [fine, reduce])

  if (!fine || reduce) return null

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 h-[28rem] w-[28rem] rounded-full opacity-0 mix-blend-screen"
      style={{
        background:
          "radial-gradient(circle, rgba(59,130,246,0.16), rgba(34,211,238,0.07) 36%, transparent 68%)",
      }}
    />
  )
}
