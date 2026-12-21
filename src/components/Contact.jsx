import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin } from 'lucide-react';
import Section from './Section';
import { links } from '../data';

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  const send = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus('');

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          website: formData.get('website'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.');
      }

      form.reset();
      setStatus('Thanks! Your message has been sent.');
    } catch (error) {
      setStatus(error.message || 'Unable to send your message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contact" title="Let's connect">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-lg">I'm open to learning opportunities and conversations about data and technology.</p>
          <p className="mt-4 break-all">{links.email}</p>
          <p className="mt-2 flex gap-2"><MapPin size={20} />Pune, Maharashtra, India</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn main" href={'mailto:' + links.email}><Mail size={18} />Email</a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
          </div>
        </div>
        <form onSubmit={send} className="card space-y-4">
          <input className="field" name="name" placeholder="Your name" aria-label="Your name" maxLength="120" required />
          <input className="field" name="email" type="email" placeholder="Your email" aria-label="Your email" maxLength="254" required />
          <textarea className="field" name="message" rows="4" placeholder="Your message" aria-label="Your message" maxLength="5000" required />
          <input className="sr-only" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <button className="btn main" type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </Section>
  );
}
