// Reads and writes By Heart articles as the MDX files they already are.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

export const ROOT = path.resolve(process.env.CMS_ROOT ?? path.join(import.meta.dirname, '../..'));
const DIRS = {
  blog: path.join(ROOT, 'src/content/by-heart-blog'),
  draft: path.join(ROOT, 'docs/by-heart-drafts'),
};
const NOTES = path.join(DIRS.draft, 'notes');
const SLUG = /^[a-z0-9][a-z0-9-]*$/;

export class CmsError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function fileFor(place, slug) {
  if (!Object.hasOwn(DIRS, place) || !SLUG.test(slug ?? '')) throw new CmsError(400, 'Unknown article.');
  return path.join(DIRS[place], `${slug}.mdx`);
}

const hash = (text) => createHash('sha1').update(text).digest('hex');
const SUMMARY = /^\s*<AISummary>\n([\s\S]*?)\n<\/AISummary>\n/;

export function parse(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new CmsError(422, 'This file has no front matter block.');
  // JSON_SCHEMA keeps pubDate as the text in the file instead of a Date.
  const data = yaml.load(match[1], { schema: yaml.JSON_SCHEMA }) ?? {};
  let body = text.slice(match[0].length);
  let summary = '';
  const found = body.match(SUMMARY);
  if (found) {
    summary = found[1];
    body = body.slice(found[0].length);
  }
  return { data, front: match[1], summary, body: body.replace(/^\n+/, '') };
}

const quote = (value) => JSON.stringify(String(value));

// Written by hand so a saved file keeps the same style as the existing posts.
function frontMatter(data) {
  const { title, description, pubDate, category, author, faq, cover, ...rest } = data;
  const lines = [`title: ${quote(title ?? '')}`, `description: ${quote(description ?? '')}`, `pubDate: ${pubDate}`];
  if (category) lines.push(`category: ${quote(category)}`);
  if (author) lines.push(`author: ${quote(author)}`);
  if (faq?.length) {
    lines.push('faq:');
    for (const item of faq) {
      lines.push(`  - question: ${quote(item.question)}`, `    answer: ${quote(item.answer)}`);
      if (item.elaboration) lines.push(`    elaboration: ${quote(item.elaboration)}`);
    }
  }
  if (cover?.src) {
    lines.push('cover:');
    for (const key of ['src', 'alt', 'credit', 'creditUrl', 'photoUrl']) lines.push(`  ${key}: ${cover[key] ?? ''}`.trimEnd());
    // Only when set: an empty value would fail the site's content check.
    if (cover.source) lines.push(`  source: ${cover.source}`);
  }
  if (Object.keys(rest).length) lines.push(yaml.dump(rest).trimEnd());
  return lines.join('\n');
}

const sameData = (a, b) => JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b));
function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, sortKeys(value[k])]));
  }
  return value;
}

export function serialize({ data, summary, body }, previousRaw) {
  const before = previousRaw ? parse(previousRaw) : null;
  // Leave the front matter exactly as it was unless a field in it changed.
  const front = before && sameData(before.data, data) ? before.front : frontMatter(data);
  const summaryBlock = summary.trim() ? `<AISummary>\n${summary.trim()}\n</AISummary>\n\n` : '';
  const text = `---\n${front}\n---\n\n${summaryBlock}${body.replace(/\r\n/g, '\n').trim()}\n`;
  return previousRaw?.includes('\r\n') ? text.replace(/\n/g, '\r\n') : text;
}

// Files that git would still need to commit, so are not on the live site in this form.
function uncommitted() {
  try {
    const out = execFileSync('git', ['status', '--porcelain', '-uall', '--', 'src/content/by-heart-blog'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return new Map(out.split('\n').filter(Boolean).map((line) => [path.basename(line.slice(3), '.mdx'), line.slice(0, 2)]));
  } catch {
    return new Map();
  }
}

const readNote = (slug) => {
  const file = path.join(NOTES, `${slug}.txt`);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
};

export function list() {
  const changed = uncommitted();
  const items = [];
  for (const [place, dir] of Object.entries(DIRS)) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir).filter((n) => n.endsWith('.mdx'))) {
      const slug = name.slice(0, -4);
      const base = { place, slug, note: Boolean(readNote(slug).trim()) };
      try {
        const { data } = parse(fs.readFileSync(path.join(dir, name), 'utf8'));
        items.push({
          ...base,
          title: data.title ?? slug,
          pubDate: String(data.pubDate ?? ''),
          category: data.category ?? '',
          cover: data.cover?.src ?? '',
          git: place === 'blog' ? changed.get(slug) ?? '' : '',
        });
      } catch (error) {
        items.push({ ...base, title: `${slug} (could not read)`, pubDate: '', category: '', git: '', broken: error.message });
      }
    }
  }
  return items.sort((a, b) => a.pubDate.localeCompare(b.pubDate) || a.slug.localeCompare(b.slug));
}

// Where the two text boxes start in the file, so the editor can number lines as the file does.
function lineStarts(raw, summary, body) {
  const text = raw.replace(/\r\n/g, '\n');
  const lineAt = (index) => text.slice(0, index).split('\n').length;
  const open = text.indexOf('<AISummary>\n');
  return {
    summary: summary ? lineAt(open + '<AISummary>\n'.length) : null,
    body: lineAt(body ? text.lastIndexOf(body) : text.length),
  };
}

export function read(place, slug) {
  const file = fileFor(place, slug);
  if (!fs.existsSync(file)) throw new CmsError(404, 'That article is no longer there.');
  const raw = fs.readFileSync(file, 'utf8');
  const { data, summary, body } = parse(raw);
  return { place, slug, data, summary, body, note: readNote(slug), lines: lineStarts(raw, summary, body), version: hash(raw), isNew: uncommitted().get(slug) === '??' };
}

export function save(place, slug, { data, summary, body, note, version }) {
  const file = fileFor(place, slug);
  const raw = fs.readFileSync(file, 'utf8');
  if (hash(raw) !== version) {
    throw new CmsError(409, 'This file changed outside the editor since you opened it. Copy your text somewhere safe, then reload.');
  }
  if (!String(data?.title ?? '').trim()) throw new CmsError(400, 'Add a title before saving.');
  if (!String(data?.description ?? '').trim()) throw new CmsError(400, 'Add a description before saving.');
  if (!/^\d{4}-\d{2}-\d{2}/.test(data?.pubDate ?? '')) throw new CmsError(400, 'Add a publish date before saving.');
  const next = serialize({ data, summary: String(summary ?? ''), body: String(body ?? '') }, raw);
  if (next !== raw) fs.writeFileSync(file, next);

  const noteFile = path.join(NOTES, `${slug}.txt`);
  if (String(note ?? '').trim()) {
    fs.mkdirSync(NOTES, { recursive: true });
    fs.writeFileSync(noteFile, note);
  } else if (fs.existsSync(noteFile)) {
    fs.rmSync(noteFile);
  }
  return read(place, slug);
}

export function move(place, slug) {
  const from = fileFor(place, slug);
  const to = fileFor(place === 'draft' ? 'blog' : 'draft', slug);
  if (place === 'blog' && uncommitted().get(slug) !== '??') {
    throw new CmsError(400, 'This article is already committed, so the editor will not take it down.');
  }
  if (fs.existsSync(to)) throw new CmsError(409, 'A file with that name already exists there.');
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.renameSync(from, to);
  return read(place === 'draft' ? 'blog' : 'draft', slug);
}
