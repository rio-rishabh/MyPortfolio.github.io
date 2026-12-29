import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { experience } from '../content/portfolio'
import { Reveal, SectionTitle } from './Reveal'

export function Experience() {
  const [openId, setOpenId] = useState<string | null>('mabl')

  return (
    <section id="experience" className="page py-16 sm:py-24">
      <SectionTitle title="Experience." subtitle="Where I’ve built." />
      <div className="space-y-3">
        {experience.map((item, index) => {
          const open = openId === item.id
          return (
            <Reveal key={item.id} delay={index * 0.05} className="tile px-6 sm:px-8">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`exp-${item.id}`}
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
                >
                  <span>
                    <span className="block text-xl font-semibold tracking-tight sm:text-2xl">{item.organization}</span>
                    <span className="mt-1 block text-[var(--muted)]">
                      {item.title} · {item.period}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    className="chip grid size-9 shrink-0 place-items-center text-xl"
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`exp-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm font-semibold text-[var(--muted)]">{item.location}</p>
                    <ul className="mt-3 max-w-3xl list-disc space-y-2 pb-8 pl-5 text-lg leading-relaxed">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
