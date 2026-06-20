'use client';
import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';
import { ArrowUp, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ position: 'relative', borderTop: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
      <div className="absolute inset-0 grid-bg opacity-08" />

      <div
        className="relative z-10 container"
        style={{ paddingBlock: '80px' }}
      >
        {/* Main row */}
        <div
          className="flex flex-col md:flex-row justify-between"
          style={{ gap: '64px', marginBottom: '64px' }}
        >
          {/* Brand */}
          <div style={{ maxWidth: '320px' }}>
            <div className="flex items-center gap-3" style={{ marginBottom: '20px' }}>
              <div
                className="flex items-center justify-center gradient-border"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'rgba(99,102,241,0.15)',
                }}
              >
                <span className="font-black gradient-text text-sm">ON</span>
              </div>
              <span style={{ fontWeight: 700, color: '#f8fafc', fontSize: '15px' }}>{personalInfo.name}</span>
            </div>
            <p style={{ color: 'rgba(248,250,252,0.38)', fontSize: '14px', lineHeight: 1.75, marginBottom: '20px' }}>
              AI &amp; Data Science Student · Software Developer. Building ideas, one line at a time.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
              <span style={{ fontSize: '13px', color: '#34d399' }}>Available for opportunities</span>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3" style={{ gap: '48px' }}>
            <div>
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(248,250,252,0.28)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: '20px',
                }}
              >
                Navigation
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {navLinks.map(l => (
                  <li key={l.href}>
                    <button
                      onClick={() => scrollTo(l.href)}
                      style={{
                        fontSize: '14px',
                        color: 'rgba(248,250,252,0.45)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f8fafc')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(248,250,252,0.45)')}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(248,250,252,0.28)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: '20px',
                }}
              >
                Connect
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'GitHub', href: personalInfo.github },
                  { label: 'LinkedIn', href: personalInfo.linkedin },
                  { label: 'Email', href: `mailto:${personalInfo.email}` },
                ].map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      style={{
                        fontSize: '14px',
                        color: 'rgba(248,250,252,0.45)',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f8fafc')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(248,250,252,0.45)')}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(248,250,252,0.28)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: '20px',
                }}
              >
                Download
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li>
                  <a
                    href={personalInfo.resumeUrl}
                    download="Omraj_Naiknavare_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '14px',
                      color: 'rgba(248,250,252,0.45)',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f8fafc')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(248,250,252,0.45)')}
                  >
                    Resume / CV (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: '32px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <p
            className="flex items-center gap-1.5"
            style={{ fontSize: '13px', color: 'rgba(248,250,252,0.28)' }}
          >
            © {new Date().getFullYear()} {personalInfo.name}. Built with
            <Heart size={12} style={{ color: '#f43f5e' }} fill="#f43f5e" aria-hidden="true" />
            from Pune, India.
          </p>

          <div className="flex items-center" style={{ gap: '16px' }}>
            {[
              { Icon: GithubIcon, href: personalInfo.github, label: 'GitHub' },
              { Icon: LinkedinIcon, href: personalInfo.linkedin, label: 'LinkedIn' },
            ].map(({ Icon, href, label }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{ color: 'rgba(248,250,252,0.28)', transition: 'color 0.2s ease' }}
                whileHover={{ scale: 1.2, y: -2, color: '#f8fafc' }}
              >
                <Icon size={16} aria-hidden="true" />
              </motion.a>
            ))}

            <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }} />

            <motion.button
              onClick={scrollTop}
              className="flex items-center gap-1.5"
              style={{
                padding: '7px 14px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '12px',
                color: 'rgba(248,250,252,0.38)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              whileHover={{ scale: 1.05, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              <ArrowUp size={12} />
              Top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
