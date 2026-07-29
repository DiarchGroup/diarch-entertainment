// ponytail: regex email check, not deliverability. Swap for a verification service only if spam becomes a real problem.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** @returns {{ok: true, data: object} | {ok: false, errors: object}} */
export function validate(input) {
  const name = String(input?.name ?? "").trim();
  const email = String(input?.email ?? "").trim();
  const message = String(input?.message ?? "").trim();
  const errors = {};

  if (name.length < 2) errors.name = "Tell us your name.";
  if (name.length > 120) errors.name = "That name is too long.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  if (email.length > 200) errors.email = "That email is too long.";
  if (message.length < 10) errors.message = "A little more detail, please.";
  if (message.length > 5000) errors.message = "Keep it under 5000 characters.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, email, message } };
}
