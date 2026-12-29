// Makes the resume PDF and the Open Graph image. Run `npm run assets` after changing resume/resume.html or the banner.
// Needs Chrome, and a finished `npm run build` with `npm run preview` running on port 4173.
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const page = await browser.newPage()
await page.goto(pathToFileURL('resume/resume.html').href)
await page.pdf({ path: 'public/Neelesh-Nishant-Resume.pdf', preferCSSPageSize: true })

await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }, { name: 'prefers-color-scheme', value: 'light' }])
await page.setViewport({ width: 1200, height: 630 })
await page.goto('http://localhost:4173', { waitUntil: 'networkidle0' })
await page.evaluate(() => {
  const banner = document.querySelector('header > .dots').outerHTML
  const name = document.querySelector('h1').textContent
  const role = document.querySelector('h1 + p').textContent
  document.body.innerHTML = `<div style="width:1200px;height:630px;display:flex;flex-direction:column">${banner}
    <div style="padding:44px 72px 0;border-top:1px dashed var(--soft);flex:1"><div style="font-size:68px;font-weight:700;letter-spacing:-.03em;line-height:1.1">${name}</div>
    <div style="font-size:34px;color:var(--accent);margin-top:10px">${role}</div></div></div>`
  document.querySelector('svg').style.height = '390px'
})
await page.screenshot({ path: 'public/og.png' })
await browser.close()
