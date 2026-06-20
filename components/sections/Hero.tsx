'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { personalInfo, stats } from '@/lib/data';
import { ArrowDown, Download, Sparkles, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';

const TAGLINES = personalInfo.taglines;

/** Hook: returns window width, SSR-safe */
function useWindowWidth() {
  const [width, setWidth] = useState(1280); // default to desktop to show content immediately
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update(); // immediately correct on client
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return width;
}

/** Animated count-up hook */
function useCountUp(target: string, suffix: string, duration = 1800) {
  const [display, setDisplay] = useState('0');
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const animate = useCallback(() => {
    const isFloat = target.includes('.');
    const numeric = parseFloat(target);
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = numeric * eased;
      setDisplay(isFloat ? current.toFixed(2) : Math.floor(current).toString());
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !triggered) { setTriggered(true); animate(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate, triggered]);

  return { display: display + suffix, ref };
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { display, ref } = useCountUp(stat.value, stat.suffix);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + index * 0.1 }}
      className="glass-bright"
      style={{
        borderRadius: '20px',
        padding: '28px 24px',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '150px',
      }}
      whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(99,102,241,0.12)', borderColor: 'rgba(99,102,241,0.3)' }}
    >
      <div>
        <div className="gradient-text" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, lineHeight: 1, marginBottom: '8px', fontVariantNumeric: 'tabular-nums' }}>
          {display}
        </div>
        <div style={{ fontSize: '15px', color: 'rgba(248,250,252,0.85)', fontWeight: 700, marginTop: '6px' }}>
          {stat.label}
        </div>
      </div>
      <p style={{ fontSize: '12px', color: 'rgba(248,250,252,0.42)', lineHeight: 1.65, marginTop: '12px' }}>
        {stat.description}
      </p>
    </motion.div>
  );
}

/* ─── Profile Card ─────────────────────────────── */
function ProfileCard({ cardX, cardY }: { cardX: ReturnType<typeof useSpring>; cardY: ReturnType<typeof useSpring> }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ x: cardX, y: cardY, position: 'relative', width: '100%' }}
      aria-label="Profile photo of Omraj Naiknavare"
    >
      {/* Glow ring */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.04, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: '-20px', borderRadius: '48px',
          background: 'radial-gradient(ellipse at 60% 40%, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.10) 50%, transparent 70%)',
          filter: 'blur(18px)', pointerEvents: 'none',
        }}
      />
      {/* Card */}
      <motion.div
        className="glass-bright"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ y: -6, boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.22)' }}
        style={{
          position: 'relative', zIndex: 1,
          borderRadius: '28px',
          border: '1px solid rgba(255,255,255,0.12)',
          overflow: 'hidden',
          boxShadow: '0 32px 64px rgba(0,0,0,0.45), 0 0 0 1px rgba(99,102,241,0.1)',
          transition: 'box-shadow 0.4s ease',
          width: '100%',
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', width: '100%', height: '420px' }}>
          <Image
            src="/profile.png"
            alt="Omraj Pravin Naiknavare — AI & Data Science Engineer"
            fill priority
            sizes="(max-width: 768px) 88vw, 360px"
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
            draggable={false}
          />
          {/* Bottom fade */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, transparent 55%, rgba(10,10,30,0.92) 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
        {/* Info panel */}
        <div style={{ background: 'rgba(13,13,30,0.92)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderTop: '1px solid rgba(99,102,241,0.15)', padding: '18px 22px 20px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.01em', margin: '0 0 3px' }}>
            Omraj Pravin Naiknavare
          </h2>
          <p style={{ fontSize: '12px', color: 'rgba(248,250,252,0.45)', fontFamily: 'Space Grotesk, monospace', fontWeight: 500, margin: '0 0 12px' }}>
            AI &amp; Data Science Engineer
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={11} style={{ color: 'rgba(248,250,252,0.3)' }} aria-hidden="true" />
              <span style={{ fontSize: '11px', color: 'rgba(248,250,252,0.35)' }}>Pune, Maharashtra</span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '20px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.22)' }}>
              <span className="pulse-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', display: 'block' }} aria-hidden="true" />
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#34d399' }}>Available</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Hero ────────────────────────────────── */
export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const windowWidth = useWindowWidth();

  // Breakpoints — JS-driven, 100% reliable
  const isDesktop = windowWidth >= 1024; // two-column
  const isMobile  = windowWidth > 0 && windowWidth < 640; // smallest

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  // Typewriter
  useEffect(() => {
    const current = TAGLINES[taglineIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && displayText === '') {
      timeout = setTimeout(() => { setIsDeleting(false); setTaglineIndex((i) => (i + 1) % TAGLINES.length); }, 0);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(isDeleting ? current.slice(0, displayText.length - 1) : current.slice(0, displayText.length + 1));
      }, isDeleting ? 35 : 65);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, taglineIndex]);

  // Parallax springs
  const springCfg = { stiffness: 80, damping: 20, mass: 0.8 };
  const cardX = useSpring(useTransform(mouseX, [-600, 600], [-8, 8]), springCfg);
  const cardY = useSpring(useTransform(mouseY, [-400, 400], [-6, 6]), springCfg);

  /* Left content column — same on all screen sizes */
  const leftContent = (
    <div
      className="flex flex-col items-start"
      style={{ gap: isMobile ? '28px' : '36px', minWidth: 0 }}
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-bright"
        style={{ border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <Sparkles size={13} className="text-indigo-400" aria-hidden="true" />
        <span style={{ fontSize: '13px', color: 'rgba(248,250,252,0.55)', fontWeight: 500 }}>
          Android · Web · AI &amp; Data Science
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot ml-1" aria-hidden="true" />
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 style={{
          fontSize: isMobile ? 'clamp(2.6rem,12vw,3.5rem)' : 'clamp(3rem, 7vw, 7rem)',
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: '-0.03em',
        }}>
          <span className="block" style={{ color: 'rgba(248,250,252,0.92)' }}>Building ideas,</span>
          <span className="block gradient-text">one line</span>
          <span className="block" style={{ color: 'rgba(248,250,252,0.92)' }}>at a time.</span>
        </h1>
      </motion.div>

      {/* Typewriter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex items-center gap-2"
      >
        <span style={{ fontSize: '18px', color: 'rgba(248,250,252,0.25)', fontFamily: 'Space Grotesk, monospace' }} aria-hidden="true">→</span>
        <p
          style={{ fontSize: 'clamp(14px, 1.4vw, 18px)', color: 'rgba(248,250,252,0.55)', fontFamily: 'Space Grotesk, monospace', fontWeight: 400 }}
          aria-live="polite"
        >
          {displayText}<span className="typing-cursor" aria-hidden="true" />
        </p>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{ fontSize: 'clamp(14px, 1.2vw, 17px)', color: 'rgba(248,250,252,0.45)', maxWidth: '520px', lineHeight: 1.8 }}
      >
        {personalInfo.bio}
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex flex-wrap items-center"
        style={{ gap: '12px' }}
      >
        <motion.button
          onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-primary"
          whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(99,102,241,0.5)' }}
          whileTap={{ scale: 0.97 }}
          aria-label="View my projects"
        >
          View My Work <ArrowDown size={16} aria-hidden="true" />
        </motion.button>

        <motion.a
          href={personalInfo.resumeUrl}
          download="Omraj_Naiknavare_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 glass-bright"
          style={{ padding: '13px 24px', borderRadius: '14px', fontWeight: 600, fontSize: '14px', color: 'rgba(248,250,252,0.75)', border: '1px solid rgba(255,255,255,0.12)', transition: 'all 0.2s ease', textDecoration: 'none' }}
          whileHover={{ scale: 1.03, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.22)' }}
          whileTap={{ scale: 0.97 }}
          aria-label="Download Resume"
        >
          <Download size={15} aria-hidden="true" /> Resume
        </motion.a>
      </motion.div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="flex items-center"
        style={{ gap: '10px' }}
      >
        {[
          { icon: GithubIcon, href: personalInfo.github, label: 'GitHub profile' },
          { icon: LinkedinIcon, href: personalInfo.linkedin, label: 'LinkedIn profile' },
        ].map(({ icon: Icon, href, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex items-center justify-center glass-bright"
            style={{ width: '42px', height: '42px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(248,250,252,0.45)', transition: 'all 0.2s ease' }}
            whileHover={{ scale: 1.1, y: -3, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.22)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon size={17} aria-hidden="true" />
          </motion.a>
        ))}
        <div style={{ width: '1px', height: '22px', background: 'rgba(255,255,255,0.1)', marginInline: '4px' }} aria-hidden="true" />
        <span style={{ fontSize: '13px', color: 'rgba(248,250,252,0.25)' }}>{personalInfo.location}</span>
      </motion.div>
    </div>
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />

      {/* Aurora blobs */}
      <div className="aurora" aria-hidden="true">
        <div className="aurora-1" style={{ top: '5%', left: '0%' }} />
        <div className="aurora-2" style={{ top: '25%', right: '-15%' }} />
        <div className="aurora-3" style={{ bottom: '5%', left: '25%' }} />
      </div>

      {/* Floating orb */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        aria-hidden="true"
        style={{ width: '480px', height: '480px', background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)', top: '10%', left: '55%', filter: 'blur(60px)' }}
        animate={{ x: [0, 50, 0], y: [0, -40, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        className="relative z-10 container"
        style={{ paddingTop: '110px', paddingBottom: '80px' }}
      >

        {/* ═══════════════════════════════════════════════════
            LAYOUT: JS-driven breakpoints — no CSS conflicts
            • Desktop  (≥1024px): side-by-side grid
            • Tablet / Mobile (<1024px): single column stack
            ═══════════════════════════════════════════════════ */}

        {isDesktop ? (
          /* ── DESKTOP: two-column ── */
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 340px',
            alignItems: 'start',
            gap: '64px',
          }}>
            {leftContent}
            <ProfileCard cardX={cardX} cardY={cardY} />
          </div>
        ) : (
          /* ── MOBILE / TABLET: single column ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '40px' : '48px' }}>
            {leftContent}
            {/* Card — centered on mobile, left-aligned on tablet */}
            <div style={{
              width: isMobile ? '88%' : '360px',
              maxWidth: '400px',
              margin: isMobile ? '0 auto' : '0',
            }}>
              <ProfileCard cardX={cardX} cardY={cardY} />
            </div>
          </div>
        )}

        {/* ── Stats — always full width ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
            gap: isMobile ? '12px' : '16px',
            marginTop: isMobile ? '60px' : '80px',
          }}
          aria-label="Key achievements"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        style={{ gap: '8px' }}
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ width: '22px', height: '36px', borderRadius: '11px', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '6px' }}
        >
          <div style={{ width: '4px', height: '8px', borderRadius: '2px', background: 'rgba(255,255,255,0.35)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
