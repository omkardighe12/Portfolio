# Omkar Portfolio

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set your SMTP provider credentials.
3. Start the frontend and email API with `npm run dev`.

## Deploy to Vercel

1. Push the project to a Git provider and import it into Vercel.
2. Keep the framework preset as **Vite**. Vercel uses `npm run build` and `dist`
   as the output directory; the `/api/contact` serverless function is deployed
   from `api/contact.js`.
3. In **Project Settings → Environment Variables**, add the SMTP variables
   below. Set them for **Production** (and Preview/Development if needed).
4. Redeploy after adding or changing environment variables.

### SMTP environment variables

For Gmail, first enable 2-Step Verification on the sending Google account and
create an **App Password** in that account's Google Account security settings.
Use that 16-character app password as `SMTP_PASS`, not your normal Google
password. If Google does not offer App Passwords for the account, use another
SMTP provider's host, port, and credentials instead.

| Variable | Gmail value / purpose |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | Full Gmail address used to send |
| `SMTP_PASS` | The sending account's Google App Password |
| `SMTP_FROM` | Same Gmail address as `SMTP_USER` |
| `CONTACT_TO` | `okdighe121@gmail.com` (where recruiter messages are delivered) |

For local development, copy `.env.example` to `.env` and replace the example
values. In Vercel, add the same names and values in the Environment Variables
settings instead. Do not prefix these variables with `VITE_`, expose them in
frontend code, or commit your `.env` file. `SMTP_FROM` may be omitted to use
`SMTP_USER`; `CONTACT_TO` may be omitted to use the portfolio inbox.

The form sends through the server-side SMTP function and sets the recruiter's
email as the reply-to address.
