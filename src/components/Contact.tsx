import { Check, Mail, MapPin, Phone } from "lucide-react"
import { useState } from "react"
import { profile } from "../data/content"
import { Reveal, Section, SectionHeading } from "./Section"

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <SectionHeading index="06" eyebrow="Contact" title="Let's Build Something Reliable.">
            Junior Cloud Engineer in Coimbatore. For AWS, Linux, networking, or IAM work, email{" "}
            <a className="text-aqua hover:text-white" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </SectionHeading>
          <a
            className="btn-primary mt-8"
            href={`mailto:${profile.email}?subject=Hello%20Ragul`}
          >
            <Mail className="h-4 w-4" aria-hidden />
            Email Ragul
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Reveal>
            <a
              href={`mailto:${profile.email}`}
              className="glow-card glass-panel block h-full rounded-[1.4rem] p-5"
            >
              <Mail className="h-5 w-5 text-aqua" aria-hidden />
              <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Email</p>
              <p className="mt-1 break-all text-lg text-ink">{profile.email}</p>
            </a>
          </Reveal>
          <Reveal delay={0.05}>
            <a href={profile.phoneHref} className="glow-card glass-panel block h-full rounded-[1.4rem] p-5">
              <Phone className="h-5 w-5 text-aqua" aria-hidden />
              <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Phone</p>
              <p className="mt-1 text-lg text-ink">{profile.phoneDisplay}</p>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-panel h-full rounded-[1.4rem] p-5">
              <MapPin className="h-5 w-5 text-aqua" aria-hidden />
              <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                Location
              </p>
              <address className="mt-1 text-lg text-ink not-italic">{profile.location}</address>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glow-card glass-panel block h-full rounded-[1.4rem] p-5"
            >
              <span className="grid h-6 w-6 place-items-center rounded-md border border-aqua/40 font-display text-[10px] text-aqua">
                in
              </span>
              <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                LinkedIn
              </p>
              <p className="mt-1 text-lg text-ink">Ragul G</p>
              <p className="mt-1 text-xs text-muted">Opens in a new tab</p>
            </a>
          </Reveal>
        </div>
      </div>

      <div className="mt-6">
        <button type="button" onClick={copyEmail} className="btn-ghost">
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Mail className="h-4 w-4" aria-hidden />}
          {copied ? "Email copied" : "Copy email"}
        </button>
      </div>
    </Section>
  )
}
