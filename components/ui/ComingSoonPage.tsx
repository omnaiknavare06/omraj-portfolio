'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mail,
  ArrowLeft,
  MessageCircle,
  Layers,
  Lock,
  GitBranch,
} from 'lucide-react';

/* ─── Inline social SVG icons ─────────────── */
function GithubSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function TwitterSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.776-8.873L2.1 2.25h6.988l4.27 5.643 4.886-5.643zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
    </svg>
  );
}

/* ─── Rotating micro-copy ──────────────────── */
const MICROCOPY = [
  'Good code takes time.',
  'Brewing something awesome.',
  'Still pushing commits...',
  'Works on my machine.',
  'One more bug and we\'re done.',
  'Currently negotiating with production.',
  'Developer is probably fixing CSS.',
];

/* ─── Social links ─────────────────────────── */
const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/omnaiknavare06',
    Icon: GithubSvg,
    color: '#f8fafc',
    glow: 'rgba(248,250,252,0.15)',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/omraj-naiknavare-44b7a32b3',
    Icon: LinkedinSvg,
    color: '#0ea5e9',
    glow: 'rgba(14,165,233,0.2)',
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    href: 'https://x.com/Omnaik006',
    Icon: TwitterSvg,
    color: '#a5b4fc',
    glow: 'rgba(165,180,252,0.2)',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:omnaiknavare01@gmail.com',
    Icon: Mail,
    color: '#34d399',
    glow: 'rgba(52,211,153,0.2)',
  },
];

/* ─── Floating orbiting icon ──────────────── */
function FloatingIcon() {
  return (
    <motion.div
      animate={{ y: [0, -16, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}
    >
      {/* Outer glow ring */}
      <div style={{ position: 'relative' }}>
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: '-20px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
            filter: 'blur(12px)',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />
        {/* Icon container */}
        <div
          style={{
            width: '96px',
            height: '96px',
            borderRadius: '28px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.18))',
            border: '1px solid rgba(99,102,241,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 16px 48px rgba(99,102,241,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
            position: 'relative',
            zIndex: 1,
          }}
          aria-hidden="true"
        >
          <Lock size={40} style={{ color: '#a5b4fc' }} />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Social button ───────────────────────── */
function SocialButton({ social, index }: { social: typeof SOCIALS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={social.href}
      target={social.href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + index * 0.08, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label={`Connect on ${social.label}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '14px 22px',
        borderRadius: '16px',
        background: hovered
          ? `rgba(15,23,42,0.85)`
          : 'rgba(15,23,42,0.6)',
        border: `1px solid ${hovered ? social.glow.replace('0.2', '0.5') : 'rgba(255,255,255,0.1)'}`,
        backdropFilter: 'blur(20px)',
        boxShadow: hovered
          ? `0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px ${social.glow}`
          : '0 4px 16px rgba(0,0,0,0.25)',
        color: hovered ? social.color : 'rgba(248,250,252,0.6)',
        fontSize: '14px',
        fontWeight: 600,
        cursor: 'pointer',
        textDecoration: 'none',
        transition: 'color 0.2s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
        minWidth: '140px',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <social.Icon size={16} aria-hidden="true" />
      {social.label}
    </motion.a>
  );
}

/* ─── Main Component ──────────────────────── */
export default function ComingSoonPage() {
  const router = useRouter();
  const [microCopy, setMicroCopy] = useState(MICROCOPY[0]);
  const [copyIndex, setCopyIndex] = useState(0);

  /* Rotate micro-copy every 3.5s */
  useEffect(() => {
    const interval = setInterval(() => {
      setCopyIndex((i) => {
        const next = (i + 1) % MICROCOPY.length;
        setMicroCopy(MICROCOPY[next]);
        return next;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden noise"
      style={{ background: 'var(--background)' }}
    >
      {/* ── Background grid ── */}
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

      {/* ── Aurora blobs ── */}
      <div className="aurora" aria-hidden="true">
        <div className="aurora-1" style={{ top: '5%', left: '-5%', opacity: 0.5 }} />
        <div className="aurora-2" style={{ bottom: '10%', right: '-10%', opacity: 0.3 }} />
        <div className="aurora-3" style={{ top: '40%', left: '40%', opacity: 0.2 }} />
      </div>

      {/* ── Content ── */}
      <div
        className="relative z-10 container"
        style={{
          paddingTop: '100px',
          paddingBottom: '100px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '760px',
        }}
      >
        {/* Back button */}
        <motion.button
          onClick={() => router.push('/')}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            marginBottom: '56px',
            alignSelf: 'flex-start',
            padding: '8px 16px',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(248,250,252,0.45)',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
            transition: 'all 0.2s ease',
          }}
          aria-label="Back to portfolio"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to Portfolio
        </motion.button>

        {/* Floating icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <FloatingIcon />
        </motion.div>

        {/* Breadcrumb path */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '20px',
            padding: '6px 14px',
            borderRadius: '20px',
            background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.2)',
          }}
        >
          <GitBranch size={12} style={{ color: '#818cf8' }} aria-hidden="true" />
          <span style={{ fontSize: '12px', color: '#818cf8', fontFamily: 'Space Grotesk, monospace', fontWeight: 600, letterSpacing: '0.05em' }}>
            private repository
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: '#f8fafc',
            marginBottom: '20px',
          }}
        >
          Repository{' '}
          <span className="gradient-text">Coming Soon</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontSize: 'clamp(15px, 1.4vw, 18px)',
            color: 'rgba(248,250,252,0.5)',
            lineHeight: 1.8,
            maxWidth: '540px',
            marginBottom: '16px',
          }}
        >
          This project is currently being polished, documented, and prepared for public release.
          The source code will be published soon.
        </motion.p>

        {/* Rotating micro-copy */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ marginBottom: '56px', height: '28px', display: 'flex', alignItems: 'center' }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={copyIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              style={{
                fontSize: '13px',
                color: 'rgba(248,250,252,0.28)',
                fontFamily: 'Space Grotesk, monospace',
                fontStyle: 'italic',
              }}
            >
              ✦ {microCopy}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* ── Status cards row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '72px',
          }}
        >
          {[
            { icon: Layers, label: 'In Development', color: '#818cf8', bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)' },
            { icon: GitBranch, label: 'Commits in Progress', color: '#34d399', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)' },
            { icon: Lock, label: 'Private Repo', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
          ].map(({ icon: Icon, label, color, bg, border }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45 + i * 0.07 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 16px',
                borderRadius: '12px',
                background: bg,
                border: `1px solid ${border}`,
                fontSize: '12px',
                fontWeight: 600,
                color,
                fontFamily: 'Space Grotesk, monospace',
              }}
            >
              <Icon size={13} aria-hidden="true" />
              {label}
            </motion.div>
          ))}
        </motion.div>

        {/* ── Connect section ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="glass-bright"
          style={{
            width: '100%',
            borderRadius: '28px',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: 'clamp(32px, 5vw, 56px)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
          }}
        >
          {/* Section label */}
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>
            <div className="section-label-line" />
            <span className="section-label-text">Meanwhile</span>
            <div className="section-label-line" />
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.02em',
              marginBottom: '12px',
            }}
          >
            Let&apos;s{' '}
            <span className="gradient-text">connect.</span>
          </h2>

          <p
            style={{
              fontSize: '14px',
              color: 'rgba(248,250,252,0.45)',
              lineHeight: 1.75,
              maxWidth: '440px',
              margin: '0 auto 36px',
            }}
          >
            The repository is currently private or under preparation for public release.
            Feel free to connect, explore my work, or reach out directly.
          </p>

          {/* Social buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
              marginBottom: '40px',
            }}
          >
            {SOCIALS.map((social, i) => (
              <SocialButton key={social.id} social={social} index={i} />
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '0 0 32px' }} />

          {/* CTA buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '32px' }}>
            <motion.button
              onClick={() => router.push('/')}
              className="btn-primary"
              whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(99,102,241,0.5)' }}
              whileTap={{ scale: 0.97 }}
              style={{ padding: '14px 28px', fontSize: '14px' }}
              aria-label="Go back to portfolio"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Portfolio
            </motion.button>

            <motion.a
              href="mailto:omnaiknavare01@gmail.com"
              className="flex items-center gap-2 glass-bright"
              whileHover={{ scale: 1.03, borderColor: 'rgba(99,102,241,0.4)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 28px',
                borderRadius: '14px',
                fontWeight: 600,
                fontSize: '14px',
                color: 'rgba(248,250,252,0.75)',
                border: '1px solid rgba(255,255,255,0.12)',
                transition: 'all 0.2s ease',
                textDecoration: 'none',
                fontFamily: 'Inter, sans-serif',
              }}
              aria-label="Contact Omraj directly"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Contact Me
            </motion.a>

            <motion.button
              onClick={() => router.push('/#projects')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 28px',
                borderRadius: '14px',
                fontWeight: 600,
                fontSize: '14px',
                color: 'rgba(248,250,252,0.45)',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'Inter, sans-serif',
              }}
              aria-label="View other projects"
            >
              <Layers size={15} aria-hidden="true" />
              View Other Projects
            </motion.button>
          </div>

          {/* Trust line */}
          <p
            style={{
              fontSize: '12px',
              color: 'rgba(248,250,252,0.22)',
              lineHeight: 1.7,
              maxWidth: '420px',
              margin: '0 auto',
              fontFamily: 'Space Grotesk, monospace',
            }}
          >
            Currently pursuing B.Tech in Artificial Intelligence &amp; Data Science at VIT Pune and actively
            building software products, AI solutions, and real-world applications.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
