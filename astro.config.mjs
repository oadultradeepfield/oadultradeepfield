import { defineConfig, envField } from 'astro/config';
import partytown from '@astrojs/partytown';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import mermaid from 'astro-mermaid';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

export default defineConfig({
	site: 'https://phanuphats.com',
	env: {
		schema: {
			GITHUB_PERSONAL_ACCESS_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
			GTAG_MEASUREMENT_ID: envField.string({ context: 'server', access: 'public', optional: true }),
			GISCUS_REPO: envField.string({ context: 'server', access: 'public', optional: true }),
			GISCUS_REPO_ID: envField.string({ context: 'server', access: 'public', optional: true }),
			GISCUS_CATEGORY: envField.string({ context: 'server', access: 'public', optional: true }),
			GISCUS_CATEGORY_ID: envField.string({ context: 'server', access: 'public', optional: true })
		}
	},
	integrations: [sitemap(), tailwind(), partytown(), mermaid()],
	markdown: {
		remarkPlugins: [remarkMath],
		extendDefaultPlugins: true,
		rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }], rehypeKatex]
	}
});
