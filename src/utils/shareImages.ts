import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { SHARE_IMAGE, type PhotoBrand } from '../config/blog-photos';

const QUALITY = 80;
const CACHE = path.join(process.cwd(), 'node_modules/.cache/share-images');

/** The endpoint that makes the link preview image of every article cover: /<brand>/blog/share/<name>.jpg */
export function shareImageRoute(brand: PhotoBrand) {
  const covers = path.join(process.cwd(), 'public', brand, 'blog', 'covers');

  const getStaticPaths = () =>
    fs.readdirSync(covers)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .map((f) => ({
        params: { file: f.replace(/\.\w+$/, '') },
        props: { source: path.join(covers, f) },
      }));

  const GET: APIRoute = async ({ props }) => {
    const source = fs.readFileSync(props.source);
    // Kept between builds, like the WebP copies (utils/webpPhotos.ts).
    const { width, height } = SHARE_IMAGE;
    const key = crypto.createHash('sha1').update(source).update(`${width}x${height}q${QUALITY}`).digest('hex');
    const cached = path.join(CACHE, `${key}.jpg`);
    let image: Buffer;
    if (fs.existsSync(cached)) {
      image = fs.readFileSync(cached);
    } else {
      image = await sharp(source).rotate().resize({ width, height, fit: 'cover' }).jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();
      fs.mkdirSync(CACHE, { recursive: true });
      fs.writeFileSync(cached, image);
    }
    return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
  };

  return { getStaticPaths, GET };
}
