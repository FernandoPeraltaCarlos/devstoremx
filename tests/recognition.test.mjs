import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { authorPath } from '../src/data/authors.ts';
import { spaceApps2026 } from '../src/data/recognition.ts';

function strings(value, found = []) {
  if (typeof value === 'string') found.push(value);
  else if (Array.isArray(value)) for (const item of value) strings(item, found);
  else if (value && typeof value === 'object') for (const item of Object.values(value)) strings(item, found);
  return found;
}

test('recognition-scope: el alcance es la sede CDMX, nunca una victoria global', () => {
  assert.match(spaceApps2026.award, /CDMX|Ciudad de México/);
  assert.match(spaceApps2026.shortAward, /CDMX|Ciudad de México/);
  assert.equal(spaceApps2026.startDate, '2026-11-14');
  assert.equal(spaceApps2026.endDate, '2026-11-15');
  for (const value of strings(spaceApps2026)) {
    assert.doesNotMatch(value, /gan(ó|amos) (el )?NASA Space Apps(?! .*(CDMX|Ciudad de México))/i);
  }
});

test('recognition-team: seis integrantes y tres slugs de perfil previstos', () => {
  assert.equal(spaceApps2026.team.length, 6);
  assert.equal(spaceApps2026.team.some((member) => /Janice/.test(member.name)), false);
  const slugs = spaceApps2026.team.map((member) => member.profileSlug).filter(Boolean);
  assert.deepEqual(slugs, ['fernando-peralta', 'hazel-vazquez', 'miriam-medina']);
  for (const slug of slugs) assert.equal(existsSync(`public/team/${slug}.jpg`), true, slug);
});

test('recognition-sources: fuentes HTTPS canónicas, sin enlaces cortos', () => {
  assert.equal(spaceApps2026.sources.length, 3);
  const urls = [spaceApps2026.officialTeamUrl, ...spaceApps2026.sources.map((source) => source.url)];
  if (spaceApps2026.appUrl) urls.push(spaceApps2026.appUrl);
  for (const url of urls) {
    assert.equal(url.startsWith('https://'), true, url);
    assert.doesNotMatch(url, /lnkd\.in/);
  }
  const hosts = spaceApps2026.sources.map((source) => new URL(source.url).host);
  for (const host of ['obsidianadigital.mx', 'cronica.com.mx', 'linkedin.com']) {
    assert.equal(hosts.some((value) => value.endsWith(host)), true, host);
  }
});

const postFile = `src/content/blog/${spaceApps2026.blogSlug}.md`;

test('recognition-post: la entrada publica el alcance local y las fuentes', () => {
  assert.equal(existsSync(postFile), true);
  const raw = readFileSync(postFile, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.ok(match, 'frontmatter de la entrada');
  const [, frontmatter, body] = match;
  assert.match(frontmatter, /^metaTitle: .*(?:CDMX|Ciudad de México)/m);
  assert.match(frontmatter, /^metaDescription: .*(?:CDMX|Ciudad de México)/m);
  assert.match(frontmatter, /^h1: .*(?:CDMX|Ciudad de México)/m);
  assert.match(frontmatter, /^recognition: nasa-space-apps-cdmx-2026$/m);
  const metaDescription = frontmatter.match(/^metaDescription: "(.*)"$/m)?.[1] ?? '';
  assert.ok(metaDescription.length <= 160, `metaDescription: ${metaDescription.length}`);
  for (const source of spaceApps2026.sources) {
    assert.equal(raw.includes(source.url), true, source.url);
  }
  assert.ok(body.includes(spaceApps2026.officialTeamUrl));
  assert.doesNotMatch(raw, /Janice|lnkd\.in/);
  assert.ok((body.match(/^## /gm) ?? []).length >= 8, 'ocho secciones H2');
  for (const [, slug] of body.matchAll(/\]\(\/equipo\/([^)]+)\)/g)) {
    assert.equal(Boolean(authorPath(slug)), true, `perfil de equipo inexistente: ${slug}`);
  }
});

test('home-includes-recognition: la sección vive arriba de Sobre nosotros', () => {
  const index = readFileSync('src/pages/index.astro', 'utf8');
  assert.match(index, /import Recognition from '\.\.\/components\/sections\/Recognition\.astro';/);
  assert.match(index, /<DashboardShowcase \/><Recognition \/><About \/>/);
  const component = readFileSync('src/components/sections/Recognition.astro', 'utf8');
  assert.match(component, /href=\{officialTeamUrl\}/);
  assert.match(component, /En medios:/);
  assert.match(component, /srcset=\{`\$\{image\.srcSmall\}/);
  assert.equal(existsSync(`public${spaceApps2026.image.srcSmall}`), true);
});
