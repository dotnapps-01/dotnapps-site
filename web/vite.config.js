import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* Each section came with its own global CSS (body, h2, .card ...). This keeps every rule inside that section's wrapper (.<folder>-root).
   Prefixing instead of @scope, because iPhones older than iOS 17.4 do not know @scope. */
const scope = {
  postcssPlugin: 'scope-sections',
  Once(css) {
    const folder = /sections\/([\w-]+)\//.exec(css.source?.input.file || '')?.[1]
    if (!folder) return
    const root = `.${folder}-root`, names = []
    css.walkAtRules((r) => {
      if (r.name === 'font-face') r.remove()
      if (r.name === 'keyframes') { names.push(r.params); r.params = `${folder}-${r.params}` }
    })
    css.walkRules((r) => {
      if (r.parent.name === 'keyframes') return
      r.selectors = r.selectors.map((s) => (/^(html|body|:root)$/.test(s) ? root : `${root} ${s}`))
    })
    css.walkDecls(/^animation(-name)?$/, (d) => { for (const n of names) d.value = d.value.replace(new RegExp(`(^|[\\s,])${n}(?=[\\s,]|$)`, 'g'), `$1${folder}-${n}`) })
  },
}

/* The build writes the finished pages and web-assets/ into the website folder, so the site itself still needs no build step. */
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  publicDir: '..',
  css: { postcss: { plugins: [scope] } },
  build: { copyPublicDir: false, assetsDir: 'web-assets', target: 'safari15', ...(isSsrBuild ? {} : { outDir: '..', emptyOutDir: false, rollupOptions: { input: ['index', 'products', 'services', 'work', 'contact', 'careers', 'about'].map((p) => p + '.html'), output: { entryFileNames: 'web-assets/[name]-[hash].js', chunkFileNames: 'web-assets/shared-[name]-[hash].js', assetFileNames: 'web-assets/[name]-[hash][extname]' } } }) },
}))
