import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function ContactForm({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | mailto | error
  const [copied, setCopied] = useState(false);

  const hasEndpoint = Boolean(siteConfig.contact.formEndpoint);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (hasEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          setStatus('sent');
          setForm({ name: '', email: '', subject: '', message: '' });
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
      return;
    }

    // Honest working email fallback when no backend form endpoint is configured
    const mailSubject = form.subject.trim()
      ? `${form.subject.trim()} — from ${form.name.trim()}`
      : `Website Inquiry from ${form.name.trim()}`;
    const mailBody = `Hi Bishant,\n\n${form.message.trim()}\n\n—\nName: ${form.name.trim()}\nReply email: ${form.email.trim()}`;
    const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
    window.location.href = mailtoUrl;
    setStatus('mailto');
  };

  return (
    <div className={compact ? '' : 'bg-[#FCFBF8] border border-[#222222]/10 p-6 sm:p-10'}>
      <form onSubmit={handleSubmit} className="space-y-6" noValidate={false}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[11px] uppercase tracking-[0.2em] text-[#565650] mb-2"
            >
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full bg-transparent border-b border-[#222222]/25 py-2.5 text-[15px] text-[#151515] placeholder:text-[#9A9991] focus:border-[#777B64] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-[11px] uppercase tracking-[0.2em] text-[#565650] mb-2"
            >
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-transparent border-b border-[#222222]/25 py-2.5 text-[15px] text-[#151515] placeholder:text-[#9A9991] focus:border-[#777B64] focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#565650] mb-2"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={handleChange}
            placeholder="Opportunity, collaboration, project, or research inquiry"
            className="w-full bg-transparent border-b border-[#222222]/25 py-2.5 text-[15px] text-[#151515] placeholder:text-[#9A9991] focus:border-[#777B64] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[11px] uppercase tracking-[0.2em] text-[#565650] mb-2"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={form.message}
            onChange={handleChange}
            placeholder="Share a brief note about what you have in mind..."
            className="w-full bg-transparent border border-[#222222]/20 p-3.5 text-[15px] text-[#151515] placeholder:text-[#9A9991] focus:border-[#777B64] focus:outline-none transition-colors resize-y"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            id="contact-submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-2.5 bg-[#151515] text-[#F7F6F2] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#2A2A27] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {hasEndpoint ? <Send className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
            <span>
              {status === 'submitting'
                ? 'Sending...'
                : hasEndpoint
                  ? 'Send Message'
                  : 'Compose in Email App'}
            </span>
          </button>

          <button
            type="button"
            id="contact-copy-email"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#565650] hover:text-[#151515] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#777B64]" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy {siteConfig.contact.email}</span>
              </>
            )}
          </button>
        </div>

        {status === 'sent' && (
          <p className="text-sm text-[#5C604C] bg-[#777B64]/10 border border-[#777B64]/25 px-4 py-3">
            Thank you — your message has been sent. I will get back to you soon.
          </p>
        )}

        {status === 'mailto' && (
          <div className="text-sm text-[#565650] bg-[#E9E7E1] border border-[#222222]/10 px-4 py-3 space-y-1">
            <p className="text-[#222222] font-medium">
              Your email client has been opened with your message pre-filled.
            </p>
            <p className="text-xs leading-relaxed">
              Because this site runs purely statically on Cloudflare Pages with no third-party form tracker, messages are sent directly to{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline text-[#151515] inline-flex items-center gap-0.5"
              >
                {siteConfig.contact.email}
                <ArrowUpRight className="w-3 h-3" />
              </a>
              .
            </p>
          </div>
        )}

        {status === 'error' && (
          <p className="text-sm text-[#7A3A2E] bg-[#7A3A2E]/8 border border-[#7A3A2E]/25 px-4 py-3">
            Could not submit right now. Please email me directly at{' '}
            <a href={`mailto:${siteConfig.contact.email}`} className="underline">
              {siteConfig.contact.email}
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
}
