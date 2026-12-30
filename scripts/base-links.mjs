// Lets pages link to each other as /section/page/ no matter where the site is
// published. Adds the site's base path to those links when the site is built.

/** @param {string} base */
export function baseLinks(base) {
	const prefix = base.replace(/\/$/, '');
	return {
		name: 'base-links',
		link(node, ctx) {
			if (node.url.startsWith('/') && !node.url.startsWith('//')) {
				ctx.setProperty(node, 'url', prefix + node.url);
			}
		},
	};
}
