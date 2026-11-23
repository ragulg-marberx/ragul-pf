import { AnimatePresence, motion } from "motion/react"
import { Download, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { navItems, profile } from "../data/content"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { cx } from "../lib/cx"

export function Navbar({
  active,
  onNavigate,
}: {
  active: string
  onNavigate: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const desktop = useMediaQuery("(min-width: 1024px)")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (desktop) setOpen(false)
  }, [desktop])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const go = (id: string) => {
    onNavigate(id)
    setOpen(false)
  }

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "glass-blur" : "bg-transparent",
      )}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => go("home")}
          className="flex items-center gap-3 text-ink"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-aqua/40 bg-electric/15 font-display text-xs tracking-wide text-aqua">
            RG
          </span>
          <span className="font-display text-sm tracking-[0.16em] sm:text-base sm:tracking-[0.22em]">
            {profile.wordmark}
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const current = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={current ? "page" : undefined}
                onClick={() => go(item.id)}
                className={cx(
                  "relative py-2 text-[13px] tracking-wide transition-colors",
                  current ? "text-ink" : "text-slate-300 hover:text-white",
                )}
              >
                {item.label}
                {current ? (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-electric to-aqua"
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumePath}
            download={profile.resumeFile}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 text-sm font-semibold text-ink transition hover:border-aqua/50 sm:px-4"
          >
            <Download className="h-4 w-4" aria-hidden />
            <span className="sr-only sm:not-sr-only">Resume</span>
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 bg-midnight/95 px-6 py-8 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            <ul className="flex flex-col gap-2">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index }}
                >
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "page" : undefined}
                    onClick={() => go(item.id)}
                    className={cx(
                      "block py-2 font-display text-4xl tracking-[-0.04em]",
                      active === item.id ? "text-aqua" : "text-ink",
                    )}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
