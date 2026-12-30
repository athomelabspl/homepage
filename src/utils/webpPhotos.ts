import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { BLOG_PHOTOS, type PhotoBrand } from '../config/blog-photos';

const QUALITY = 74;
const CACHE = path.join(process.cwd(), 'node_modules/.cache/webp-photos');

/** The endpoint that makes the smaller WebP copies of one brand's blog photos: /<brand>/blog/img/<name>-800.webp */
export function webpRoute(brand: PhotoBrand) {
  const root = path.join(process.cwd(), 'public', brand, 'blog');
  const { dirs, widths } = BLOG_PHOTOS[brand];

  const getStaticPaths = () =>
    dirs.flatMap((dir) =>
      fs.readdirSync(path.join(root, dir))
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
        .flatMap((f) => widths.map((width) => ({
          params: { file: `${dir ? `${dir}/` : ''}${f.replace(/\.\w+$/, '')}-${width}` },
          props: { source: path.join(root, dir, f), width },
        }))));

  const GET: APIRoute = async ({ props }) => {
    const source = fs.readFileSync(props.source);
    // Converting every photo takes about a minute, so keep the copies. node_modules survives between Netlify builds.
    const key = crypto.createHash('sha1').update(source).update(`${props.width}q${QUALITY}`).digest('hex');
    const cached = path.join(CACHE, `${key}.webp`);
    let image: Buffer;
    if (fs.existsSync(cached)) {
      image = fs.readFileSync(cached);
    } else {
      image = await sharp(source).rotate().resize({ width: props.width, withoutEnlargement: true }).webp({ quality: QUALITY }).toBuffer();
      fs.mkdirSync(CACHE, { recursive: true });
      fs.writeFileSync(cached, image);
    }
    return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/webp' } });
  };

  return { getStaticPaths, GET };
}
