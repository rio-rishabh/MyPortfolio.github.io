import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { projectCategories, projects, type Project } from '../content/portfolio'
import { Reveal, SectionTitle } from './Reveal'

const categories = ['All', ...projectCategories] as const

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onEscape)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onEscape)
    }
  }, [onClose])

  const trapFocus = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || !panelRef.current) return
    const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button')
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 p-3 backdrop-blur-lg sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none', transition: { duration: 0.2 } }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="glass-strong relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[32px]"
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 24, transition: { duration: 0.2 } }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={trapFocus}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute top-4 right-4 z-10 grid size-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-xl text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.4)] backdrop-blur-xl"
        >
          ×
        </button>
        <img src={project.image} alt={`${project.name} preview`} className="h-48 w-full bg-[var(--soft)] object-cover sm:h-60" />
        <div className="p-6 sm:p-8">
          <p className="text-sm font-semibold text-[var(--muted)]">{project.category}</p>
          <h3 id="project-title" className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{project.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="chip px-3 py-1 text-sm">
                {tag}
              </li>
            ))}
          </ul>
          <a href={project.code} target="_blank" rel="noopener noreferrer" className="pill pill-primary mt-6">
            View on GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return projects.filter(
      (project) =>
        (category === 'All' || project.category === category) &&
        (!term || [project.name, project.summary, ...project.tags].some((value) => value.toLowerCase().includes(term))),
    )
  }, [category, query])

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 })
  }, [category, query])

  const close = useCallback(() => setSelected(null), [])
  const scroll = (direction: number) => {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (!track || !card) return
    const step = card.offsetWidth + 20
    const count = Math.max(1, Math.floor((track.clientWidth * 0.7) / step))
    track.scrollTo({ left: track.scrollLeft + direction * step * count, behavior: 'smooth' })
  }

  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="px-[clamp(1.25rem,4vw,3rem)]">
        <SectionTitle title="Selected work." subtitle="Built end to end." />
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter projects" className="glass no-scrollbar flex w-fit max-w-full overflow-x-auto rounded-full p-1">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className="relative shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-xs font-medium whitespace-nowrap sm:px-4 sm:text-sm"
              >
                {category === item && (
                  <motion.span
                    layoutId="filter-pill"
                    className="chip absolute inset-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{item}</span>
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            maxLength={60}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className="glass-input w-full rounded-full px-4 py-2.5 text-sm placeholder:text-[var(--muted)] sm:w-56"
          />
        </div>

      </div>

      <Reveal>
        {visible.length === 0 ? (
          <p className="px-5 py-16 text-center text-lg text-[var(--muted)]" role="status">
            No projects match your search.
          </p>
        ) : (
          <ul
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-proximity gap-5 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3rem)] px-[clamp(1.25rem,4vw,3rem)] pt-2 pb-8"
          >
            {visible.map((project, index) => (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[340px]"
              >
                <button
                  type="button"
                  onClick={(event) => {
                    opener.current = event.currentTarget
                    setSelected(project)
                  }}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden glass rounded-[32px] text-left transition duration-500 hover:-translate-y-1"
                >
                  <div className="p-7 pb-5">
                    <p className="text-xs font-semibold text-[var(--muted)]">{project.category}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.name}</h3>
                    <p className="mt-1 text-[var(--muted)]">{project.summary}</p>
                  </div>
                  <div className="mt-auto overflow-hidden px-7 pb-7">
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      className="aspect-video w-full rounded-2xl object-cover ring-1 ring-[var(--line)] transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
              </motion.li>
            ))}
          </ul>
        )}
      </Reveal>

      {visible.length > 1 && (
        <div className="hidden justify-center gap-3 px-[clamp(1.25rem,4vw,3rem)] sm:flex">
          {[-1, 1].map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction < 0 ? 'Previous projects' : 'Next projects'}
              onClick={() => scroll(direction)}
              className="glass grid size-10 cursor-pointer place-items-center rounded-full transition hover:scale-105"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d={direction < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
              </svg>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence onExitComplete={() => opener.current?.focus({ preventScroll: true })}>
        {selected && <ProjectDialog key={selected.id} project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
