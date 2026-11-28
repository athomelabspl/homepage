#!/usr/bin/env node
// Safety net for the Breakup Reset reskin. No dependencies.
//
//   node docs/breakup-reset-redesign/tools/verify.mjs snapshot <distDir> <out.json>
//   node docs/breakup-reset-redesign/tools/verify.mjs check <baseline.json> <distDir>
//
// "check" exits 1 and prints every failure when anything that must not change has changed.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REFERENCE_RESET = path.join(HERE, '..', 'reset-password', 'index.html');

// Files that keep email confirmation, password reset and app links working. Byte-identical, always.
const PROTECTED = [
  '.well-known/apple-app-site-association',
  '.well-known/assetlinks.json',
  'auth/callback/index.html',
  '_headers',
  'robots.txt',
  'bimi.svg',
];
// _redirects may only gain this exact last line (the Breakup Reset 404). Everything above it stays identical.
const REDIRECTS_ALLOWED_APPEND = ['/breakup-reset/*    /breakup-reset/404/    404'];
// New routes the reskin is expected to add (prefix match).
const ALLOWED_NEW = ['breakup-reset/404/', 'breakup-reset/blog/en/page/', 'breakup-reset/screens/', 'breakup-reset/fonts/', 'breakup-reset/art/', '_astro/'];

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16);
const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p, base) : [path.relative(base, p).split(path.sep).join('/')];
});
const read = (dist, rel) => fs.readFileSync(path.join(dist, rel), 'utf8');
const isBreakup = (rel) => rel.startsWith('breakup-reset/');
const htmlFiles = (files) => files.filter((f) => f.endsWith('.html'));

// Everything a non-Breakup page shows: its HTML (with hashed asset names normalised) plus the CSS it loads.
function fingerprint(dist, rel) {
  const html = read(dist, rel);
  const css = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="(\/[^"]+\.css)"/g)]
    .map((m) => { const f = path.join(dist, m[1]); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : 'MISSING ' + m[1]; })
    .join('\n');
  const norm = html.replace(/\/_astro\/[^"' )]+/g, '/_astro/X');
  return sha(norm + '\n/*css*/\n' + css);
}

function snapshot(dist) {
  // Build leftovers (server chunks, .mjs manifests) are not site files.
  const files = walk(dist).filter((f) => !f.startsWith('_astro/') && !f.startsWith('chunks/') && !f.startsWith('collections/') && !f.endsWith('.mjs'));
  const out = { files: {}, protected: {}, otherBrands: {}, breakup: {}, redirects: '' };
  for (const f of files) out.files[f] = true;
  for (const p of PROTECTED) out.protected[p] = fs.existsSync(path.join(dist, p)) ? sha(fs.readFileSync(path.join(dist, p))) : null;
  out.redirects = fs.existsSync(path.join(dist, '_redirects')) ? read(dist, '_redirects') : '';
  for (const f of htmlFiles(files)) {
    if (!isBreakup(f)) { out.otherBrands[f] = fingerprint(dist, f); continue; }
    const h = read(dist, f);
    out.breakup[f] = {
      hreflang: (h.match(/rel="alternate"[^>]*hreflang=/g) || []).length,
      canonical: /rel="canonical"/.test(h),
      posthog: /posthog/.test(h),
      metaPixel: /fbq\(|connect\.facebook\.net/.test(h),
      tiktok: /ttq\.|analytics\.tiktok\.com/.test(h),
      smartBanner: /name="apple-itunes-app"/.test(h),
      noindex: /name="robots"[^>]*noindex/.test(h),
      title: (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '',
      description: (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '',
      og: (h.match(/<meta property="og:/g) || []).length,
      ldjson: (h.match(/application\/ld\+json/g) || []).length,
    };
  }
  return out;
}

function redirectSources(text) {
  return text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/)[0]);
}

function check(base, dist) {
  const now = snapshot(dist);
  const fail = []; const warn = [];

  // 1. Every route and file that existed still exists.
  for (const f of Object.keys(base.files)) if (!now.files[f]) fail.push(`MISSING ROUTE/FILE: /${f}`);
  for (const f of Object.keys(now.files)) if (!base.files[f] && !ALLOWED_NEW.some((p) => f.startsWith(p))) warn.push(`new file not on the expected list: /${f}`);

  // 2. Protected files are byte-identical.
  for (const p of PROTECTED) if (base.protected[p] !== now.protected[p]) fail.push(`PROTECTED FILE CHANGED: ${p}`);

  // 3. _redirects: identical except the one allowed final line.
  const b = base.redirects.replace(/\s+$/, ''); const n = now.redirects.replace(/\s+$/, '');
  if (n !== b) {
    const extra = n.startsWith(b) ? n.slice(b.length).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) : null;
    const ok = extra && extra.every((l) => REDIRECTS_ALLOWED_APPEND.some((a) => a.replace(/\s+/g, ' ') === l.replace(/\s+/g, ' ')));
    if (!ok) fail.push('_redirects CHANGED beyond the allowed appended 404 line (existing lines must stay byte-identical, new line goes at the very end)');
  }

  // 4. Password reset hand-off: equals the reference file and still forwards the token.
  const rp = 'breakup-reset/reset-password/index.html';
  if (now.files[rp]) {
    const live = read(dist, rp);
    for (const must of ["'breakupreset://reset-password' + search + hash", 'window.location.replace(appUrl)', '}, 2000);', 'name="robots" content="noindex"'])
      if (!live.includes(must)) fail.push(`reset-password page lost: ${must}`);
    if (/posthog|fbq\(|ttq\.|googletagmanager|fonts\.googleapis/.test(live)) fail.push('reset-password page loads a third party (analytics, pixels or Google Fonts). It must load none.');
    if (fs.existsSync(REFERENCE_RESET) && live !== fs.readFileSync(REFERENCE_RESET, 'utf8')) fail.push('reset-password page differs from docs/breakup-reset-redesign/reset-password/index.html (copy it byte for byte)');
  }

  // 5. Studio and By Heart pages render exactly as before (HTML + CSS).
  for (const [f, fp] of Object.entries(base.otherBrands)) if (now.otherBrands[f] && now.otherBrands[f] !== fp) fail.push(`OTHER BRAND PAGE CHANGED: /${f}`);

  // 6. Breakup pages keep SEO and tracking.
  for (const [f, was] of Object.entries(base.breakup)) {
    const is = now.breakup[f]; if (!is) continue;
    if (f === 'breakup-reset/reset-password/index.html') continue; // noindex hand-off, checked byte for byte against the approved file in step 4
    if (is.hreflang < was.hreflang) fail.push(`hreflang links dropped on /${f} (${was.hreflang} -> ${is.hreflang})`);
    if (was.canonical && !is.canonical) fail.push(`canonical dropped on /${f}`);
    for (const k of ['posthog', 'metaPixel', 'tiktok', 'smartBanner', 'noindex']) if (was[k] !== is[k]) fail.push(`${k} ${was[k] ? 'removed from' : 'added to'} /${f}`);
    if (was.title !== undefined && was.title !== is.title) fail.push(`<title> changed on /${f}: "${was.title}" -> "${is.title}" (keep page titles as they are)`);
    if (was.description !== undefined && was.description !== is.description) fail.push(`meta description changed on /${f} (keep it as it is)`);
    if (is.og < was.og) fail.push(`Open Graph tags dropped on /${f} (${was.og} -> ${is.og})`);
    if (is.ldjson < was.ldjson) fail.push(`structured data (ld+json) dropped on /${f} (${was.ldjson} -> ${is.ldjson})`);
  }

  // 7. Breakup pages: one h1, lang set, no Google Fonts, tracked store links, internal links resolve.
  const sources = redirectSources(now.redirects);
  const resolves = (href) => {
    const u = href.split('#')[0].split('?')[0]; if (!u || u === '/') return true;
    const rel = u.replace(/^\//, '');
    if (now.files[rel] || now.files[rel.replace(/\/?$/, '/') + 'index.html'] || now.files[rel + '/index.html']) return true;
    return sources.some((s) => s === u || (s.endsWith('*') && u.startsWith(s.slice(0, -1))));
  };
  for (const f of htmlFiles(Object.keys(now.files)).filter(isBreakup)) {
    if (f === rp || f.startsWith('breakup-reset/promo/')) continue; // the hand-off and static promo files are not site pages
    const h = read(dist, f);
    if (/http-equiv="refresh"/.test(h)) continue; // Astro redirect stub (e.g. /breakup-reset/blog/ -> /blog/en/)
    const h1 = (h.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) fail.push(`/${f} has ${h1} <h1> elements (needs exactly 1)`);
    if (!/<html[^>]+lang="[a-z]{2}"/.test(h)) fail.push(`/${f} has no <html lang>`);
    if (/fonts\.googleapis\.com/.test(h)) fail.push(`/${f} still loads Google Fonts (fonts are self-hosted now)`);
    for (const m of h.matchAll(/href="(https:\/\/(?:apps\.apple\.com|play\.google\.com)[^"]*)"/g))
      if (!/utm_content=/.test(m[1].replace(/&amp;/g, '&'))) fail.push(`/${f} has an untracked store link: ${m[1].slice(0, 90)}`);
    for (const m of h.matchAll(/href="(\/[^"]*)"/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (href.startsWith('/_astro/') || href.startsWith('//')) continue;
      if (!resolves(href)) fail.push(`/${f} links to ${href}, which does not exist`);
    }
  }

  const uniq = (a) => [...new Set(a)];
  for (const w of uniq(warn)) console.log('WARN  ' + w);
  for (const e of uniq(fail)) console.log('FAIL  ' + e);
  console.log(fail.length ? `\n${uniq(fail).length} failure(s).` : `\nPASS. ${Object.keys(now.files).length} files checked, ${uniq(warn).length} warning(s).`);
  process.exit(fail.length ? 1 : 0);
}

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'snapshot' && a && b) { fs.writeFileSync(b, JSON.stringify(snapshot(a), null, 1)); console.log('snapshot written to ' + b); }
else if (cmd === 'check' && a && b) check(JSON.parse(fs.readFileSync(a, 'utf8')), b);
else { console.log('usage: verify.mjs snapshot <dist> <out.json> | verify.mjs check <baseline.json> <dist>'); process.exit(2); }
