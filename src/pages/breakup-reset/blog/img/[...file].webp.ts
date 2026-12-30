import { webpRoute } from '../../../../utils/webpPhotos';

// Smaller WebP copies of the blog photos, made at build time (config/blog-photos.ts).
export const { getStaticPaths, GET } = webpRoute('breakup-reset');
