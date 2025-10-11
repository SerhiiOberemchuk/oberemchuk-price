import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  return new Response(
    JSON.stringify({ message: "Email sent successfully", body }),
    {
      status: 200,
    }
  );
};
