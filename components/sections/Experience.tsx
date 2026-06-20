'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experiences } from '@/lib/data';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section id="experience" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 grid-bg opacity-15" aria-hidden="true" />

      <div className="relative z-10 container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '72px' }}
        >
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Experience</span>
          </div>
          <h2 className="section-heading">
            Where I&apos;ve <span className="gradient-text">grown my craft.</span>
          </h2>
          <p className="section-subheading">
            From Android development to web engineering and data analytics — each internship sharpened my skills.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute hidden sm:block"
            aria-hidden="true"
            style={{
              left: '28px',
              top: '28px',
              bottom: '28px',
              width: '1px',
              background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.25), transparent)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {experiences.map((exp, i) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot / logo */}
                <div
                  className="absolute left-0 top-8 hidden sm:flex items-center justify-center text-2xl"
                  aria-hidden="true"
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: `${exp.color}18`,
                    border: `1px solid ${exp.color}35`,
                    flexShrink: 0,
                  }}
                >
                  {exp.logo}
                </div>

                {/* Card */}
                <motion.div
                  className="glass-bright group"
                  style={{
                    borderRadius: '24px',
                    padding: 'clamp(24px, 3.5vw, 44px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    y: -5,
                    boxShadow: `0 24px 64px ${exp.color}18`,
                    borderColor: 'rgba(255,255,255,0.18)',
                  }}
                >
                  {/* Header row */}
                  <div
                    className="flex flex-col sm:flex-row sm:items-start justify-between"
                    style={{ gap: '16px', marginBottom: '24px' }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="flex items-center gap-3" style={{ marginBottom: '8px', flexWrap: 'wrap' }}>
                        <span className="sm:hidden text-2xl" aria-hidden="true">{exp.logo}</span>
                        <h3
                          style={{
                            fontSize: 'clamp(0.95rem, 1.4vw, 1.2rem)',
                            fontWeight: 700,
                            color: '#f8fafc',
                            lineHeight: 1.3,
                          }}
                        >
                          {exp.role}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center" style={{ gap: '8px' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px', color: exp.color }}>
                          {exp.company}
                        </span>
                        <span
                          style={{
                            padding: '2px 9px',
                            borderRadius: '20px',
                            fontSize: '11px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            color: 'rgba(248,250,252,0.4)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '5px',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5"
                        style={{ fontSize: '12px', color: 'rgba(248,250,252,0.4)' }}
                      >
                        <Calendar size={11} aria-hidden="true" />
                        <span>{exp.period}</span>
                      </div>
                      <div
                        className="flex items-center gap-1.5"
                        style={{ fontSize: '12px', color: 'rgba(248,250,252,0.3)' }}
                      >
                        <MapPin size={11} aria-hidden="true" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      color: 'rgba(248,250,252,0.55)',
                      fontSize: '14px',
                      lineHeight: 1.8,
                      marginBottom: '24px',
                    }}
                  >
                    {exp.description}
                  </p>

                  {/* Responsibilities */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '24px' }}>
                    {exp.achievements.map((a, ai) => (
                      <motion.div
                        key={ai}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.15 + ai * 0.06 + 0.3 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={14}
                          className="shrink-0"
                          style={{ color: exp.color, marginTop: '3px' }}
                          aria-hidden="true"
                        />
                        <span style={{ fontSize: '13px', color: 'rgba(248,250,252,0.6)', lineHeight: 1.65 }}>
                          {a}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap" style={{ gap: '8px' }}>
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: '4px 12px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontFamily: 'Space Grotesk, monospace',
                          fontWeight: 500,
                          background: `${exp.color}12`,
                          color: exp.color,
                          border: `1px solid ${exp.color}28`,
                          letterSpacing: '0.01em',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
