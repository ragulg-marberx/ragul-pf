import { useEffect, useMemo, useRef, useState } from "react"
import type { MapNode } from "../data/content"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { cx } from "../lib/cx"

export function NodeMap({
  nodes,
  links,
  activeId,
  onActivate,
  label,
  className,
}: {
  nodes: MapNode[]
  links: Array<[string, string]>
  activeId?: string
  onActivate?: (id: string) => void
  label: string
  className?: string
}) {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")
  const hostRef = useRef<HTMLDivElement>(null)
  const packetRefs = useRef<Array<HTMLSpanElement | null>>([])
  const [inView, setInView] = useState(false)
  const lookup = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes])

  useEffect(() => {
    const element = hostRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || reduce) return
    const host = hostRef.current
    if (!host) return
    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (document.hidden) return
      const width = host.clientWidth
      const height = host.clientHeight
      const elapsed = now - start
      links.forEach((link, index) => {
        const packet = packetRefs.current[index]
        const from = lookup.get(link[0])
        const to = lookup.get(link[1])
        if (!packet || !from || !to) return
        const duration = 2800 + (index % 4) * 320
        const progress = (elapsed / duration + index * 0.13) % 1
        const x = ((from.x + (to.x - from.x) * progress) / 100) * width
        const y = ((from.y + (to.y - from.y) * progress) / 100) * height
        packet.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      })
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, links, lookup, reduce])

  return (
    <div
      ref={hostRef}
      className={cx("relative h-full min-h-64 w-full", className)}
      role="group"
      aria-label={label}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_68%)]"
      />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {links.map(([fromId, toId]) => {
          const from = lookup.get(fromId)
          const to = lookup.get(toId)
          if (!from || !to) return null
          const hot = activeId === fromId || activeId === toId
          return (
            <g key={`${fromId}-${toId}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={hot ? "rgba(34,211,238,0.35)" : "rgba(59,130,246,0.25)"}
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={hot ? "#22d3ee" : "rgba(125,211,252,0.7)"}
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                className={!reduce && inView ? "flow-stroke" : undefined}
              />
            </g>
          )
        })}
      </svg>

      {!reduce && inView
        ? links.map((link, index) => (
            <span
              key={`${link[0]}-${link[1]}`}
              ref={(node) => {
                packetRefs.current[index] = node
              }}
              className="pointer-events-none absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_12px_#22d3ee]"
              aria-hidden
            />
          ))
        : null}

      {nodes.map((node) => {
        const className = cx(
          "node-chip",
          node.accent && "node-chip-accent",
          activeId === node.id && "node-chip-active",
        )
        const style = { left: `${node.x}%`, top: `${node.y}%` }
        if (!onActivate) {
          return (
            <div key={node.id} className={className} style={style}>
              {node.label}
            </div>
          )
        }
        return (
          <button
            key={node.id}
            type="button"
            className={className}
            style={style}
            aria-pressed={activeId === node.id}
            title={node.detail}
            onMouseEnter={() => onActivate(node.id)}
            onFocus={() => onActivate(node.id)}
            onClick={() => onActivate(node.id)}
          >
            {node.label}
          </button>
        )
      })}
    </div>
  )
}
