/**
 * Cloudflare Pages Function — POST /api/inquiry
 * Receives the website inquiry forms and delivers them by email (Resend)
 * or to a webhook. Configure via Cloudflare Pages environment variables:
 *   RESEND_API_KEY   Resend API key (recommended)
 *   INQUIRY_TO       destination inbox (default: info@sdposeidon.com)
 *   INQUIRY_FROM     verified sender (default: onboarding@resend.dev)
 *   INQUIRY_WEBHOOK  optional fallback/extra JSON webhook
 */

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const isEmail = (value) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);

export async function onRequestPost({ request, env }) {
  let data = {};
  try {
    const type = request.headers.get('content-type') || '';
    if (type.includes('application/json')) {
      data = await request.json();
    } else {
      const form = await request.formData();
      for (const [key, value] of form.entries()) data[key] = typeof value === 'string' ? value : '';
    }
  } catch {
    return json({ ok: false, message: 'Invalid submission.' }, 400);
  }

  // Honeypot: pretend success so bots do not learn anything.
  if (data.company) return json({ ok: true, message: 'Thank you — your message is on its way.' });

  const name = String(data.name || '').trim().slice(0, 200);
  const email = String(data.email || '').trim().slice(0, 200);
  const phone = String(data.phone || '').trim().slice(0, 100);
  const message = String(data.message || '').trim().slice(0, 5000);

  if (!name || !email || !message || !isEmail(email)) {
    return json({ ok: false, message: 'Please fill in your name, a valid email address and your message.' }, 400);
  }

  const subject = `Website inquiry from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '-'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const to = env.INQUIRY_TO || 'info@sdposeidon.com';
  const from = env.INQUIRY_FROM || 'Poseidon Website <onboarding@resend.dev>';
  let delivered = false;

  if (env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${env.RESEND_API_KEY}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({ from, to: [to], reply_to: email, subject, text }),
      });
      delivered = res.ok;
      if (!res.ok) console.error('Resend error', res.status, await res.text());
    } catch (error) {
      console.error('Resend request failed', error);
    }
  }

  if (env.INQUIRY_WEBHOOK) {
    try {
      const res = await fetch(env.INQUIRY_WEBHOOK, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message, subject }),
      });
      if (res.ok) delivered = true;
    } catch (error) {
      console.error('Webhook request failed', error);
    }
  }

  if (!delivered) {
    return json(
      { ok: false, message: 'The form service is not configured yet. Please email info@sdposeidon.com directly.' },
      503
    );
  }

  return json({ ok: true, message: 'Thank you — your message is on its way. We will reply within 12 hours.' });
}

export async function onRequestGet() {
  return json({ ok: false, message: 'Method not allowed.' }, 405);
}
