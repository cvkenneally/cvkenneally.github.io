import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { personJsonLd, resume, siteUrl } from './src/data/resume.js'

const description = resume.summary

function resumeHead() {
  return {
    name: 'resume-head',
    transformIndexHtml() {
      return [
        { tag: 'meta', attrs: { name: 'description', content: description }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:type', content: 'profile' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:title', content: `${resume.name} | ${resume.title}` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:description', content: description }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:title', content: `${resume.name} | ${resume.title}` }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:description', content: description }, injectTo: 'head' },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(personJsonLd()),
          injectTo: 'head',
        },
      ]
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), resumeHead()],
  base: '/', // GitHub Pages for username.github.io
})
