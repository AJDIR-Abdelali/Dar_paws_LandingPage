import { BLOG_PHOTOS } from '../data/blogPhotos';

// Photos are on Cloudinary (folder darpaws-blog). The cloud name is public: it is part of every image address.
const CLOUD = 'idcipjxm';

/** Address of an article photo at a given size; Cloudinary picks the best format (WebP/AVIF) and quality. */
const url = (slug: string, w: number, h: number, format = 'f_auto') =>
  `https://res.cloudinary.com/${CLOUD}/image/upload/c_fill,w_${w},h_${h},${format},q_auto/darpaws-blog-${slug}`;

const srcset = (slug: string, widths: number[]) => widths.map((w) => `${url(slug, w, Math.round((w * 9) / 16))} ${w}w`).join(', ');

/** Photo of an article, or null when it has none (the page then shows the emoji). */
export function blogPhoto(slug: string) {
  const photo = BLOG_PHOTOS[slug];
  if (!photo) return null;
  return {
    alt: photo.alt,
    card: { src: url(slug, 640, 360), srcset: srcset(slug, [400, 640, 800]) },
    cover: { src: url(slug, 1200, 675), srcset: srcset(slug, [480, 800, 1200, 1520]) },
    /** WhatsApp and Facebook previews: 1200 x 630 JPEG */
    share: url(slug, 1200, 630, 'f_jpg'),
  };
}
