import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'dheerajatal3806@gmail.com';

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending your message...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'Could not send message.');
      }

      setStatus({
        type: 'success',
        text: 'Message sent! I will get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Failed to send. Please email me directly.',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="w-full border-t border-bone/10 bg-obsidian px-5 py-20 text-bone sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="contact-reveal mb-4 inline-block border-l-2 border-crimson bg-crimson-dark/60 px-2.5 py-1 font-mono text-xs tracking-wide text-bone uppercase sm:text-sm">
              05 / CONTACT
            </p>

            <h2 className="contact-reveal m-0 font-display text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              Let&apos;s build something solid together.
            </h2>

            <p className="contact-reveal mt-5 max-w-[48ch] text-sm font-normal leading-relaxed text-zinc-300 sm:text-base lg:text-lg">
              Available for freelance web development, full-stack MERN builds, and
              software engineering roles. Drop a message or reach out directly.
            </p>

            <div className="contact-reveal mt-8 grid grid-cols-1 border-t border-l border-bone/10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-r border-b border-bone/10 p-4 sm:p-5">
                <div>
                  <span className="block font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="mt-1 inline-block font-mono text-xs text-bone no-underline transition-colors hover:text-zinc-300 sm:text-sm"
                  >
                    {EMAIL}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer border border-bone/20 bg-transparent px-3 py-1.5 font-mono text-[11px] tracking-wider text-zinc-200 uppercase transition-colors duration-200 hover:border-crimson hover:bg-crimson-dark/60 hover:text-white"
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-r border-b border-bone/10 p-4 sm:p-5">
                <div>
                  <span className="block font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                    Phone / WhatsApp
                  </span>
                  <a
                    href="tel:+918511500864"
                    className="mt-1 inline-block font-mono text-xs text-bone no-underline transition-colors hover:text-zinc-300 sm:text-sm"
                  >
                    +91 85115 00864
                  </a>
                </div>

                <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                  Surat, IN
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-8">
            <form
              onSubmit={handleSubmit}
              className="contact-reveal flex flex-col gap-5 border border-bone/10 bg-[#0a090b] p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-xs tracking-wider text-zinc-300 uppercase">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full border border-bone/15 bg-obsidian px-3.5 py-3 text-sm text-bone placeholder:text-zinc-500 focus:border-crimson focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-mono text-xs tracking-wider text-zinc-300 uppercase">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full border border-bone/15 bg-obsidian px-3.5 py-3 text-sm text-bone placeholder:text-zinc-500 focus:border-crimson focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-wider text-zinc-300 uppercase">
                  Project / Message
                </span>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about your project, timeline, or role..."
                  className="w-full resize-y border border-bone/15 bg-obsidian px-3.5 py-3 text-sm text-bone placeholder:text-zinc-500 focus:border-crimson focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span
                  aria-live="polite"
                  className={`font-mono text-xs tracking-wide ${
                    status.type === 'error'
                      ? 'text-red-400'
                      : status.type === 'success'
                        ? 'text-emerald-400'
                        : 'text-zinc-400'
                  }`}
                >
                  {status.text || 'Sends directly to dheerajatal3806@gmail.com'}
                </span>

                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="w-full cursor-pointer border border-crimson bg-crimson px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#ece7e1] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-dark hover:bg-crimson-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status.type === 'loading' ? 'Sending...' : 'Send Message ↗'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
