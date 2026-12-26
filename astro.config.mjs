// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Public URL of the site (Vercel). Used for canonical links, Open Graph images and
// the sitemap. SITE_URL in Vercel can override it. darpaws.vercel.app still serves the same site.
const site = process.env.SITE_URL || 'https://www.darpaws.app';

// Short links for social bios and posts (/go/instagram ...). Each one opens the
// Google Play page with UTM tags, so Play Console shows which platform brought
// visitors and installs (Statistics / Store listing acquisition, UTM source/campaign).
const play = (source, medium, campaign) => {
  const utm = `utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}`;
  return `https://play.google.com/store/apps/details?id=ma.darpaws.app&${utm}&referrer=${encodeURIComponent(utm)}`;
};
const go = (source, medium, campaign) => ({ status: 302, destination: play(source, medium, campaign) });

export default defineConfig({
  site,
  redirects: {
    '/go/instagram': go('instagram', 'bio', 'ig_bio'),
    '/go/tiktok': go('tiktok', 'bio', 'tt_bio'),
    '/go/x': go('x', 'bio', 'x_bio'),
    '/go/youtube': go('youtube', 'description', 'yt_desc'),
    '/go/facebook': go('facebook', 'page', 'fb_page'),
    '/go/whatsapp': go('whatsapp', 'share', 'wa_share'),
    '/go/site': go('website', 'button', 'site_button'),
    '/go/blog': go('website', 'blog', 'blog_article'),
    '/go/match': go('website', 'match', 'darpaws_match'),
  },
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
      filter: (page) => !/\/(p|s|go)\//.test(page),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-MA', en: 'en', ar: 'ar-MA' } },
    }),
  ],
});
