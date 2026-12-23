#!/usr/bin/env node
// Safety net for the By Heart redesign. No dependencies.
//
//   node docs/by-heart-redesign/tools/verify.mjs snapshot <distDir> <out.json>
//   node docs/by-heart-redesign/tools/verify.mjs check <baseline.json> <distDir> [--final]
//
// "check" exits 1 when something that must stay the same has changed.
// --final also fails when a By Heart page still has the old look.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// Files the apps depend on. Byte-identical, always.
const PROTECTED = [
  'by-heart/auth/callback/index.html', 'by-heart/reset-password/index.html',
  'auth/callback/index.html', 'breakup-reset/reset-password/index.html',
  '.well-known/apple-app-site-association', '.well-known/assetlinks.json', '_headers', 'robots.txt', 'bimi.svg',
];
const HANDOFF = new Set(PROTECTED);
// The landing page is the one page whose title and description change on purpose.
const NEW_META = new Set(['by-heart/index.html']);

const sha = (x) => crypto.createHash('sha256').update(x).digest('hex').slice(0, 16);
const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p, base) : [path.relative(base, p).split(path.sep).join('/')];
});
const isByHeart = (f) => f.startsWith('by-heart/') && f.endsWith('.html') && !HANDOFF.has(f);
const isArticle = (f) => /^by-heart\/blog\/[^/]+\/index\.html$/.test(f);
const plain = (h) => h.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '')
  .replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const first = (h, re) => (h.match(re) || [])[1] || '';

// The shared stylesheet holds By Heart rules that this work removes, so they are left out of the comparison.
function withoutByHeart(css) {
  let s = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/[^{};]*(?:by-heart|byh-)[^{}]*\{[^{}]*\}/g, '');
  for (let was = ''; was !== s;) { was = s; s = s.replace(/@media[^{}]*\{\s*\}/g, ''); }
  return s.replace(/\s+/g, ' ');
}
function fingerprint(dist, html) {
  const css = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="(\/[^"]+\.css)"/g)].map((m) => {
    const f = path.join(dist, m[1]);
    return fs.existsSync(f) ? withoutByHeart(fs.readFileSync(f, 'utf8')) : `MISSING ${m[1]}`;
  }).filter((c) => c.trim()).join('\n');
  const inline = html.replace(/<link[^>]+rel="stylesheet"[^>]*>/g, '').replace(/\/_astro\/[^"' )]+/g, '/_astro/X');
  return { html: sha(inline), css: sha(css) };
}
// Every paragraph, list item, heading and table cell of an article or legal page.
function wording(html) {
  const start = html.search(/<div class="(byh-article-body|legal-content)"/);
  if (start < 0) return [];
  const end = html.indexOf('<div class="byh-article-cta"', start);
  const part = html.slice(start, end < 0 ? html.indexOf('</main>', start) : end);
  return [...part.matchAll(/<(p|li|h[1-4]|t[dh]|summary)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => plain(m[2])).filter(Boolean);
}
const ids = (html) => [...html.matchAll(/<h[23][^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
const schemas = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])['@type']).sort();

function snapshot(dist) {
  const files = walk(dist).filter((f) => !/^(_astro|chunks|collections)\//.test(f) && !f.endsWith('.mjs') && !/^(data-store|settings)\.json$/.test(f));
  const read = (f) => fs.readFileSync(path.join(dist, f), 'utf8');
  const out = { files, protected: {}, others: {}, pages: {}, redirects: read('_redirects').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) };
  out.sitemap = [...read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const p of PROTECTED) out.protected[p] = fs.existsSync(path.join(dist, p)) ? sha(fs.readFileSync(path.join(dist, p))) : null;
  for (const f of files.filter((x) => x.endsWith('.html') && !HANDOFF.has(x))) {
    const h = read(f);
    if (!isByHeart(f)) { out.others[f] = fingerprint(dist, h); continue; }
    out.pages[f] = {
      title: first(h, /<title>([^<]*)<\/title>/), description: first(h, /<meta name="description" content="([^"]*)"/),
      canonical: first(h, /rel="canonical" href="([^"]*)"/), og: (h.match(/<meta property="og:/g) || []).length,
      schemas: schemas(h), posthog: /posthog\.init/.test(h), googleTag: /googletagmanager/.test(h),
      wording: wording(h), ids: ids(h),
    };
  }
  return out;
}

function check(base, dist, final) {
  const now = snapshot(dist); const fail = []; const todo = [];
  const has = new Set(now.files);
  for (const f of base.files) if (!has.has(f)) fail.push(`MISSING FILE: /${f}`);
  for (const p of PROTECTED) if (base.protected[p] !== now.protected[p]) fail.push(`PROTECTED FILE CHANGED: ${p}`);
  for (const l of base.redirects) if (!now.redirects.includes(l)) fail.push(`_redirects lost: ${l}`);
  if (base.redirects.join('\n') !== now.redirects.filter((l) => base.redirects.includes(l)).join('\n')) fail.push('_redirects: the order of existing lines changed');
  for (const u of base.sitemap) if (!now.sitemap.includes(u)) fail.push(`sitemap lost: ${u}`);
  for (const [f, was] of Object.entries(base.others)) {
    const is = now.others[f]; if (!is) continue;
    if (is.html !== was.html) fail.push(`OTHER BRAND PAGE CHANGED: /${f}`);
    if (is.css !== was.css) fail.push(`OTHER BRAND STYLES CHANGED: /${f}`);
  }
  const resolves = (u) => { const r = u.replace(/^\//, ''); return !r || (r.startsWith('_astro/') && fs.existsSync(path.join(dist, r))) || has.has(r) || has.has(`${r.replace(/\/$/, '')}/index.html`) || now.redirects.some((l) => l.split(/\s+/)[0] === u); };
  for (const f of now.files.filter(isByHeart)) {
    const h = fs.readFileSync(path.join(dist, f), 'utf8'); const is = now.pages[f]; const was = base.pages[f];
    if (was) {
      const text = plain(h);
      const lost = was.wording.filter((w) => !text.includes(w));
      if (lost.length) fail.push(`WORDING LOST on /${f} (${lost.length}), first: "${lost[0].slice(0, 80)}" (if you edited this post yourself, take a new baseline)`);
      const goneIds = was.ids.filter((i) => !h.includes(`id="${i}"`)); if (goneIds.length) fail.push(`heading links lost on /${f}: ${goneIds.join(', ')}`);
      if (!NEW_META.has(f)) for (const k of ['title', 'description']) if (was[k] !== is[k]) fail.push(`${k} changed on /${f}`);
      if (was.canonical !== is.canonical) fail.push(`canonical changed on /${f}`);
      if (is.og < was.og) fail.push(`share tags dropped on /${f}`);
      for (const s of was.schemas) if (!is.schemas.includes(s)) fail.push(`${s} structured data dropped on /${f}`);
      for (const k of ['posthog', 'googleTag']) if (was[k] !== is[k]) fail.push(`${k} ${was[k] ? 'removed from' : 'added to'} /${f}`);
    }
    if (!h.includes('byh-site')) { todo.push(f); continue; }
    // New-look pages only.
    const h1 = (h.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) fail.push(`/${f} has ${h1} <h1> elements (needs 1)`);
    if (/fonts\.(googleapis|gstatic)\.com/.test(h)) fail.push(`/${f} loads Google Fonts`);
    if (!h.includes('data-cc="show-preferencesModal"')) fail.push(`/${f} has no cookie settings button`);
    if (/property="og:image" content="[^"]*\.svg"/.test(h)) fail.push(`/${f} shares an SVG picture, which most apps won't show`);
    if (/href="#"/.test(h)) fail.push(`/${f} has a dead link (href="#")`);
    if (!isArticle(f) && !f.includes('/legal/') && /—/.test(plain(h))) fail.push(`/${f} contains an em dash`);
    for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt=|\balt\b/.test(m[0])) fail.push(`/${f} has a picture without alt: ${m[0].slice(0, 80)}`);
    for (const m of h.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
      const [p, hash] = m[1].replace(/&amp;/g, '&').split('?')[0].split('#');
      if (!resolves(p)) fail.push(`/${f} points to ${p}, which does not exist`);
      else if (hash && has.has(`${p.slice(1)}index.html`) && !fs.readFileSync(path.join(dist, `${p.slice(1)}index.html`), 'utf8').includes(`id="${hash}"`)) fail.push(`/${f} links to ${m[1]}, but that id is missing`);
    }
  }
  if (final) for (const f of todo) fail.push(`still the old look: /${f}`);
  else if (todo.length) console.log(`old look, not migrated yet: ${todo.length} By Heart pages`);
  for (const x of new Set(fail)) console.log(`FAIL  ${x}`);
  console.log(fail.length ? `\n${new Set(fail).size} problem(s)` : 'PASS');
  process.exit(fail.length ? 1 : 0);
}

const [cmd, a, b, flag] = process.argv.slice(2);
if (cmd === 'snapshot' && a && b) {
  const s = snapshot(a); fs.writeFileSync(b, `${JSON.stringify(s)}\n`);
  console.log(`${Object.keys(s.pages).length} By Heart pages, ${Object.keys(s.others).length} other pages, ${s.files.length} files`);
} else if (cmd === 'check' && a && b) check(JSON.parse(fs.readFileSync(a, 'utf8')), b, flag === '--final');
else { console.log('usage: verify.mjs snapshot <dist> <out.json> | check <baseline.json> <dist> [--final]'); process.exit(2); }
