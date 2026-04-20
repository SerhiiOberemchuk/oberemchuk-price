import type { APIRoute } from 'astro';

const baseUrl = 'https://circuitclinic.ua';
const routes = ['/', '/kyiv-phone-repair', '/privacy-policy', '/terms-of-service'];

export const GET: APIRoute = async () => {
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
	.map(
		(route) => `<url><loc>${baseUrl}${route}</loc></url>`
	)
	.join('')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
