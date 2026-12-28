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

/**
 * An article photo for the arches of the home page. Sizes are in CSS pixels.
 * Cloudinary crops around the animal; when that cuts a face, give `x`, the horizontal position to keep (0 to 100).
 */
export function archPhoto(slug: string, w: number, h: number, x?: number) {
  const crop = (k: number) => (x === undefined ? `c_fill,g_auto,w_${Math.round(w * k)},h_${Math.round(h * k)}` : `c_scale,h_${Math.round(h * k)}`);
  const at = (k: number) => `https://res.cloudinary.com/${CLOUD}/image/upload/${crop(k)},f_auto,q_auto/darpaws-blog-${slug}`;
  const style = x === undefined ? undefined : `object-position: ${x}% 50%`;
  return { src: at(1), srcset: `${at(1)} 1x, ${at(2)} 2x`, width: w, height: h, style, alt: BLOG_PHOTOS[slug].alt };
}
