// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Public URL of the site (Vercel). Used for canonical links, Open Graph images and
// the sitemap. SITE_URL in Vercel can override it. darpaws.vercel.app still serves the same site.
const site = process.env.SITE_URL || 'https://www.darpaws.app';

export default defineConfig({
  site,
  // Pages are static except the shared post and sitter pages (/p/<id>, /s/<id>),
  // which Vercel renders on request so link previews show the real photo and title.
  adapter: vercel(),
  i18n: {
    locales: ['fr', 'en', 'ar'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(p|s)\//.test(page),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-MA', en: 'en', ar: 'ar-MA' } },
    }),
  ],
});
