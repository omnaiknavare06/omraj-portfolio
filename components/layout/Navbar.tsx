'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '@/lib/data';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? '12px 0' : '20px 0',
          transition: 'padding 0.4s ease',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--container-max)',
            marginInline: 'auto',
            paddingInline: 'var(--container-px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Pill wrapper when scrolled */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              ...(scrolled ? {
                background: 'rgba(3,7,18,0.85)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(148,163,184,0.1)',
                borderRadius: '20px',
                padding: '10px 20px',
              } : {}),
              transition: 'all 0.4s ease',
            }}
          >
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <div
                className="flex items-center justify-center gradient-border"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(99,102,241,0.15)',
                }}
              >
                <span className="text-sm font-black gradient-text">ON</span>
              </div>
              <span
                className="hidden sm:block group-hover:text-white transition-colors"
                style={{ fontWeight: 600, color: 'rgba(248,250,252,0.75)', fontSize: '14px' }}
              >
                {personalInfo.name.split(' ')[0]}
                <span style={{ color: 'rgba(248,250,252,0.3)' }}>.dev</span>
              </span>
            </motion.button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center" style={{ gap: '4px' }}>
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="relative font-medium transition-all duration-200"
                  style={{
                    padding: '8px 16px',
                    fontSize: '14px',
                    color: 'rgba(248,250,252,0.5)',
                    borderRadius: '10px',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.color = '#f8fafc';
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.color = 'rgba(248,250,252,0.5)';
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center" style={{ gap: '12px' }}>
              <div
                className="flex items-center gap-2"
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.2)',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#10b981',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                Available
              </div>
              <motion.a
                href={personalInfo.resumeUrl}
                download="Omraj_Naiknavare_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '8px 18px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#fff',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(99,102,241,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                Resume
              </motion.a>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col p-2 rounded-lg"
              style={{ gap: '5px', background: 'transparent', border: 'none', cursor: 'pointer' }}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 9 : 0 }}
                style={{ display: 'block', width: '20px', height: '1.5px', background: '#f8fafc', borderRadius: '2px', transformOrigin: 'center' }}
              />
              <motion.span
                animate={{ opacity: menuOpen ? 0 : 1 }}
                style={{ display: 'block', width: '20px', height: '1.5px', background: '#f8fafc', borderRadius: '2px' }}
              />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -9 : 0 }}
                style={{ display: 'block', width: '20px', height: '1.5px', background: '#f8fafc', borderRadius: '2px', transformOrigin: 'center' }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            style={{
              position: 'fixed',
              top: '76px',
              left: '16px',
              right: '16px',
              zIndex: 40,
              background: 'rgba(3,7,18,0.95)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              borderRadius: '20px',
              padding: '20px',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(item.href)}
                  style={{
                    textAlign: 'left',
                    padding: '13px 16px',
                    color: 'rgba(248,250,252,0.65)',
                    fontSize: '15px',
                    fontWeight: 500,
                    borderRadius: '12px',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  whileHover={{ background: 'rgba(255,255,255,0.06)', color: '#f8fafc' }}
                >
                  {item.label}
                </motion.button>
              ))}
              <div style={{ paddingTop: '12px', marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <a
                  href={personalInfo.resumeUrl}
                  download="Omraj_Naiknavare_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center font-semibold text-white"
                  style={{
                    padding: '13px 16px',
                    borderRadius: '14px',
                    fontSize: '14px',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  }}
                >
                  Download Resume
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
