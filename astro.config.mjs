// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jokiller-git.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // 旧 Hexo 网址跳转到新地址，避免简历里旧链接失效
  redirects: {
    '/AircraftCombat': '/projects/aircraft-combat',
    '/GlyphRunner': '/projects/glyph-runner',
    '/PoemofBird': '/projects/poem-of-bird',
    '/SpellDual': '/projects/spell-dual',
  },
});
