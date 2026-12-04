import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'selector',
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			typography: {
				DEFAULT: {
					css: {
						maxWidth: '100%'
					}
				}
			},
			fontFamily: {
				sans: ['Hanken Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
				serif: ['Instrument Serif', 'ui-serif', 'Georgia', 'serif'],
				reading: ['"Source Serif 4"', 'ui-serif', 'Georgia', 'serif']
			},
			fontSize: {
				'5xl': ['3rem', { lineHeight: '1.2' }]
			}
		}
	},
	plugins: [typography]
};
