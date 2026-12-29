<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { resume, phoneHref } from './data/resume.js'

const menuOpen = ref(false)
const navEl = ref(null)
const menuBtn = ref(null)
const year = new Date().getFullYear()
const tel = phoneHref(resume.phone)
const nameParts = resume.name.split(' ')

async function toggleMenu() {
  menuOpen.value = !menuOpen.value
  await nextTick()
  if (menuOpen.value) navEl.value?.querySelector('a')?.focus()
  else menuBtn.value?.focus()
}

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
    menuBtn.value?.focus()
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="site">
    <a class="skip" href="#content">Skip to content</a>

    <header class="header">
      <div class="nav-inner">
        <a class="brand" href="#top" @click="closeMenu">{{ resume.name }}</a>

        <button
          ref="menuBtn"
          class="menu-btn"
          :class="{ open: menuOpen }"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="site-nav"
          @click="toggleMenu"
        >
          <span class="sr-only">{{ menuOpen ? 'Close menu' : 'Open menu' }}</span>
          <span class="bars" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>

        <nav id="site-nav" ref="navEl" class="site-nav" :class="{ open: menuOpen }" aria-label="Sections">
          <a href="#summary" @click="closeMenu">Summary</a>
          <a href="#experience" @click="closeMenu">Experience</a>
          <a href="#education" @click="closeMenu">Education</a>
          <a href="#skills" @click="closeMenu">Skills</a>
          <a class="btn btn-sm" :href="`mailto:${resume.email}`">Email</a>
        </nav>
      </div>
    </header>

    <main id="content">
      <section class="hero" id="top">
        <div class="wrap">
          <div class="identity-text">
            <h1 class="name">
              <span v-for="(part, i) in nameParts" :key="part">{{ part }}{{ i < nameParts.length - 1 ? ' ' : '' }}</span>
            </h1>
            <p class="role-line">{{ resume.title }}</p>
          </div>
          <ul class="meta">
            <li><a :href="`mailto:${resume.email}`">{{ resume.email }}</a></li>
            <li><a :href="`tel:${tel}`">{{ resume.phone }}</a></li>
            <li>{{ resume.location }}</li>
            <li><a :href="resume.linkedin">LinkedIn</a></li>
            <li><a :href="resume.github">GitHub</a></li>
          </ul>
        </div>
      </section>

      <section class="section" id="summary">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title">Summary</h2>
          </div>
          <p class="summary-copy">{{ resume.summary }}</p>
        </div>
      </section>

      <section class="section" id="experience">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title">Experience</h2>
          </div>
          <div class="entries">
            <article v-for="job in resume.work" :key="`${job.company}-${job.role}-${job.period}`" class="entry">
              <div class="entry-head">
                <div>
                  <h3 class="company">{{ job.company }}</h3>
                  <p class="role">
                    <span>{{ job.role }}</span>
                    <span class="where"><span class="sep"> · </span>{{ job.location }}</span>
                  </p>
                  <p v-if="job.note" class="note">{{ job.note }}</p>
                </div>
                <p class="period">
                  <time :datetime="job.start">{{ job.period.split(' – ')[0] }}</time>
                  –
                  <time v-if="job.end" :datetime="job.end">{{ job.period.split(' – ')[1] }}</time>
                  <template v-else>Present</template>
                </p>
              </div>
              <ul class="bullets">
                <li v-for="(bullet, j) in job.bullets" :key="j">{{ bullet }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section class="section" id="education">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title">Education</h2>
          </div>
          <div class="entries">
            <article v-for="edu in resume.education" :key="edu.school" class="entry">
              <h3 class="company">{{ edu.school }}</h3>
              <p class="role">{{ edu.degree }}</p>
              <p class="where edu-where">{{ edu.location }} · <time :datetime="edu.year">{{ edu.year }}</time></p>
            </article>
          </div>
        </div>
      </section>

      <section class="section" id="skills">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title">Skills</h2>
          </div>
          <div v-for="group in resume.skillGroups" :key="group.name" class="skill-group">
            <h3 class="skill-group-name">{{ group.name }}</h3>
            <ul class="skills">
              <li v-for="skill in group.skills" :key="skill">{{ skill }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section cta" id="contact">
        <div class="wrap">
          <h2 class="section-title">Contact</h2>
          <p class="cta-mail"><a :href="`mailto:${resume.email}`">{{ resume.email }}</a></p>
          <p class="cta-place">{{ resume.phone }} · {{ resume.location }}</p>
          <p class="cta-links">
            <a :href="resume.linkedin">LinkedIn</a>
            <span aria-hidden="true"> · </span>
            <a :href="resume.github">GitHub</a>
          </p>
          <div class="actions">
            <a class="btn" :href="`mailto:${resume.email}`">Email</a>
            <a class="btn btn-ghost" :href="`tel:${tel}`">Call</a>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="wrap footer-inner">
        <a class="brand" href="#top">{{ resume.name }}</a>
        <p class="footer-links">
          <a :href="`mailto:${resume.email}`">{{ resume.email }}</a>
          <a :href="`tel:${tel}`">{{ resume.phone }}</a>
          <a :href="resume.linkedin">LinkedIn</a>
        </p>
        <p class="footer-year">© {{ year }}</p>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  --bg: #fcf8f8;
  --ink: #14141c;
  --body: #31263b;
  --muted: #6a565b;
  --rose: #f5c0c0;
  --violet: #5f509d;
  --minsk: #473982;
  --line: #dbd7da;
  --opal: #fbf9f9;
  --font: "Familjen Grotesk", system-ui, sans-serif;
  --serif: "Source Serif 4", Georgia, serif;
  --ease: 160ms linear;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; background: var(--bg); }

body {
  margin: 0;
  background-color: var(--bg);
  background-image: radial-gradient(rgba(106, 86, 91, 0.28) 0.6px, transparent 0.65px);
  background-size: 12px 12px;
  color: var(--body);
  font-family: var(--font);
  font-weight: 400;
  font-size: 1.0625rem;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, p, ul { margin: 0; padding: 0; }
ul { list-style: none; }
a { color: inherit; }

::selection { background: var(--rose); color: var(--ink); }

:focus-visible {
  outline: 2px solid var(--violet);
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 80;
  background: var(--rose);
  color: var(--ink);
  padding: 0.45rem 0.7rem;
  font-weight: 500;
  text-decoration: none;
}

.skip:focus { top: 0.75rem; }

.site { min-height: 100vh; }

.wrap,
.nav-inner {
  width: min(68rem, 100%);
  margin-inline: auto;
  padding-inline: 1.25rem;
}

@media (min-width: 800px) {
  .wrap,
  .nav-inner { padding-inline: 2rem; }
}

.kicker {
  margin-bottom: 0.55rem;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.section-title {
  color: var(--ink);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.05;
  font-size: clamp(2rem, 4vw, 3.15rem);
}

.section {
  padding-block: 3.5rem;
  scroll-margin-top: 5rem;
}

@media (min-width: 800px) {
  .section { padding-block: 5.5rem; }
}

.section-head { margin-bottom: 2rem; }

.header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--bg);
  border-bottom: 1px solid var(--line);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 62px;
}

.brand {
  color: var(--ink);
  font-weight: 700;
  letter-spacing: -0.03em;
  text-decoration: none;
  font-size: 1.05rem;
}

.menu-btn {
  width: 2.5rem;
  height: 2.5rem;
  display: inline-grid;
  place-items: center;
  padding: 0;
  background: var(--opal);
  border: 1px solid var(--line);
  border-radius: 50%;
  box-shadow: 0 8px 20px -12px rgba(49, 38, 59, 0.45);
  cursor: pointer;
}

.bars { display: grid; gap: 5px; width: 16px; }

.bars span {
  display: block;
  height: 1.5px;
  background: var(--ink);
  transition: transform var(--ease), opacity var(--ease);
}

.menu-btn.open .bars span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.menu-btn.open .bars span:nth-child(2) { opacity: 0; }
.menu-btn.open .bars span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

.site-nav { display: none; }

.site-nav.open {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  z-index: 1;
  padding: 0.25rem 1.25rem 1rem;
  background: var(--bg);
  border-bottom: 1px solid var(--line);
  box-shadow: 0 22px 40px -28px rgba(49, 38, 59, 0.55);
}

.site-nav a:not(.btn) {
  padding: 0.8rem 0;
  width: 100%;
  border-bottom: 1px solid var(--line);
  color: var(--body);
  text-decoration: none;
  font-weight: 500;
  transition: color var(--ease);
}

.site-nav a:not(.btn):hover { color: var(--violet); }

@media (min-width: 768px) {
  .menu-btn { display: none; }

  .site-nav,
  .site-nav.open {
    display: flex;
    position: static;
    flex-direction: row;
    align-items: center;
    gap: 1.5rem;
    padding: 0;
    background: transparent;
    border: 0;
    box-shadow: none;
  }

  .site-nav a:not(.btn) {
    width: auto;
    padding: 0.25rem 0;
    border-bottom: 0;
    font-size: 0.92rem;
  }
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 1.05rem;
  background: var(--ink);
  color: var(--opal);
  border: 1px solid var(--ink);
  border-radius: 2px;
  font-family: inherit;
  font-weight: 500;
  font-size: 0.9rem;
  text-decoration: none;
  cursor: pointer;
  transition: background var(--ease), color var(--ease), border-color var(--ease);
}

.btn-sm { height: 34px; padding: 0 0.8rem; font-size: 0.85rem; }

.btn:hover { background: var(--minsk); border-color: var(--minsk); }

.btn-ghost {
  background: transparent;
  color: var(--body);
  border-color: var(--line);
}

.btn-ghost:hover {
  background: transparent;
  color: var(--ink);
  border-color: var(--ink);
}

@media (max-width: 767px) {
  .site-nav .btn { margin-top: 0.85rem; }
}

.hero { scroll-margin-top: 5rem; padding-block: 3.25rem 2.5rem; }

.identity-text { container-type: inline-size; }

.name {
  color: var(--ink);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 0.94;
  font-size: clamp(2.6rem, 13cqi, 6rem);
}

.name span { display: block; }

.summary-copy {
  max-width: 68ch;
  color: var(--body);
}

.role-line {
  margin-top: 0.35rem;
  color: var(--ink);
  font-family: var(--serif);
  font-style: italic;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.1;
  font-size: clamp(1.7rem, 6.5cqi, 2.85rem);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 1.75rem;
  color: var(--muted);
  font-size: 0.98rem;
}

.meta li { display: inline-flex; align-items: center; }

.meta li:not(:last-child)::after {
  content: "·";
  margin: 0 0.7rem;
  color: var(--rose);
}

.meta a {
  color: var(--body);
  text-decoration: none;
  transition: color var(--ease);
}

.meta a:hover { color: var(--violet); }

@media (min-width: 800px) {
  .hero { padding-block: 5.5rem 3.5rem; }
}

.stats { border-block: 1px solid var(--line); }

.stats-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.35rem 2rem;
  padding-block: 1.35rem;
}

.fig {
  color: var(--ink);
  font-weight: 600;
  font-size: 1.85rem;
  letter-spacing: -0.04em;
  line-height: 1;
}

.stat-label {
  margin-top: 0.35rem;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

@media (min-width: 800px) {
  .stats-row {
    grid-template-columns: repeat(4, 1fr);
    padding-block: 1.6rem;
  }
}

.entry {
  padding-block: 1.5rem;
  border-top: 1px solid var(--line);
}

.entry:last-child { border-bottom: 1px solid var(--line); }

.entry-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.35rem 1.5rem;
  align-items: baseline;
}

.company {
  color: var(--ink);
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.role {
  margin-top: 0.15rem;
  color: var(--muted);
}

.where { color: var(--muted); }

.sep { color: var(--rose); }

.note {
  margin-top: 0.15rem;
  color: var(--muted);
  font-size: 0.92rem;
}

.edu-where { margin-top: 0.15rem; color: var(--muted); }
.edu-where::before { content: none; }

.period {
  color: var(--muted);
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

.bullets {
  max-width: 68ch;
  margin-top: 0.9rem;
}

.bullets li {
  position: relative;
  padding-left: 1rem;
  margin-bottom: 0.45rem;
}

.bullets li:last-child { margin-bottom: 0; }

.bullets li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 0.38rem;
  height: 0.38rem;
  border-radius: 50%;
  background: var(--rose);
}

@media (min-width: 720px) {
  .company { font-size: 1.5rem; }
  .period { white-space: nowrap; }
}

.skill-group + .skill-group { margin-top: 1.35rem; }

.skill-group-name {
  margin-bottom: 0.55rem;
  color: var(--ink);
  font-size: 1rem;
  font-weight: 600;
}

.skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.skills li {
  padding: 0.35rem 0.75rem;
  background: color-mix(in srgb, var(--rose) 38%, var(--bg));
  color: var(--body);
  border-radius: 999px;
  font-size: 0.92rem;
}

.cta {
  background: color-mix(in srgb, var(--rose) 22%, var(--bg));
}

.cta-mail {
  margin-top: 1.15rem;
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  font-weight: 500;
}

.cta-mail a {
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--rose);
  overflow-wrap: anywhere;
  transition: color var(--ease), border-color var(--ease);
}

.cta-mail a:hover { color: var(--violet); border-color: var(--violet); }

.cta-place {
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: 0.92rem;
}

.cta-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.15rem;
  margin-top: 0.55rem;
}

.cta-links a {
  color: var(--body);
  text-decoration: none;
}

.cta-links a:hover { color: var(--violet); }

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.footer {
  border-top: 1px solid var(--line);
  padding-block: 1.5rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.15rem;
  color: var(--muted);
}

.footer-links a { text-decoration: none; transition: color var(--ease); }
.footer-links a:hover,
.footer .brand:hover { color: var(--violet); }

.footer-year {
  color: var(--muted);
  font-size: 0.85rem;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .btn,
  .bars span,
  .meta a,
  .site-nav a,
  .cta-mail a,
  .footer-links a { transition: none; }
}

@media print {
  .header,
  .actions,
  .skip { display: none !important; }

  body {
    background: #fff;
    color: #000;
  }

  .cta { background: #fff; }
  .entry { break-inside: avoid; }
}
</style>
