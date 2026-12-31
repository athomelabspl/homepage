// Rebuilds the website's Breakup Reset app screenshots and share images from the app repo's raw captures.
//   node tools/build-breakup-screens.mjs [path/to/screenshots-raw]
// Writes public/breakup-reset/screens/<lang>/<name>-{400,800}.webp and public/breakup-reset/og/landing-<lang>.jpg.
// Needs Chrome for the share images (set CHROME to its path if it is not in the default Windows location).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = path.resolve(process.argv[2] ?? path.join(root, '..', 'breakup', 'screenshots-raw'));
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const pub = path.join(root, 'public', 'breakup-reset');

const LANGS = ['en', 'es', 'fr', 'de', 'pt', 'pl', 'ro', 'nl', 'it', 'ko'];
const NAMES = ['today', 'your-peace', 'support-hub', 'journal', 'sky-sphere', 'quiz-result'];

const strings = JSON.parse(fs.readFileSync(path.join(root, 'src/config/breakup-strings.json'), 'utf8'));
const logo = fs.readFileSync(path.join(pub, 'logos/logo-mark.svg'), 'utf8');
const fonts = fs
  .readFileSync(path.join(root, 'src/styles/breakup/fonts.css'), 'utf8')
  .replaceAll('url(/breakup-reset', `url(${pathToFileURL(pub)}`);

for (const lang of LANGS) {
  const out = path.join(pub, 'screens', lang);
  fs.mkdirSync(out, { recursive: true });
  for (const name of NAMES) {
    const source = path.join(raw, lang, 'ios', 'dark', `${name}.png`);
    for (const width of [400, 800]) {
      await sharp(source).resize(width).webp({ quality: 82 }).toFile(path.join(out, `${name}-${width}.webp`));
    }
  }
}

// Share images, 1200 x 630: logo, headline and subline, with the support screen behind and the sky screen in front.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'breakup-og-'));
const shot = (lang, name) => pathToFileURL(path.join(pub, 'screens', lang, `${name}-800.webp`));
for (const lang of LANGS) {
  const page = path.join(tmp, `${lang}.html`);
  const png = path.join(tmp, `${lang}.png`);
  fs.writeFileSync(
    page,
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#F4F1E8;color:#1C2620;position:relative}
html:lang(ko) body{word-break:keep-all}
.c{position:absolute;left:72px;top:0;bottom:0;width:590px;display:flex;flex-direction:column;justify-content:center;gap:30px}
.l{display:flex;align-items:center;gap:14px;font:600 30px/1 Sora}.l svg{width:52px;height:52px}
h1{font:400 62px/1.08 'Bricolage Grotesque';letter-spacing:-.02em;text-wrap:balance}
p{font:400 23px/1.4 Sora;color:#5A6459;text-wrap:balance}
.g{position:absolute;left:640px;top:-60px;width:620px;height:760px;background:radial-gradient(closest-side,rgba(150,205,120,.42),transparent)}
.p{position:absolute;width:296px;padding:8px;background:#070a08;border-radius:46px;box-shadow:0 0 0 2px #5f6a61,0 24px 40px rgba(28,38,32,.28)}
.p img{display:block;width:100%;border-radius:38px}.a{left:700px;top:118px}.b{left:884px;top:52px}</style>
<div class="g"></div><div class="p a"><img src="${shot(lang, 'support-hub')}"></div><div class="p b"><img src="${shot(lang, 'sky-sphere')}"></div>
<div class="c"><div class="l">${logo}<span>Breakup Reset</span></div><h1>${strings[lang]['landing.hero.title']}</h1><p>${strings[lang]['landing.hero.meta']}</p></div></html>`,
  );
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      '--force-device-scale-factor=2',
      '--window-size=1200,630',
      '--virtual-time-budget=4000',
      `--screenshot=${png}`,
      String(pathToFileURL(page)),
    ],
    { stdio: 'ignore' },
  );
  await sharp(png).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(pub, 'og', `landing-${lang}.jpg`));
  console.log(lang, 'done');
}
