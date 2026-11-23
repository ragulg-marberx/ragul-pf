import { useEffect, useRef } from "react"
import { useMediaQuery } from "../hooks/useMediaQuery"

export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduce) return
    const context = canvas.getContext("2d")
    if (!context) return

    const particles = Array.from({ length: 32 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 1.3 + 0.35,
      speed: Math.random() * 0.00012 + 0.00004,
      alpha: Math.random() * 0.28 + 0.08,
    }))

    let frame = 0
    let running = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      if (!running) return
      frame = requestAnimationFrame(draw)
      if (document.hidden) return
      const width = window.innerWidth
      const height = window.innerHeight
      context.clearRect(0, 0, width, height)
      for (const particle of particles) {
        particle.y -= particle.speed * 80
        if (particle.y < -0.02) particle.y = 1.02
        context.beginPath()
        context.fillStyle = `rgba(186, 230, 253, ${particle.alpha})`
        context.arc(particle.x * width, particle.y * height, particle.radius, 0, Math.PI * 2)
        context.fill()
      }
    }

    frame = requestAnimationFrame(draw)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
    }
  }, [reduce])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-midnight" />
      <div className={reduce ? "grid-bg absolute inset-0" : "grid-bg grid-drift absolute inset-0"} />
      <div className={reduce ? "aurora aurora-a" : "aurora aurora-a aurora-drift"} />
      <div className={reduce ? "aurora aurora-b" : "aurora aurora-b aurora-drift"} />
      {reduce ? null : (
        <>
          <div className="beam beam-a" />
          <div className="beam beam-b" />
        </>
      )}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,8,22,0.78)_100%)]" />
    </div>
  )
}
