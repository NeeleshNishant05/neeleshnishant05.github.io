import type { ReactNode } from 'react'
import { architecture as a } from '../content'

const Box = ({ name, note, strong }: { name: string; note?: string; strong?: boolean }) => (
  <div className={`flex min-h-14 flex-col justify-center rounded-lg border bg-paper px-2 py-2 text-center ${strong ? 'border-accent' : 'border-rule'}`}>
    <span className="text-sm font-medium">{name}</span>
    {note && <span className="text-[13px] leading-snug text-soft">{note}</span>}
  </div>
)
const Down = () => (
  <svg viewBox="0 0 10 26" className="mx-auto h-6.5 w-2.5" aria-hidden="true">
    <path d="M5 0V20" stroke="var(--soft)" /><path d="M1 18h8L5 26z" fill="var(--soft)" />
  </svg>
)
const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="rounded-xl border border-dashed border-rule p-2">
    <p className="mb-2 text-center text-[13px] text-soft">{title}</p>
    <div className="grid gap-2">{children}</div>
  </div>
)

export function Architecture() {
  return (
    <figure>
      <div className="dots rounded-xl border border-rule p-3 sm:p-5">
        <div className="grid grid-cols-3 gap-2">{a.clients.map((c) => <Box key={c} name={c} />)}</div>
        <Down />
        <div className="mx-auto grid max-w-sm">
          {a.edge.map((e) => <div key={e.name}><Box {...e} /><Down /></div>)}
          <Box {...a.api} strong />
        </div>
        <Down />
        <div className="grid items-start gap-2 bg-paper sm:grid-cols-3">
          {a.groups.map((g) => <Group key={g.title} title={g.title}>{g.items.map((i) => <Box key={i.name} {...i} />)}</Group>)}
        </div>
      </div>
      <figcaption className="mt-2 text-sm text-soft">Every client uses the same API. Only Caddy can be reached from outside.</figcaption>
    </figure>
  )
}
