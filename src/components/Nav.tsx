import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { profile } from '../content/portfolio'

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export function Nav({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:px-6">
      <div className={`pointer-events-auto mx-auto max-w-6xl overflow-hidden rounded-[28px] ${open ? 'glass-strong' : 'glass glass-nav'}`}>
        <nav aria-label="Main" className="flex h-13 items-center justify-between px-5">
          <a href="#top" className="font-display text-sm font-semibold" onClick={() => setOpen(false)}>
            {profile.name}
          </a>
          <ul className="hidden items-center gap-2 md:flex">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="rounded-full px-3 py-1.5 text-sm font-medium text-[var(--ink)] opacity-75 transition hover:bg-[var(--chip)] hover:opacity-100">
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-primary rounded-full px-3.5 py-1.5 text-xs font-medium transition"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid size-8 cursor-pointer place-items-center rounded-full opacity-75 transition hover:opacity-100"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {theme === 'dark' ? (
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                ) : (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </>
                )}
              </svg>
            </button>
            <button
              type="button"
              className="grid size-8 cursor-pointer place-items-center md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
              </svg>
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul
              className="overflow-hidden px-8 md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {sections.map((section, index) => (
                <motion.li
                  key={section.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className="py-2 last:pb-8 first:pt-6"
                >
                  <a href={`#${section.id}`} className="font-display text-2xl font-semibold" onClick={() => setOpen(false)}>
                    {section.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
