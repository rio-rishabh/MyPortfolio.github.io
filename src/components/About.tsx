import { learning, profile } from '../content/portfolio'
import { Reveal, SectionTitle } from './Reveal'

export function About() {
  return (
    <section id="about" className="page py-16 sm:py-24">
      <SectionTitle title="About me." />
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className="tile space-y-4 p-8 md:col-span-2 sm:p-10">
          {profile.about.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'font-display text-2xl leading-snug font-semibold tracking-tight' : 'text-lg text-[var(--muted)]'}>
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="tile p-8 sm:p-10">
          <h3 className="text-xl font-semibold">Currently learning</h3>
          <ul className="mt-4 space-y-3 text-[var(--muted)]">
            {learning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
