import { defineConfig } from 'astro/config';
// site: поставим настоящий домен перед запуском (нужно для sitemap и canonical)
export default defineConfig({ output: 'static', trailingSlash: 'always' });
