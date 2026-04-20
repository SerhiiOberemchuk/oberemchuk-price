import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

const requiredFields = ['name', 'device', 'phone', 'issue'] as const;

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();

		if (body.website) {
			return new Response(JSON.stringify({ message: 'Request received.' }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' }
			});
		}

		for (const field of requiredFields) {
			if (!body[field] || typeof body[field] !== 'string' || !body[field].trim()) {
				return json({ message: `Field "${field}" is required.` }, 400);
			}
		}

		const host = import.meta.env.SMTP_HOST;
		const port = Number(import.meta.env.SMTP_PORT || '587');
		const user = import.meta.env.SMTP_USER;
		const pass = import.meta.env.SMTP_PASS;
		const from = import.meta.env.CONTACT_FROM_EMAIL || user;
		const to = import.meta.env.CONTACT_TO_EMAIL || 'hello@circuitclinic.ua';

		if (!host || !port || !user || !pass || !from || !to) {
			return json(
				{
					message:
						'Contact form is not configured yet. Add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL.'
				},
				500
			);
		}

		const transporter = nodemailer.createTransport({
			host,
			port,
			secure: port === 465,
			auth: {
				user,
				pass
			}
		});

		await transporter.sendMail({
			from,
			to,
			subject: `New repair request from ${body.name}`,
			text: [
				`Name: ${body.name}`,
				`Phone: ${body.phone}`,
				`Device: ${body.device}`,
				'',
				'Issue:',
				body.issue
			].join('\n'),
			html: `
				<h2>New repair request</h2>
				<p><strong>Name:</strong> ${escapeHtml(body.name)}</p>
				<p><strong>Phone:</strong> ${escapeHtml(body.phone)}</p>
				<p><strong>Device:</strong> ${escapeHtml(body.device)}</p>
				<p><strong>Issue:</strong></p>
				<p>${escapeHtml(body.issue).replace(/\n/g, '<br />')}</p>
			`
		});

		return json({ message: 'Request sent. The studio will contact you shortly.' }, 200);
	} catch {
		return json(
			{ message: 'Unable to send the request right now. Please call the studio directly.' },
			500
		);
	}
};

function json(payload: Record<string, string>, status: number) {
	return new Response(JSON.stringify(payload), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

function escapeHtml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}
