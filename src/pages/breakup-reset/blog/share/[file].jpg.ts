import { shareImageRoute } from '../../../../utils/shareImages';

// Link preview images of the article covers, 1200 x 630, made at build time (config/blog-photos.ts).
export const { getStaticPaths, GET } = shareImageRoute('breakup-reset');
