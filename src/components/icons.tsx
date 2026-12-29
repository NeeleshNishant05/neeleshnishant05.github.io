import { siAndroid, siDocker, siExpress, siGithub, siKotlin, siLanggraph, siMongodb, siNginx, siNodedotjs, siPython, siReact, siRedis, siTypescript } from 'simple-icons'

export const stack = [
  ['React and React Native', siReact.path], ['TypeScript', siTypescript.path], ['Node.js', siNodedotjs.path], ['Express', siExpress.path],
  ['LangGraph', siLanggraph.path], ['Python', siPython.path], ['Kotlin', siKotlin.path], ['Android', siAndroid.path],
  ['MongoDB', siMongodb.path], ['Redis', siRedis.path], ['Docker', siDocker.path], ['Nginx', siNginx.path],
] as const

export const Logo = ({ path, className = 'size-7' }: { path: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d={path} /></svg>
)

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true" {...line}><path d={d} /></svg>

export const GitHub = () => <Logo path={siGithub.path} className="size-5 shrink-0" />
export const Mail = () => <Line d="M3 6h18v12H3zM3 7l9 7 9-7" />
export const Download = () => <Line d="M12 4v11m-4-4 4 4 4-4M5 20h14" />
export const Out = () => <Line d="M8 16 17 7M9 7h8v8" />
export const Plus = () => <Line d="M12 6v12M6 12h12" />
export const Theme = () => <Line d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500z" />
export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm1.300 7v7.500h2.500V10zm1.250-3.800a1.450 1.450 0 1 0 0 2.900 1.450 1.450 0 0 0 0-2.900zM10.400 10v7.500h2.500v-4c0-2.100 2.500-2.200 2.500 0v4h2.500v-4.600c0-3.600-3.600-3.500-5-1.700V10z" />
  </svg>
)
