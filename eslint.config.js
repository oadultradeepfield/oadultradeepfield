import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import astroParser from 'astro-eslint-parser';
import prettier from 'eslint-config-prettier';
import astroPlugin from 'eslint-plugin-astro';

export default [
	{
		ignores: ['dist', 'node_modules', '.astro', 'build']
	},
	{
		languageOptions: {
			parser: tsparser,
			ecmaVersion: 2024,
			sourceType: 'module'
		},
		plugins: {
			'@typescript-eslint': tseslint,
			astro: astroPlugin
		},
		rules: {
			...tseslint.configs.recommended.rules,
			...astroPlugin.configs.recommended.rules,
			...prettier.rules,
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
			'@typescript-eslint/no-explicit-any': 'error'
		}
	},
	{
		files: ['**/*.astro'],
		languageOptions: {
			parser: astroParser,
			parserOptions: {
				parser: tsparser
			}
		}
	}
];
