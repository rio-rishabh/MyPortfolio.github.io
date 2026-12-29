import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { education, experience, lookingFor, profile } from '../content/portfolio'

const ease = [0.22, 1, 0.36, 1] as const
const roles = experience.filter((item) => item.id !== 'northeastern')

function years(period: string): string {
  const found = period.match(/\d{4}/g) ?? []
  return [...new Set(found)].join(' – ')
}

function InfoCard({ label, index, children }: { label: string; index: number; children: ReactNode }) {
  return (
    <motion.div
      className="tile p-6 sm:p-7"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35 + index * 0.1, ease }}
    >
      <h2 className="mb-4 text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">{label}</h2>
      {children}
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88])
  const y = useTransform(scrollYProgress, [0, 1], [0, 40])
  const opacity = useTransform(scrollYProgress, [0.15, 1], [1, 0])

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="page">
        <motion.div ref={ref} className="origin-top text-center" style={reduced ? undefined : { scale, y, opacity }}>
          <motion.p
            className="chip mb-5 inline-block px-4 py-1.5 text-sm font-medium text-[var(--muted)]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            {profile.role} · {profile.location}
          </motion.p>
          <motion.h1
            className="text-5xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
          >
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>
          <motion.p
            className="mx-auto mt-5 max-w-2xl text-lg text-[var(--muted)] sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            {profile.intro}
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            <a href="#work" className="pill pill-primary">
              See my work
            </a>
            <a href="#contact" className="pill pill-secondary">
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <InfoCard label="Experience" index={0}>
            <ul className="space-y-3">
              {roles.map((role) => (
                <li key={role.id} className="flex items-baseline justify-between gap-3">
                  <span>
                    <span className="block font-semibold">{role.organization}</span>
                    <span className="block text-sm text-[var(--muted)]">{role.title}</span>
                  </span>
                  <span className="shrink-0 text-sm text-[var(--muted)]">{years(role.period)}</span>
                </li>
              ))}
            </ul>
          </InfoCard>
          <InfoCard label="Education" index={1}>
            <ul className="space-y-3">
              {education.map((item) => (
                <li key={item.school} className="flex items-baseline justify-between gap-3">
                  <span>
                    <span className="block font-semibold">{item.school}</span>
                    <span className="block text-sm text-[var(--muted)]">{item.degree}</span>
                  </span>
                  <span className="shrink-0 text-sm text-[var(--muted)]">{item.year}</span>
                </li>
              ))}
            </ul>
          </InfoCard>
          <InfoCard label="Looking for" index={2}>
            <p className="font-display text-2xl leading-tight font-semibold tracking-tight">{lookingFor.title}</p>
            <p className="mt-3 text-[var(--muted)]">{lookingFor.detail}</p>
            <a href="#contact" className="mt-4 inline-block font-medium text-[var(--accent)] hover:underline">
              Let’s talk ›
            </a>
          </InfoCard>
        </div>
      </div>
    </section>
  )
}
