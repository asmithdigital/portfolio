import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://asmithdigital.github.io',
  base: '/portfolio',
  // Retired pages send visitors to the closest new page.
  // Astro does not add `base` to redirect targets, so they include /portfolio/ in full.
  redirects: {
    '/about': '/portfolio/',
    '/resume': '/portfolio/',
    '/work': '/portfolio/',
    '/guide': '/portfolio/',
    '/work/nextpoint': '/portfolio/',
    '/work/freelance': '/portfolio/',
    '/work/strategic-practice': '/portfolio/',
    '/work/research-testing': '/portfolio/',
    '/work/product-management': '/portfolio/',
    '/work/designing-product-interaction': '/portfolio/',
    '/work/ux-process': '/portfolio/process/',
    '/work/workshops': '/portfolio/blog/design-sprints/',
    '/work/journey-mapping': '/portfolio/blog/making-the-experience-visible/',
    '/work/design-systems': '/portfolio/blog/making-the-experience-visible/',
    '/work/research-benchmarking': '/portfolio/blog/measuring-experience-quality/',
    '/work/ai-tooling': '/portfolio/blog/ai-in-the-design-process/',
    '/work/ui-design': '/portfolio/',
  },
  // Only the home page, the process and UI design pages, the University of Adelaide case study
  // and the blog posts go in the sitemap. The RAA Travel and Quote to Buy pages are hidden (noindex).
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        return (
          path === '/portfolio' ||
          path === '/portfolio/process' ||
          path === '/portfolio/ui-design' ||
          path === '/portfolio/case-study/university-of-adelaide' ||
          /^\/portfolio\/blog\/(making-the-experience-visible|ai-in-the-design-process|measuring-experience-quality|design-sprints)$/.test(path)
        );
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    domains: [],
  },
});
