import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

export { person, seo } from './content'
export const render = () => renderToString(<StrictMode><App /></StrictMode>)
