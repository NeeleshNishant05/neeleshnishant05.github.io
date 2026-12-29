/** The tutor graph as one line of track. Decorative: the real explanation is in TutorGraph. */
const stops = ['Safety', 'Intent', 'Rewrite', 'Retrieve', 'Rerank', 'Grade', 'Generate', 'Check', 'Finalize']
const x = (i: number) => 48 + i * 84
const Y = 150
const searchAgain = `C ${x(5)} 40, ${x(2)} 40, ${x(2)} ${Y}`
const tryAgain = `C ${x(7)} 92, ${x(6)} 92, ${x(6)} ${Y}`
const journey = `M ${x(0)} ${Y} H ${x(5)} ${searchAgain} H ${x(7)} ${tryAgain} H ${x(8)}`

export function Banner() {
  return (
    <div className="dots p-1" aria-hidden="true">
      <svg viewBox="0 0 768 220" className="block w-full">
        <g fill="none" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 4">
          <path d={`M ${x(2)} ${Y} V 40 M ${x(5)} ${Y} V 40 M ${x(2)} 40 H ${x(5)}`} />
        </g>
        <g fill="none" stroke="var(--ink)" strokeWidth="1.5">
          <path d={`M ${x(0)} ${Y} H ${x(8)}`} />
          <path d={`M ${x(5)} ${Y} ${searchAgain}`} />
          <path d={`M ${x(7)} ${Y} ${tryAgain}`} />
        </g>
        {stops.map((s, i) => (
          <g key={s}>
            <circle cx={x(i)} cy={Y} r="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <text x={x(i)} y={Y + 28} textAnchor="middle" fontSize="12" fill="var(--soft)" className="max-sm:hidden">{s}</text>
          </g>
        ))}
        <g className="font-note max-sm:hidden" fontSize="15" fill="var(--soft)">
          <text x={(x(2) + x(5)) / 2} y="58" textAnchor="middle">weak passages? search again</text>
          <text x={x(6) + 42} y="98" textAnchor="middle">not in the source? once more</text>
        </g>
        <circle r="5" fill="var(--accent)" className="token" style={{ offsetPath: `path("${journey}")` }} />
      </svg>
    </div>
  )
}
