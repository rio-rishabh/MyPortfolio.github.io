import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 72%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  const range = [Math.min(delay * 1.5, 0.3), 1]
  const opacity = useTransform(progress, range, [0, 1])
  const y = useTransform(progress, range, [48, 0])
  const scale = useTransform(progress, range, [0.96, 1])

  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : { opacity, y, scale }}>
      {children}
    </motion.div>
  )
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-8 sm:mb-10">
      <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
        {title} {subtitle && <span className="text-[var(--muted)]">{subtitle}</span>}
      </h2>
    </Reveal>
  )
}
