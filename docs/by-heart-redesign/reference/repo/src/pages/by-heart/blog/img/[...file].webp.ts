import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Smaller WebP copies of the blog photos, made at build time: /by-heart/blog/img/covers/<name>-800.webp
const ROOT = path.join(process.cwd(), 'public/by-heart/blog');
const WIDTHS = [480, 800, 1200];

export function getStaticPaths() {
  return ['covers', 'figures'].flatMap((dir) =>
    fs.readdirSync(path.join(ROOT, dir))
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .flatMap((f) => WIDTHS.map((width) => ({
        params: { file: `${dir}/${f.replace(/\.\w+$/, '')}-${width}` },
        props: { source: path.join(ROOT, dir, f), width },
      }))));
}

export const GET: APIRoute = async ({ props }) => {
  const image = await sharp(props.source).rotate().resize({ width: props.width, withoutEnlargement: true }).webp({ quality: 74 }).toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/webp' } });
};
