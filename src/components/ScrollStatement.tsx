import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

const words =
  'From healthcare systems at Oracle Cerner to payments at Publicis Sapient and test automation at Mabl, I build software that holds up in production.'.split(
    ' ',
  )

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const start = (index / words.length) * 0.88
  const opacity = useTransform(progress, [start, start + 0.12], [0.15, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  )
}

export function ScrollStatement() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end end'] })
  const textClass = 'mx-auto max-w-5xl font-display text-3xl leading-[1.2] font-semibold tracking-tight sm:text-5xl lg:text-6xl'

  if (reduced) {
    return (
      <section className="px-5 py-20 sm:px-8">
        <p className={textClass}>{words.join(' ')}</p>
      </section>
    )
  }

  return (
    <section ref={ref} className="pointer-events-none relative -mt-[15vh] h-[150vh]">
      <div className="sticky top-0 flex h-dvh items-center px-5 sm:px-8">
        <p className={textClass}>
          {words.map((word, i) => (
            <Word key={i} word={word} index={i} progress={scrollYProgress} />
          ))}
        </p>
      </div>
    </section>
  )
}
