// Which blog photos get smaller WebP copies, and in what sizes. The copies are made at build time by
// pages/<brand>/blog/img/[...file].webp.ts (nothing to run or commit for a new article): put the JPG in one of
// these folders under public/<brand>/blog/ and link to it as usual.
export const BLOG_PHOTOS = {
  'by-heart': { dirs: ['covers', 'figures'], widths: [480, 800, 1200] },
  'breakup-reset': { dirs: ['', 'covers'], widths: [480, 800, 1200, 1600] },
};

export type PhotoBrand = keyof typeof BLOG_PHOTOS;

/** The srcset of a blog photo. Fails the build for a photo that would not be converted. */
export function blogPhotoSrcset(brand: PhotoBrand, src: string): string {
  const { dirs, widths } = BLOG_PHOTOS[brand];
  const match = src.match(new RegExp(`^/${brand}/blog/(?:([a-z]+)/)?([^/]+)\\.(?:jpe?g|png|webp)$`, 'i'));
  const dir = match?.[1] ?? '';
  if (!match || !dirs.includes(dir)) {
    const folders = dirs.map((d) => `public/${brand}/blog/${d}`).join(' or ');
    throw new Error(`Blog photo ${src} would not get WebP copies. Put it in ${folders} (src/config/blog-photos.ts).`);
  }
  // The dev server only answers these with a trailing slash (astro.config's trailingSlash); the built files don't take one.
  const slash = import.meta.env.DEV ? '/' : '';
  const base = `/${brand}/blog/img/${dir ? `${dir}/` : ''}${match[2]}`;
  return widths.map((w) => `${base}-${w}.webp${slash} ${w}w`).join(', ');
}

/** Size of every link preview image. */
export const SHARE_IMAGE = { width: 1200, height: 630 };

/** The link preview image of an article cover, as props for the OpenGraph components. Made by pages/<brand>/blog/share/. */
export function blogShareImage(brand: PhotoBrand, src: string) {
  const name = src.match(new RegExp(`^/${brand}/blog/covers/([^/]+)\\.(?:jpe?g|png|webp)$`, 'i'))?.[1];
  // A cover kept anywhere else is shared as it is.
  if (!name) return { image: src };
  return { image: `/${brand}/blog/share/${name}.jpg`, imageWidth: SHARE_IMAGE.width, imageHeight: SHARE_IMAGE.height };
}
