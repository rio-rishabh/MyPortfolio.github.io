import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { skillGroups } from '../content/portfolio'
import { Reveal, SectionTitle } from './Reveal'

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1])

  return (
    <motion.section
      id="skills"
      ref={ref}
      style={reduced ? undefined : { scale }}
      className="py-16 sm:py-24"
    >
      <div className="page">
        <SectionTitle title="Skills." subtitle="The tools I reach for." />
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.name}
              delay={index * 0.06}
              className="tile p-7"
            >
              <h3 className="text-xl font-semibold">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip px-3 py-1.5 text-sm">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
