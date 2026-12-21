import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildContactEmailHtml({ name, email, message, receivedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: Portfolio message from ${name}`)}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Message</title>
</head>
<body style="margin:0;padding:0;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1F2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 4px 16px rgba(16,24,40,0.06);">
          <tr>
            <td style="background-color:#101828;padding:28px 32px;border-bottom:4px solid #647DEB;">
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:rgba(100,125,235,0.2);color:#A78BFA;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;">
                Portfolio Contact
              </span>
              <h1 style="margin:12px 0 4px;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">
                New message from ${safeName}
              </h1>
              <p style="margin:0;font-size:13px;color:#94A3B8;">
                Received on ${escapeHtml(receivedAt)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0 0 8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#64748B;">
                      Sender Details
                    </p>
                    <p style="margin:0 0 6px;font-size:15px;color:#101828;">
                      <strong>Name:</strong> ${safeName}
                    </p>
                    <p style="margin:0;font-size:15px;color:#101828;">
                      <strong>Email:</strong>
                      <a href="mailto:${safeEmail}" style="color:#647DEB;text-decoration:none;font-weight:500;">${safeEmail}</a>
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 10px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#64748B;">
                Message
              </p>
              <div style="padding:18px 20px;background-color:#FFFFFF;border:1px solid #E2E8F0;border-left:4px solid #647DEB;border-radius:8px;font-size:15px;line-height:1.65;color:#1F2937;">
                ${safeMessage}
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:28px;">
                <tr>
                  <td style="border-radius:10px;background-color:#647DEB;">
                    <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">
                      Reply to ${safeName}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;text-align:center;">
              Sent via the contact form on Omkar Dighe's Portfolio
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  const { name, email, message, website } = request.body ?? {};

  if (typeof website === 'string' && website.trim()) {
    return response.json({ message: 'Message received.' });
  }

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message.trim() ||
    name.length > 120 ||
    email.length > 254 ||
    message.length > 5000
  ) {
    return response.status(400).json({ error: 'Please provide a valid name, email, and message.' });
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Contact email unavailable: SMTP_HOST, SMTP_USER, and SMTP_PASS must be configured.');
    return response.status(503).json({ error: 'Email is temporarily unavailable. Please email me directly.' });
  }

  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: smtpPort,
    secure: process.env.SMTP_SECURE === 'true' || smtpPort === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const cleanName = name.trim().replace(/[\r\n]+/g, ' ');
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();
  const receivedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || SMTP_USER,
      to: process.env.CONTACT_TO || 'okdighe121@gmail.com',
      replyTo: cleanEmail,
      subject: `Portfolio Message from ${cleanName}`,
      text: `New Portfolio Contact Message\n\nName: ${cleanName}\nEmail: ${cleanEmail}\nReceived: ${receivedAt}\n\nMessage:\n${cleanMessage}`,
      html: buildContactEmailHtml({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        receivedAt,
      }),
    });
    return response.json({ message: 'Message sent.' });
  } catch (error) {
    console.error('Failed to send portfolio contact email:', error);
    return response.status(502).json({ error: 'Unable to send your message right now. Please try again later.' });
  }
}
