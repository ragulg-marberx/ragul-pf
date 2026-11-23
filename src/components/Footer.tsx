import { motion } from "motion/react"
import { navItems, profile } from "../data/content"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <motion.div
        className="shell grid gap-8 py-12 md:grid-cols-[1.3fr_1fr_auto] md:items-end"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="font-display text-2xl tracking-[0.16em]">{profile.wordmark}</p>
          <p className="mt-2 text-sm text-muted">{profile.role}</p>
          <p className="mt-1 text-sm text-slate-400">{profile.location}</p>
          <a className="mt-2 inline-block text-sm text-aqua hover:text-white" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-sm text-slate-300 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-aqua hover:text-white"
          >
            LinkedIn
          </a>
          <a href="#home" className="text-sm text-slate-300 hover:text-white">
            Back to top
          </a>
          <p className="text-xs text-muted">© {new Date().getFullYear()} Ragul G</p>
        </div>
      </motion.div>
    </footer>
  )
}
