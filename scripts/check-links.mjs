// Checks the built site in dist/ for links and images that go nowhere.
// Run with: npm run build && npm run check-links
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import config from '../astro.config.mjs';

const dist = 'dist';
const base = (config.base ?? '/').replace(/\/$/, '');
const origin = config.site;

const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((f) => [join(dist, f), readFileSync(join(dist, f), 'utf8')]));
const ids = new Map(
	[...html].map(([file, text]) => [file, new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))])
);

const problems = [];
let checked = 0;
for (const [file, text] of html) {
	if (file.endsWith('404.html')) continue;
	const url = new URL(file.slice(dist.length).replace(/index\.html$/, ''), origin);
	url.pathname = base + url.pathname;
	for (const [, , raw] of text.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(href|src)="([^"]+)"/g)) {
		const target = new URL(raw.replaceAll('&amp;', '&'), url);
		if (target.origin !== origin) continue;
		checked++;
		if (!target.pathname.startsWith(base + '/')) {
			problems.push(`${file}: ${raw} is outside ${base}/`);
			continue;
		}
		let path = join(dist, decodeURIComponent(target.pathname.slice(base.length)));
		if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
		if (!existsSync(path)) problems.push(`${file}: ${raw} not found`);
		else if (target.hash && ids.has(path) && !ids.get(path).has(decodeURIComponent(target.hash.slice(1))))
			problems.push(`${file}: ${raw} has no such heading`);
	}
}

if (problems.length) {
	console.error(problems.join('\n'));
	process.exit(1);
}
console.log(`${checked} links and images OK on ${html.size} pages`);
