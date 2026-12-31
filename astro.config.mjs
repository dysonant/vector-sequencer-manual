// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import { baseLinks } from './scripts/base-links.mjs';

// Where the site is published. If the repo moves to another GitHub account or
// gets its own domain, these are the only two lines to change.
// (With its own domain, set base to '/'.)
const site = 'https://dysonant.github.io';
const base = '/vector-sequencer-manual';

const defaultDark = readFileSync(new URL('./scripts/default-dark.js', import.meta.url), 'utf8');

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	site,
	base,
	trailingSlash: 'always',
	markdown: { processor: satteri({ mdastPlugins: [baseLinks(base)] }) },
	integrations: [
		starlight({
			title: 'Vector Sequencer Manual',
			customCss: ['@fontsource/titillium-web/latin-600.css', './src/styles/theme.css'],
			head: [{ tag: 'script', content: defaultDark }],
			sidebar: [
				{ label: 'Overview', link: '/' },
				section('Getting started', 'getting-started'),
				section('Sequencing', 'sequencing'),
				section('Modulation', 'modulation'),
				section('Parts', 'parts'),
				section('Performance', 'performance'),
				section('System', 'system'),
				section('Reference', 'reference'),
			],
		}),
	],
});
