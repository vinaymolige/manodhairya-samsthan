export async function sendEmail(params: {
  to: string;
  subject: string;
  html: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    return { ok: false, skipped: true };
  }

  return {
    ok: true,
    to: params.to,
    subject: params.subject
  };
}
