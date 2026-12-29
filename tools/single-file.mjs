// 把样式、脚本、字体和图片都内嵌，生成一个可以直接双击打开或发给别人的 HTML。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const mime = { svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' }
const data = (f) => `data:${mime[f.split('.').pop()]};base64,${readFileSync(`assets/${f}`).toString('base64')}`

const css = readFileSync('assets/deck.css', 'utf8').replace(/url\(([\w.-]+)\)/g, (_, f) => `url(${data(f)})`)
const js = readFileSync('assets/deck.js', 'utf8')
const html = readFileSync('index.html', 'utf8')
  .replace('<link rel="stylesheet" href="assets/deck.css" />', () => `<style>${css}</style>`)
  .replace('<script src="assets/deck.js"></script>', () => `<script>${js}</script>`)
  .replace(/(src|href|poster)="assets\/([\w.-]+)"/g, (_, a, f) => `${a}="${data(f)}"`)
if (html.includes('assets/')) throw new Error('还有没内嵌的资源')
mkdirSync('dist', { recursive: true })
writeFileSync('dist/HakoBot企业介绍.html', html)
console.log(`dist/HakoBot企业介绍.html ${(html.length / 1024).toFixed(0)} KB`)
