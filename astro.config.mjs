import { defineConfig } from 'astro/config';
import rehypeResponsiveContent from './src/lib/rehype-responsive-content.mjs';
export default defineConfig({
  site: 'https://macrofinancenews.online',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
  markdown: { rehypePlugins: [rehypeResponsiveContent] },
});
