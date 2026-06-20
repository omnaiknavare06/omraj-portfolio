'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { achievements, certifications, education } from '@/lib/data';
import { Shield } from 'lucide-react';

export default function Achievements() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 });

  return (
    <section id="achievements" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="aurora">
        <div className="aurora-2" style={{ top: '-5%', left: '15%', opacity: 0.35 }} />
      </div>

      <div className="relative z-10 container" style={{ display: 'flex', flexDirection: 'column', gap: '112px' }}>

        {/* ── Achievements ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            style={{ marginBottom: '56px' }}
          >
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">Achievements</span>
            </div>
            <h2 className="section-heading">
              Milestones & <span className="gradient-text">recognition.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3" style={{ gap: '20px' }}>
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bento-card group"
              >
                <div className="flex items-start justify-between" style={{ marginBottom: '20px' }}>
                  <span style={{ fontSize: '32px' }}>{a.icon}</span>
                  <span className="gradient-text" style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1 }}>{a.value}</span>
                </div>
                <h3 style={{ fontWeight: 700, color: '#f8fafc', fontSize: '15px', marginBottom: '10px' }}>{a.title}</h3>
                <p style={{ color: 'rgba(248,250,252,0.45)', fontSize: '13px', lineHeight: 1.75 }}>{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Certifications ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{ marginBottom: '56px' }}
          >
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">Certifications</span>
            </div>
            <h2 className="section-heading">
              Verified <span className="gradient-text">expertise.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2" style={{ gap: '20px' }}>
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="glass-bright group"
                style={{
                  borderRadius: '20px',
                  padding: '28px 32px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '24px',
                  transition: 'all 0.3s ease',
                }}
                whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.18)' }}
              >
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    background: `${cert.color}12`,
                    border: `1px solid ${cert.color}28`,
                    fontSize: '26px',
                  }}
                >
                  {cert.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-start justify-between gap-2" style={{ marginBottom: '6px' }}>
                    <h3 style={{ fontWeight: 700, color: '#f8fafc', fontSize: '15px', lineHeight: 1.35 }}>{cert.title}</h3>
                    <Shield size={14} style={{ color: cert.color, flexShrink: 0, marginTop: '2px' }} />
                  </div>
                  <p style={{ color: 'rgba(248,250,252,0.5)', fontSize: '13px', marginBottom: '12px' }}>{cert.provider}</p>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: '12px', color: 'rgba(248,250,252,0.3)' }}>{cert.date}</span>
                    <span style={{ fontSize: '11px', fontFamily: 'Space Grotesk, monospace', color: 'rgba(248,250,252,0.2)' }}>
                      {cert.credentialId}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Education ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            style={{ marginBottom: '56px' }}
          >
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">Education</span>
            </div>
            <h2 className="section-heading">
              Where it <span className="gradient-text">all started.</span>
            </h2>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="glass-bright group"
                style={{
                  borderRadius: '24px',
                  padding: 'clamp(28px, 3.5vw, 48px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  transition: 'all 0.3s ease',
                }}
                whileHover={{ y: -5, boxShadow: `0 24px 64px ${edu.color}14`, borderColor: 'rgba(255,255,255,0.18)' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between" style={{ gap: '20px', marginBottom: '28px' }}>
                  <div className="flex items-start" style={{ gap: '20px' }}>
                    <div
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '18px',
                        background: `${edu.color}12`,
                        border: `1px solid ${edu.color}28`,
                        fontSize: '28px',
                      }}
                    >
                      {edu.logo}
                    </div>
                    <div>
                      <h3 style={{ fontWeight: 700, color: '#f8fafc', fontSize: '18px', marginBottom: '6px' }}>{edu.degree}</h3>
                      <p style={{ fontWeight: 600, fontSize: '15px', color: edu.color }}>{edu.institution}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ color: 'rgba(248,250,252,0.4)', fontSize: '14px' }}>{edu.period}</p>
                    <p style={{ color: '#f8fafc', fontWeight: 700, fontSize: '14px', marginTop: '4px' }}>{edu.gpa}</p>
                  </div>
                </div>

                <div className="flex flex-wrap" style={{ gap: '8px' }}>
                  {edu.highlights.map((h, hi) => (
                    <span key={hi} className="tag-chip">{h}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
