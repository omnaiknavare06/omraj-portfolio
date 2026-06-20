'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { testimonials } from '@/lib/data';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => {
      setDir(1);
      setActive(a => (a + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, [inView]);

  const go = (d: number) => {
    setDir(d);
    setActive(a => (a + d + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 grid-bg opacity-15" />

      <div className="relative z-10 container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '72px', textAlign: 'center' }}
        >
          <div className="flex items-center justify-center" style={{ gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
            <span className="section-label-text">Testimonials</span>
            <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg, #8b5cf6, #6366f1)' }} />
          </div>
          <h2 className="section-heading" style={{ textAlign: 'center' }}>
            What people <span className="gradient-text">say about me.</span>
          </h2>
        </motion.div>

        {/* Main testimonial card */}
        <div style={{ maxWidth: '900px', marginInline: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div
              className="glass-bright relative overflow-hidden"
              style={{
                borderRadius: '28px',
                padding: 'clamp(40px, 5vw, 72px)',
                border: '1px solid rgba(255,255,255,0.1)',
                minHeight: '320px',
              }}
            >
              {/* Large quote icon — watermark */}
              <div
                className="absolute"
                style={{
                  top: '32px',
                  right: '40px',
                  opacity: 0.06,
                }}
              >
                <Quote size={80} className="text-indigo-400" />
              </div>

              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={active}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -dir * 48 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Quote */}
                  <p
                    style={{
                      fontSize: 'clamp(1.05rem, 1.75vw, 1.35rem)',
                      color: 'rgba(248,250,252,0.75)',
                      lineHeight: 1.85,
                      marginBottom: '48px',
                      position: 'relative',
                      zIndex: 10,
                      fontWeight: 400,
                    }}
                  >
                    &ldquo;{testimonials[active].text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center" style={{ gap: '20px' }}>
                    <div
                      className="flex items-center justify-center font-bold shrink-0"
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '18px',
                        background: `${testimonials[active].color}25`,
                        border: `1px solid ${testimonials[active].color}38`,
                        fontSize: '18px',
                        color: '#fff',
                      }}
                    >
                      {testimonials[active].avatar}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, color: '#f8fafc', fontSize: '16px', marginBottom: '4px' }}>
                        {testimonials[active].name}
                      </p>
                      <p style={{ fontSize: '13px', color: 'rgba(248,250,252,0.45)' }}>
                        {testimonials[active].role} @ {testimonials[active].company}
                      </p>
                    </div>

                    {/* Star rating */}
                    <div className="ml-auto flex items-center" style={{ gap: '3px' }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: i < 5 ? '#fbbf24' : 'rgba(255,255,255,0.1)' }} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between" style={{ marginTop: '32px' }}>
              {/* Dots */}
              <div className="flex items-center" style={{ gap: '8px' }}>
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDir(i > active ? 1 : -1); setActive(i); }}
                    style={{
                      height: '6px',
                      borderRadius: '3px',
                      transition: 'all 0.25s ease',
                      width: i === active ? '28px' : '6px',
                      background: i === active ? '#6366f1' : 'rgba(255,255,255,0.18)',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>

              {/* Arrow buttons */}
              <div className="flex" style={{ gap: '10px' }}>
                <motion.button
                  onClick={() => go(-1)}
                  className="glass-bright flex items-center justify-center"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(248,250,252,0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  whileHover={{ scale: 1.05, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.2)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft size={18} />
                </motion.button>
                <motion.button
                  onClick={() => go(1)}
                  className="glass-bright flex items-center justify-center"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(248,250,252,0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  whileHover={{ scale: 1.05, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.2)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
