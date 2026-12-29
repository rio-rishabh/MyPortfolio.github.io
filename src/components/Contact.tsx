import { useState } from 'react'
import { profile } from '../content/portfolio'
import { Reveal } from './Reveal'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <section id="contact" className="page py-16 text-center sm:py-24">
      <Reveal className="tile px-6 py-16 sm:px-12 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">Let’s build something together.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-[var(--muted)] sm:text-xl">
            I’m open to full-time opportunities. Reach out and I’ll get back to you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="pill pill-primary">
              Email me
            </a>
            <button type="button" onClick={copyEmail} className="pill pill-secondary">
              {status === 'copied' ? 'Copied' : status === 'failed' ? profile.email : 'Copy email'}
            </button>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {profile.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="chip inline-block px-4 py-2 text-sm font-medium transition hover:text-[var(--accent)]">
                {link.label} ›
              </a>
            </li>
          ))}
        </ul>
        </div>
      </Reveal>
    </section>
  )
}
