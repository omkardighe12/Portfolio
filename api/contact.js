import nodemailer from 'nodemailer';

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

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || SMTP_USER,
      to: process.env.CONTACT_TO || 'okdighe121@gmail.com',
      replyTo: email,
      subject: 'Portfolio contact form submission',
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    });
    return response.json({ message: 'Message sent.' });
  } catch (error) {
    console.error('Failed to send portfolio contact email:', error);
    return response.status(502).json({ error: 'Unable to send your message right now. Please try again later.' });
  }
}
