import { validate } from "./validate";

export async function POST(req) {
  let input;
  try {
    input = await req.json();
  } catch {
    return Response.json({ message: "Malformed request." }, { status: 400 });
  }

  const result = validate(input);
  if (!result.ok) {
    return Response.json({ message: "Check the highlighted fields.", errors: result.errors }, { status: 422 });
  }

  // ponytail: one webhook env var is the whole delivery layer (Slack / Zapier / Resend proxy all accept this).
  // Swap for an email SDK when marketing needs templates or autoresponders.
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    console.log("[contact]", result.data);
    return Response.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(result.data),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (err) {
    console.error("[contact] delivery failed", err, result.data); // logged so a lead is never lost
    return Response.json({ message: "We couldn't send that. Email hello@diarch.network instead." }, { status: 502 });
  }

  return Response.json({ ok: true, delivered: true });
}
