import type { APIRoute } from 'astro';

export const GET: APIRoute = async () =>
	new Response(
		`User-agent: *
Allow: /

Sitemap: https://circuitclinic.ua/sitemap.xml
`,
		{
			headers: {
				'Content-Type': 'text/plain; charset=utf-8'
			}
		}
	);
