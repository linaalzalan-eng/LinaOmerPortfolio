import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { PROJECTS } from './content.js'
import ar from '../i18n/ar.js'
import en from '../i18n/en.js'

test('the document preloads the actual hero image and avoids React DOM warnings', () => {
  const indexHtml = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
  const heroSource = readFileSync(new URL('../components/Hero.jsx', import.meta.url), 'utf8')
  const aboutSource = readFileSync(new URL('../components/About.jsx', import.meta.url), 'utf8')

  assert.match(indexHtml, /href="\/lina-hero\.webp"/)
  assert.doesNotMatch(heroSource, /fetchPriority=/)
  assert.doesNotMatch(aboutSource, /<Stat key=\{s\.key\} \{\.\.\.s\}/)
})

test('the portfolio shows Nadara first, followed by the Mind AI projects and DermaFlow', () => {
  const projectIds = ['nadara', 'nextu', 'currency', 'aeris', 'itqan', 'dermaflow']

  assert.deepEqual(
    PROJECTS.map((project) => project.id),
    projectIds,
  )

  for (const id of projectIds) {
    const project = PROJECTS.find((item) => item.id === id)
    assert.ok(en.projects.items[id], `Missing English description for ${id}`)
    assert.ok(ar.projects.items[id], `Missing Arabic description for ${id}`)
    assert.ok(en.projects.imageAlts[id], `Missing English cover text for ${id}`)
    assert.ok(ar.projects.imageAlts[id], `Missing Arabic cover text for ${id}`)
    assert.ok(en.projects.kinds?.[project.kind], `Missing English project type for ${id}`)
    assert.ok(ar.projects.kinds?.[project.kind], `Missing Arabic project type for ${id}`)
    assert.ok(project.image, `Missing cover image for ${id}`)
    assert.ok(existsSync(new URL(`../../public${project.image}`, import.meta.url)), `Missing cover file for ${id}`)
    assert.ok(project.demo || project.github, `Missing project link for ${id}`)
    assert.ok(Array.isArray(project.tags) && project.tags.length > 0, `Missing technology tags for ${id}`)
  }
})

test('projects without source repositories can still link to their live demos', () => {
  const nadara = PROJECTS.find((project) => project.id === 'nadara')
  const aeris = PROJECTS.find((project) => project.id === 'aeris')
  const dermaflow = PROJECTS.find((project) => project.id === 'dermaflow')

  assert.ok(nadara)
  assert.ok(aeris)
  assert.equal(nadara.github, undefined)
  assert.equal(nadara.demo, 'https://frontend-beryl-beta-90.vercel.app')
  assert.equal(aeris.github, undefined)
  assert.equal(aeris.demo, 'https://aeris-weather-six.vercel.app/')
  assert.ok(dermaflow)
  assert.equal(dermaflow.github, 'https://github.com/linaalzalan-eng/DermaFlow')
  assert.equal(dermaflow.demo, 'https://dermaflow-ten.vercel.app/')
  assert.equal(PROJECTS.find((project) => project.id === 'nextu').github, 'https://github.com/linaalzalan-eng/NEXTU-Project')
  assert.equal(
    PROJECTS.find((project) => project.id === 'currency').github,
    'https://github.com/linaalzalan-eng/Currency-project',
  )
  assert.equal(
    PROJECTS.find((project) => project.id === 'itqan').github,
    'https://github.com/linaalzalan-eng/itqan-quran-management',
  )
})
