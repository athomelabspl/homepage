// Makes the link preview images and icons that are not made at build time:
//   public/studio/share.jpg, public/by-heart/share-card.jpg, public/breakup-reset/og/quiz-friends.jpg,
//   the Breakup Reset favicon files, and public/favicon.ico (the studio icon).
//   node tools/build-share-images.mjs
// Needs Chrome (set CHROME to its path if it is not in the default Windows location).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'share-images-'));
const url = (file) => pathToFileURL(path.join(pub, file));

async function render(name, out, css, body, scale = 2) {
  const page = path.join(tmp, `${name}.html`);
  const png = path.join(tmp, `${name}.png`);
  fs.writeFileSync(
    page,
    `<!doctype html><html lang="en"><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative}${css}</style>${body}</html>`,
  );
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      `--force-device-scale-factor=${scale}`,
      '--window-size=1200,630',
      '--virtual-time-budget=4000',
      `--screenshot=${png}`,
      String(pathToFileURL(page)),
    ],
    { stdio: 'ignore' },
  );
  await sharp(png).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(pub, out));
  console.log(out);
}

// By Heart: the heart, the name and the landing page's headline.
await render(
  'by-heart',
  'by-heart/share-card.jpg',
  `@font-face{font-family:Lora;font-weight:400 700;src:url(${url('by-heart/fonts/lora-latin-wght-normal.woff2')})}
@font-face{font-family:Manrope;font-weight:200 800;src:url(${url('by-heart/fonts/manrope-latin-wght-normal.woff2')})}
body{background:linear-gradient(#175F66,#0F3A40);color:#fff}
.c{position:absolute;left:80px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;gap:28px}
.n{font:700 32px/1 Manrope;color:#C9FFF6}h1{font:600 64px/1.1 Lora;white-space:nowrap;letter-spacing:-.025em}
p{font:500 27px/1.45 Manrope;color:#D6ECEA}
img{position:absolute;right:72px;top:125px;width:380px;height:380px}`,
  `<div class="c"><div class="n">By Heart</div><h1>Be a better partner,<br>day by day.</h1><p>Three small ideas a day for the person you love.</p></div><img src="${url('by-heart/logo-on-dark.svg')}">`,
);

// Studio: the doorbell from the home page (src/styles/studio-wall.css).
const row = (n, name, sub, logo) =>
  `<div class="r"><i>${n}</i><div><b>${name}</b><small>${sub}</small></div><img src="${url(logo)}"><u></u></div>`;
await render(
  'studio',
  'studio/share.jpg',
  `body{background:radial-gradient(120% 80% at 15% 10%,rgba(255,255,255,.1),transparent 60%),url(${url('studio/wall.svg')}) 0 0/480px 480px,#a6a9a6;color:#161819}
.c{position:absolute;left:72px;top:0;bottom:0;width:470px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:34px}
.n{padding:15px 20px 13px;border-radius:4px;background:#1e2021;color:#e4e6e4;font:700 21px/1 'Courier New',monospace;letter-spacing:.2em;text-transform:uppercase;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 2px 4px rgba(0,0,0,.35)}
h1{font:700 66px/1.02 Arial,sans-serif;letter-spacing:-.03em}
.b{position:absolute;right:64px;top:105px;width:540px;padding:34px 30px;border:9px solid #2b2e30;border-radius:8px;background:#46494b;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.s{display:grid;grid-template-columns:120px 120px;gap:10px 14px;margin-bottom:28px}.s span{height:9px;border-radius:5px;background:#1e2021}
.r{position:relative;display:flex;align-items:center;gap:18px;width:400px;height:112px;margin-top:16px;padding:0 20px;border-radius:13px;background:#ede6cf;font-family:'Courier New',monospace;box-shadow:0 0 0 4px #2b2e30}
.r i{font:700 22px/1 'Courier New',monospace;padding-right:16px;border-right:1px solid #b9b39e}.r div{flex:1}
.r b{display:block;font-size:24px;text-transform:uppercase;white-space:nowrap}.r small{display:block;margin-top:5px;font-size:15px;font-weight:700;white-space:nowrap}
.r img{position:absolute;right:16px;top:14px;width:34px;height:34px}
.r u{position:absolute;left:424px;top:33px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#b6babc,#6a6e70 30%,#2e3133 75%,#191b1c);box-shadow:0 0 0 4px #222527}`,
  `<div class="c"><div class="n">At Home Labs</div><h1>We build tools to help you thrive.</h1></div>
<div class="b"><div class="s">${'<span></span>'.repeat(8)}</div>${row('01', 'Breakup Reset', 'for the weeks after a breakup', 'breakup-reset/logos/logo-mark.svg')}${row('02', 'By Heart', 'for the person you love', 'by-heart/logo.svg')}</div>`,
  1, // The wall's grain is made per screen pixel: at 2 it comes out darker than on the home page.
);

// The friends quiz photo is a JPEG saved as .png, which some apps refuse. This is a real one in the right size.
await sharp(path.join(pub, 'breakup-reset/quiz/friends-with-ex-quiz-result-ready.png'))
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(pub, 'breakup-reset/og/quiz-friends.jpg'));

// Breakup Reset icons: the logo on the site's paper color, so the dark dots also show on a dark browser tab.
const dots = fs.readFileSync(path.join(pub, 'breakup-reset/logos/logo-mark.svg'), 'utf8').match(/<circle.*\/>/s)[0];
const icon = (radius, scale) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="#F4F1E8"/><g transform="translate(32 32) scale(${scale}) translate(-31 -33)">${dots}</g></svg>\n`;
fs.writeFileSync(path.join(pub, 'breakup-reset/favicon.svg'), icon(14, 1.12));
await sharp(Buffer.from(icon(14, 1.12)), { density: 288 }).resize(32).png().toFile(path.join(pub, 'breakup-reset/favicon-32.png'));
await sharp(Buffer.from(icon(0, 0.85)), { density: 288 }).resize(180).png().toFile(path.join(pub, 'breakup-reset/apple-touch-icon.png'));

// favicon.ico: browsers and some link previews ask for it without being told to. One 32 px PNG inside an ICO header.
const png = fs.readFileSync(path.join(pub, 'studio/favicon-32.png'));
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6);
head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(pub, 'favicon.ico'), Buffer.concat([head, png]));

fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
