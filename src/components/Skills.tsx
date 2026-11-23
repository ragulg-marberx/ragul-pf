import { AnimatePresence, motion } from "motion/react"
import {
  Boxes,
  Cloud,
  Container,
  FileCode,
  GitBranch,
  Grid2x2,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Route,
  Search,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { useState } from "react"
import { skillGroups, type SkillLevel } from "../data/content"
import { cx } from "../lib/cx"
import { Section, SectionHeading } from "./Section"

const icons: Record<string, LucideIcon> = {
  AWS: Cloud,
  VPC: Network,
  Subnets: Grid2x2,
  "Security Groups": Shield,
  Routing: Route,
  "IAM Users": KeyRound,
  "IAM Roles": ShieldCheck,
  "IAM Policies": Layers,
  "Least Privilege": ShieldCheck,
  "OIDC (Basic)": KeyRound,
  "Linux Administration": Terminal,
  "Server Maintenance": HardDrive,
  Troubleshooting: Search,
  Git: GitBranch,
  GitHub: GitBranch,
  "CI/CD Concepts": Workflow,
  "Docker (Basic)": Container,
  "Kubernetes / EKS (Basic)": Boxes,
  "Terraform (Basic)": FileCode,
}

const groupIcons: Record<string, LucideIcon> = {
  aws: Cloud,
  security: Shield,
  linux: Server,
  devops: Waypoints,
}

const levelClass: Record<SkillLevel, string> = {
  "Hands-on": "border-aqua/40 text-aqua",
  Basic: "border-electric/50 text-sky-200",
}

export function Skills() {
  const [groupId, setGroupId] = useState(skillGroups[0].id)
  const [openSkill, setOpenSkill] = useState<string | null>(null)
  const group = skillGroups.find((item) => item.id === groupId) ?? skillGroups[0]

  return (
    <Section id="skills">
      <SectionHeading index="02" eyebrow="Skills" title="Cloud engineering, labeled honestly.">
        Hands-on means I have used it in cloud work. Basic means foundational practice, not an
        advanced claim.
      </SectionHeading>

      <div className="mt-12 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <div className="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-28 lg:flex-col lg:overflow-visible lg:pb-0">
          {skillGroups.map((item) => {
            const Icon = groupIcons[item.id] ?? Cloud
            const selected = item.id === group.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setGroupId(item.id)
                  setOpenSkill(null)
                }}
                className={cx(
                  "relative flex shrink-0 items-center gap-3 rounded-full border px-4 py-3 text-left text-sm transition lg:w-full lg:rounded-2xl",
                  selected
                    ? "border-aqua/40 bg-white/[0.06] text-ink"
                    : "border-white/10 text-slate-300 hover:border-white/25 hover:text-white",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="skill-tab"
                    className="absolute inset-0 -z-10 rounded-[inherit] bg-electric/10"
                  />
                ) : null}
                <Icon className="h-4 w-4 text-aqua" aria-hidden />
                {item.title}
              </button>
            )
          })}
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{group.summary}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {group.skills.map((skill) => {
                  const Icon = icons[skill.name] ?? Cloud
                  const open = openSkill === skill.name
                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        data-open={open}
                        aria-expanded={open}
                        onClick={() => setOpenSkill(open ? null : skill.name)}
                        className="skill-card glow-card glass-panel h-full w-full rounded-[1.4rem] p-5 text-left"
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-electric/10 text-aqua">
                            <Icon className="h-4 w-4" aria-hidden />
                          </span>
                          <span
                            className={cx(
                              "rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase",
                              levelClass[skill.level],
                            )}
                          >
                            {skill.level}
                          </span>
                        </span>
                        <span className="mt-4 block font-display text-xl tracking-[-0.03em] text-ink">
                          {skill.name}
                        </span>
                        <span className="skill-detail mt-2">
                          <span className="overflow-hidden text-sm leading-relaxed text-muted">
                            {skill.detail}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
