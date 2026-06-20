'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '@/lib/data';
import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Loader2, ArrowUpRight, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          to_email: 'omnaiknavare01@gmail.com',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ paddingBlock: 'var(--section-py)' }}
      ref={ref}
    >
      <div className="aurora" aria-hidden="true">
        <div className="aurora-1" style={{ bottom: '-10%', left: '-5%', opacity: 0.45 }} />
        <div className="aurora-3" style={{ top: '-5%', right: '-5%', opacity: 0.28 }} />
      </div>

      <div className="relative z-10 container">

        {/* Large CTA header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '80px', maxWidth: '800px' }}
        >
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Contact</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 900,
              color: '#f8fafc',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              marginBottom: '24px',
            }}
          >
            Let&apos;s build something{' '}
            <span className="gradient-text">together.</span>
          </h2>
          <p
            style={{
              fontSize: 'clamp(16px, 1.5vw, 20px)',
              color: 'rgba(248,250,252,0.45)',
              lineHeight: 1.75,
              maxWidth: '560px',
            }}
          >
            Open to internships, freelance projects, collaborations, and interesting technical conversations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px]" style={{ gap: '32px', alignItems: 'start' }}>

          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-bright"
              style={{
                borderRadius: '28px',
                padding: 'clamp(32px, 4vw, 56px)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
              aria-label="Contact form"
            >
              <div className="grid sm:grid-cols-2" style={{ gap: '16px' }}>
                <div>
                  <label
                    htmlFor="contact-name"
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      color: 'rgba(248,250,252,0.38)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      marginBottom: '10px',
                    }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    className="input-field"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      color: 'rgba(248,250,252,0.38)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      marginBottom: '10px',
                    }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="input-field"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    color: 'rgba(248,250,252,0.38)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '10px',
                  }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  className="input-field"
                  placeholder="Internship opportunity / Project collaboration"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    color: 'rgba(248,250,252,0.38)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '10px',
                  }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="input-field"
                  style={{ resize: 'none' }}
                  rows={6}
                  placeholder="Tell me about the opportunity or project..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '18px 24px',
                  fontSize: '16px',
                  borderRadius: '16px',
                  opacity: status === 'sending' || status === 'success' ? 0.75 : 1,
                  background: status === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : undefined,
                }}
                whileHover={
                  status === 'idle' || status === 'error'
                    ? { scale: 1.02, boxShadow: '0 12px 40px rgba(99,102,241,0.45)' }
                    : {}
                }
                whileTap={status === 'idle' || status === 'error' ? { scale: 0.98 } : {}}
                aria-live="polite"
              >
                {status === 'sending' && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
                {status === 'success' && <CheckCircle2 size={18} aria-hidden="true" />}
                {status === 'error' && <AlertCircle size={18} aria-hidden="true" />}
                {status === 'idle' && <Send size={18} aria-hidden="true" />}
                {status === 'sending'
                  ? 'Sending...'
                  : status === 'success'
                  ? '✓ Message Sent!'
                  : status === 'error'
                  ? 'Failed — Try Again'
                  : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>

          {/* ── Info sidebar ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {/* Availability */}
            <div
              className="glass-bright"
              style={{
                borderRadius: '20px',
                padding: '28px',
                background: 'rgba(16,185,129,0.05)',
                border: '1px solid rgba(16,185,129,0.18)',
              }}
            >
              <div className="flex items-center gap-2.5" style={{ marginBottom: '12px' }}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" aria-hidden="true" />
                <span style={{ color: '#34d399', fontWeight: 600, fontSize: '14px' }}>
                  Open to Opportunities
                </span>
              </div>
              <p style={{ color: 'rgba(248,250,252,0.5)', fontSize: '14px', lineHeight: 1.7 }}>
                Currently open to internships, freelance projects, and collaborations in software development and AI.
              </p>
            </div>

            {/* Contact details */}
            <div
              className="glass-bright"
              style={{
                borderRadius: '20px',
                padding: '28px',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'rgba(99,102,241,0.14)',
                  }}
                  aria-hidden="true"
                >
                  <Mail size={16} className="text-indigo-400" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: '11px',
                      color: 'rgba(248,250,252,0.3)',
                      marginBottom: '4px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    EMAIL
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    style={{
                      fontSize: '13px',
                      color: 'rgba(248,250,252,0.7)',
                      transition: 'color 0.2s',
                      wordBreak: 'break-all',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#f8fafc')}
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(248,250,252,0.7)')
                    }
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'rgba(99,102,241,0.14)',
                  }}
                  aria-hidden="true"
                >
                  <MapPin size={16} className="text-indigo-400" />
                </div>
                <div>
                  <p
                    style={{
                      fontSize: '11px',
                      color: 'rgba(248,250,252,0.3)',
                      marginBottom: '4px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    LOCATION
                  </p>
                  <p style={{ fontSize: '13px', color: 'rgba(248,250,252,0.7)' }}>
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div
              className="glass-bright"
              style={{
                borderRadius: '20px',
                padding: '28px',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(248,250,252,0.3)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '20px',
                }}
              >
                Connect
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  {
                    icon: GithubIcon,
                    label: 'GitHub',
                    handle: '@omnaiknavare',
                    href: personalInfo.github,
                  },
                  {
                    icon: LinkedinIcon,
                    label: 'LinkedIn',
                    handle: 'in/omnaiknavare',
                    href: personalInfo.linkedin,
                  },
                ].map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                    aria-label={`${label}: ${handle}`}
                  >
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        transition: 'all 0.2s ease',
                        flexShrink: 0,
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)';
                        (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.1)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)';
                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                      }}
                    >
                      <span
                        style={{ color: 'rgba(248,250,252,0.5)', transition: 'color 0.2s', display: 'flex' }}
                      >
                        <Icon size={14} aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <p style={{ fontSize: '11px', color: 'rgba(248,250,252,0.3)', marginBottom: '2px' }}>
                        {label}
                      </p>
                      <p style={{ fontSize: '13px', color: 'rgba(248,250,252,0.6)', transition: 'color 0.2s' }}>
                        {handle}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={13}
                      style={{
                        color: 'rgba(248,250,252,0.2)',
                        marginLeft: 'auto',
                        transition: 'all 0.2s ease',
                      }}
                      className="group-hover:text-white/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
