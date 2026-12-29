import { useState } from 'react'
import { examples, graphNodes, type NodeId, type Step } from '../content'

type Size = { width: number; cols: number[]; rows: number[]; hw: number; hh: number; font: number }
const wide: Size = { width: 720, cols: [104, 360, 616], rows: [32, 132, 232, 316], hw: 84, hh: 22, font: 14 }
const narrow: Size = { width: 330, cols: [51, 165, 279], rows: [30, 124, 218, 306], hw: 46, hh: 22, font: 12.5 }

const place: Record<NodeId, [col: number, row: number]> = {
  safety: [0, 0], classify: [1, 0], rewrite: [2, 0],
  retrieve: [2, 1], rerank: [1, 1], grade: [0, 1],
  generate: [0, 2], check: [1, 2], finalize: [2, 2], hedge: [2, 3],
}

function edgePaths({ cols: [a, b, c], rows: [r0, r1, r2, r3], hw, hh }: Size): Record<string, string> {
  const s = 14
  const end = 5 // room for the arrow head
  const between = (r0 + r1) / 2
  return {
    'safety>classify': `M${a + hw} ${r0} H${b - hw - end}`,
    'classify>rewrite': `M${b + hw} ${r0} H${c - hw - end}`,
    'rewrite>retrieve': `M${c + s} ${r0 + hh} V${r1 - hh - end}`,
    'retrieve>rerank': `M${c - hw} ${r1} H${b + hw + end}`,
    'rerank>grade': `M${b - hw} ${r1} H${a + hw + end}`,
    'grade>rewrite': `M${a} ${r1 - hh} V${between} H${c - s} V${r0 + hh + end}`,
    'grade>generate': `M${a} ${r1 + hh} V${r2 - hh - end}`,
    'generate>check': `M${a + hw} ${r2} H${b - hw - end}`,
    'check>finalize': `M${b + hw} ${r2} H${c - hw - end}`,
    'check>generate': `M${b - s} ${r2 + hh} V${r2 + hh + 24} H${a} V${r2 + hh + end}`,
    'check>hedge': `M${b + s} ${r2 + hh} V${r3} H${c - hw - end}`,
    'hedge>finalize': `M${c} ${r3 - hh} V${r2 + hh + end}`,
  }
}

function Drawing({ size, steps, at, className }: { size: Size; steps: Step[]; at: number; className: string }) {
  const id = `g${size.width}`
  const paths = edgePaths(size)
  const seen = steps.slice(0, at + 1).map((s) => s.node)
  const used = new Set(seen.slice(1).map((n, i) => `${seen[i]}>${n}`))
  const now = at > 0 ? `${steps[at - 1].node}>${steps[at].node}` : ''
  // Used edges are drawn last, so that a grey line never crosses over them.
  const keys = Object.keys(paths).sort((p, q) => Number(used.has(p)) - Number(used.has(q)))
  return (
    <svg viewBox={`0 0 ${size.width} ${size.rows[3] + 30}`} className={`w-full ${className}`} aria-hidden="true">
      <defs>
        {(['off', 'on'] as const).map((m) => (
          <marker key={m} id={`${id}-${m}`} viewBox="0 0 8 8" refX="4" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M0 0 8 4 0 8z" fill={m === 'on' ? 'var(--accent)' : 'var(--soft)'} />
          </marker>
        ))}
      </defs>
      {keys.map((k) => {
        const on = used.has(k)
        return (
          <g key={k}>
            <path d={paths[k]} fill="none" stroke={on ? 'var(--accent)' : 'var(--soft)'} strokeOpacity={on ? 1 : 0.6} strokeWidth={on ? 2 : 1}
              strokeDasharray={on ? undefined : '4 4'} markerEnd={k === now ? undefined : `url(#${id}-${on ? 'on' : 'off'})`} />
            {k === now && <path key={at} d={paths[k]} pathLength={1} className="edge-now" fill="none" stroke="var(--accent)" strokeWidth="3" markerEnd={`url(#${id}-on)`} />}
          </g>
        )
      })}
      {(Object.keys(place) as NodeId[]).map((n) => {
        const cx = size.cols[place[n][0]]
        const cy = size.rows[place[n][1]]
        const current = steps[at].node === n
        const visited = seen.includes(n)
        const words = graphNodes[n].label.split(' ')
        const lines = size === narrow ? words : [words.join(' ')]
        return (
          <g key={n}>
            <rect x={cx - size.hw} y={cy - size.hh} width={size.hw * 2} height={size.hh * 2} rx="8"
              fill={current ? 'var(--accent)' : 'var(--paper)'} stroke={visited ? 'var(--accent)' : 'var(--soft)'} strokeOpacity={visited ? 1 : 0.6} strokeWidth={visited ? 1.5 : 1} />
            <text textAnchor="middle" fontSize={size.font} fontWeight={current ? 600 : 500} fill={current ? 'var(--on-accent)' : visited ? 'var(--ink)' : 'var(--soft)'}>
              {lines.map((l, i) => (
                <tspan key={l} x={cx} y={cy + size.font * 0.35 + (i - (lines.length - 1) / 2) * (size.font + 2)}>{l}</tspan>
              ))}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function TutorGraph() {
  const [which, setWhich] = useState(0)
  const [at, setAt] = useState(0)
  const example = examples[which]
  const step = example.steps[at]
  const last = at === example.steps.length - 1
  const button = 'min-h-11 rounded-lg border px-4 text-sm font-medium'

  return (
    <div>
      <fieldset>
        <legend className="mb-3 text-soft">Pick a question:</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {examples.map((e, i) => (
            <label key={e.id} className="cursor-pointer rounded-lg border border-rule p-3 has-checked:border-accent has-checked:bg-panel has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
              <input type="radio" name="example" className="sr-only" checked={i === which} onChange={() => { setWhich(i); setAt(0) }} />
              <span className="block text-sm font-semibold">{e.name}</span>
              <span className="block text-sm text-soft">{e.result}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-6 text-lg font-medium text-balance">{example.question}</p>

      <div className="mt-4">
        <Drawing size={wide} steps={example.steps} at={at} className="max-sm:hidden" />
        <Drawing size={narrow} steps={example.steps} at={at} className="sm:hidden" />
      </div>

      <div className="mt-4 rounded-xl bg-panel p-4 sm:p-5">
        <div className="min-h-44 sm:min-h-28" aria-live="polite">
          <p className="text-sm text-soft">Step {at + 1} of {example.steps.length}</p>
          <p className="mt-1 font-semibold">{graphNodes[step.node].label}</p>
          <p className="mt-1">{step.here}</p>
          <p className="mt-1 text-soft">Why this step exists: {graphNodes[step.node].why}</p>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" className={`${button} border-rule bg-paper aria-disabled:opacity-50`} aria-disabled={at === 0} onClick={() => setAt(Math.max(0, at - 1))}>Back</button>
          <button type="button" className={`${button} border-accent bg-accent text-on-accent`} onClick={() => setAt(last ? 0 : at + 1)}>{last ? 'Start again' : 'Next step'}</button>
        </div>
      </div>

      <details className="group mt-4">
        <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium underline decoration-rule underline-offset-4 hover:decoration-accent">
          Read all {example.steps.length} steps as a list
        </summary>
        <ol className="mt-2 list-decimal space-y-2 pl-6 text-sm">
          {example.steps.map((s, i) => (
            <li key={i}><strong className="font-semibold">{graphNodes[s.node].label}.</strong> {s.here} <span className="text-soft">{graphNodes[s.node].why}</span></li>
          ))}
        </ol>
      </details>
      <p className="mt-2 text-sm text-soft">
        Illustration of the real graph, with prepared examples and no live AI call. The early exits for unsafe, off-topic, and general messages are not drawn.
      </p>
    </div>
  )
}
