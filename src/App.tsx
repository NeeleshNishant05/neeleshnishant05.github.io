import type { ReactNode } from 'react'
import { Architecture } from './components/Architecture'
import { Banner } from './components/Banner'
import { Download, GitHub, LinkedIn, Logo, Mail, Out, Plus, Theme, stack } from './components/icons'
import { TutorGraph } from './components/TutorGraph'
import { architecture, caseStudy, education, howIWork, job, person, picolinguaUrl, problems, projects, proof, sections, settings, skills, type SectionId } from './content'

const pad = 'px-4 sm:px-6'
const primary = 'inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-paper hover:opacity-85'
const secondary = 'inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule bg-paper px-4 text-sm font-medium hover:border-ink'
const mailto = `mailto:${person.email}`

function Section({ id, note, aside, children }: { id: SectionId; note?: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <div className={`rule-t rule-b flex flex-wrap items-baseline justify-between gap-x-4 py-3 ${pad}`}>
        <h2 id={`${id}-title`} className="text-lg font-bold tracking-tight">{sections.find((s) => s.id === id)!.title}</h2>
        {aside}
      </div>
      <div className={`relative py-8 ${pad}`}>
        {note && <Note>{note}</Note>}
        {children}
      </div>
    </section>
  )
}

/** A handwritten remark in the right margin. Only where the margin is wide enough. */
const Note = ({ children }: { children: ReactNode }) => (
  <p className="absolute top-8 left-full ml-3 hidden w-44 items-start gap-2 font-note text-lg leading-tight text-soft xl:flex">
    <svg viewBox="0 0 30 20" className="mt-1 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" aria-hidden="true"><path d="M28 15C20 17 10 15 3 7M3 7l1 7M3 7l7 1" /></svg>
    <span className="-rotate-3">{children}</span>
  </p>
)

const Meta = ({ children }: { children: ReactNode }) => <p className="text-sm text-soft">{children}</p>

function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark')
  try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* private mode: the choice lasts for this visit */ }
}

function Android() {
  return settings.playStoreUrl
    ? <a href={settings.playStoreUrl} className={secondary}>Get it on Google Play <Out /></a>
    : <span>{settings.androidStatus}</span>
}

function Hero() {
  return (
    <header>
      <Banner />
      <div className={`rule-t rule-b flex items-center gap-4 py-4 ${pad}`}>
        <div className="frame shrink-0">
          {settings.photo
            ? <img src={settings.photo} alt={person.name} width="88" height="88" className="size-20 object-cover sm:size-22" />
            : <div className="grid size-20 place-items-center bg-panel text-2xl font-semibold tracking-tight text-soft sm:size-22" aria-hidden="true">{person.initials}</div>}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{person.name}</h1>
          <p className="mt-1">{person.role}</p>
          <p className="text-sm text-soft">{person.city}, {person.country}</p>
        </div>
        <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="grid size-11 shrink-0 place-items-center self-start rounded-lg text-soft hover:bg-panel hover:text-ink"><Theme /></button>
      </div>
      <div className={`relative py-8 ${pad}`}>
        <p className="max-w-[34ch] text-2xl leading-snug tracking-tight text-pretty text-soft sm:text-[28px]">
          <strong className="font-semibold text-ink">{person.lead}</strong> {person.leadRest}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={picolinguaUrl} className={primary}>Open Picolingua <Out /></a>
          <a href={settings.resumeUrl} download className={secondary}><Download /> Download resume</a>
          <a href="#contact" className={secondary}><Mail /> Contact</a>
        </div>
      </div>
      <dl className="rule-t grid grid-cols-3 divide-x divide-dashed divide-rule">
        {proof.map((p) => (
          <div key={p.label} className="flex flex-col-reverse justify-end px-3 py-4 first:pl-4 sm:px-6 sm:first:pl-6">
            <dt className="text-[13px] leading-snug text-soft sm:text-sm">{p.label}</dt>
            <dd className="font-semibold tracking-tight sm:text-xl">{p.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}

function CaseStudy() {
  const { webShot } = caseStudy
  return (
    <Section id="picolingua" aside={<Meta>{caseStudy.meta}</Meta>} note="this one is live, open it">
      <p className="text-lg font-medium text-pretty">{caseStudy.intro}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-soft">
        {caseStudy.status.map((s) => <span key={s}>{s}</span>)}
        <Android />
      </div>

      <figure className="mt-6">
        <a href={picolinguaUrl} className="frame block" aria-label="Open Picolingua">
          <img src={webShot.src} alt={webShot.alt} width="1600" height="950" className="h-auto w-full border border-rule" />
        </a>
        <figcaption className="mt-2 text-sm text-soft">{webShot.caption}</figcaption>
      </figure>

      <h3 className="mt-8 font-semibold">The problem</h3>
      <p className="mt-2 max-w-[65ch] text-pretty text-soft">{caseStudy.problem}</p>
      <h3 className="mt-6 font-semibold">What it does</h3>
      <ul className="mt-2 max-w-[65ch] list-disc space-y-1.5 pl-5 text-soft marker:text-accent">
        {caseStudy.features.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
        {caseStudy.phoneShots.map((s) => (
          <figure key={s.src}>
            <div className="frame"><img src={s.src} alt={s.alt} width="432" height="960" loading="lazy" className="h-auto w-full" /></div>
            <figcaption className="mt-2 text-sm text-soft">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

function Problems() {
  return (
    <Section id="problems" note="the trade-offs are the interesting part">
      <div className="space-y-2">
        {problems.map((p) => (
          <details key={p.title} className="group rounded-xl border border-rule open:bg-panel">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-xl px-4 py-3 hover:bg-panel">
              <h3 className="font-semibold text-pretty">{p.title}</h3>
              <span className="text-soft transition-transform group-open:rotate-45"><Plus /></span>
            </summary>
            <dl className="grid gap-x-4 gap-y-1 px-4 pb-5 text-pretty sm:grid-cols-[6rem_1fr] sm:gap-y-3">
              {([['Problem', p.problem], ['Decision', p.decision], ['Trade-off', p.tradeoff]] as const).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="mt-2 text-sm font-semibold text-accent sm:mt-0.5">{k}</dt><dd>{v}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills">
      <ul className="grid grid-cols-4 gap-y-6 sm:grid-cols-6">
        {stack.map(([name, path]) => (
          <li key={name} className="flex flex-col items-center gap-2 text-center text-[13px] leading-tight text-soft"><Logo path={path} />{name}</li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-soft">An underlined skill links to the work that proves it.</p>
      <dl className="mt-3">
        {skills.map((g) => (
          <div key={g.group} className="border-t border-dashed border-rule py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
            <dt className="font-semibold">{g.group}</dt>
            <dd className="mt-1 sm:mt-0">
              <ul className="flex flex-wrap gap-x-4 gap-y-0.5 text-soft">
                {g.items.map((s) => (
                  <li key={String(s)} className="py-0.5">
                    {typeof s === 'string' ? s : <a href={`#${s[1]}`} className="text-ink underline decoration-accent decoration-dotted underline-offset-4 hover:decoration-solid">{s[0]}</a>}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function App() {
  return (
    <>
      <a href="#picolingua" className="sr-only z-10 rounded-lg bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to the main project</a>
      <nav aria-label="Sections" className="no-print fixed top-1/2 left-6 hidden w-44 -translate-y-1/2 xl:block">
        <ul className="text-sm text-soft">
          {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block py-1.5 leading-snug hover:text-ink">{s.title}</a></li>)}
        </ul>
      </nav>
      <div className="rails mx-auto max-w-3xl max-md:mx-2">
        <Hero />
        <main>
          <CaseStudy />
          <Section id="tutor" note="try the third one"><TutorGraph /></Section>
          <Problems />
          <Section id="architecture">
            <Architecture />
            <h3 className="mt-8 font-semibold">Engineering choices</h3>
            <Choices />
          </Section>
          <Section id="projects">
            <div className="grid gap-8 sm:grid-cols-2">
              {projects.map((p) => (
                <article key={p.id} id={p.id}>
                  <h3 className="font-semibold text-balance">{p.name}</h3>
                  <p className="mt-2 text-pretty text-soft">{p.text}</p>
                  {p.status && <p className="mt-2 text-sm">{p.status}</p>}
                  <p className="mt-3 border-t border-dashed border-rule pt-3 text-sm text-soft">{p.stack}</p>
                </article>
              ))}
            </div>
          </Section>
          <Section id="experience">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold">{job.company}</h3><Meta>{job.dates}, {job.city}</Meta>
            </div>
            <p>{job.title}</p>
            <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 text-pretty text-soft marker:text-accent">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </Section>
          <Skills />
          <Section id="how-i-work"><blockquote className="max-w-[56ch] text-lg leading-relaxed text-pretty">{howIWork}</blockquote></Section>
          <Section id="education">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h3 className="font-semibold">{education.degree}</h3><Meta>{education.dates}</Meta></div>
            <p className="text-soft">{education.school}</p>
            <h3 className="mt-6 font-semibold">Certifications</h3>
            <p className="text-soft">{education.certifications.join(', ')}</p>
          </Section>
          <Section id="contact">
            <p className="text-2xl font-semibold tracking-tight text-balance">Have an AI product to build? Write to me.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={mailto} className={`${primary} break-all`}><Mail /> {person.email}</a>
              <a href={person.linkedin} className={secondary}><LinkedIn /> LinkedIn</a>
              <a href={person.github} className={secondary}><GitHub /> GitHub</a>
              <a href={settings.resumeUrl} download className={secondary}><Download /> Resume</a>
            </div>
          </Section>
        </main>
        <footer className={`rule-t py-6 text-sm text-soft ${pad}`}>© 2026 {person.name}</footer>
      </div>
    </>
  )
}

function Choices() {
  return (
    <dl className="mt-2">
      {architecture.choices.map(([k, v]) => (
        <div key={k} className="border-t border-dashed border-rule py-3 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-4"><dt className="font-medium">{k}</dt><dd className="text-pretty text-soft">{v}</dd></div>
      ))}
    </dl>
  )
}
