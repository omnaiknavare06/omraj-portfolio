'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '@/lib/data';
import { useState } from 'react';

const categoryColors: Record<string, string> = {
  'Programming': '#6366f1',
  'Frontend': '#06b6d4',
  'Backend': '#10b981',
  'Databases': '#f59e0b',
  'AI & Data Science': '#8b5cf6',
  'Mobile': '#f43f5e',
  'Tools': '#64748b',
};

function SkillBar({
  name,
  level,
  icon,
  color,
  delay,
  inView,
}: {
  name: string;
  level: number;
  icon: string;
  color: string;
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-center justify-between" style={{ marginBottom: '10px' }}>
        <div className="flex items-center gap-2.5">
          <span style={{ fontSize: '16px' }} aria-hidden="true">{icon}</span>
          <span
            className="group-hover:text-white transition-colors"
            style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(248,250,252,0.7)' }}
          >
            {name}
          </span>
        </div>
        <span
          style={{
            fontSize: '12px',
            fontFamily: 'Space Grotesk, monospace',
            color: 'rgba(248,250,252,0.3)',
          }}
          aria-label={`${level}% proficiency`}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: '5px',
          borderRadius: '3px',
          background: 'rgba(255,255,255,0.06)',
          overflow: 'hidden',
        }}
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${name} proficiency`}
      >
        <motion.div
          style={{
            height: '100%',
            borderRadius: '3px',
            background: `linear-gradient(90deg, ${color}, ${color}90)`,
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 });
  const categories = Object.keys(skills);
  const [active, setActive] = useState(categories[0]);
  const color = categoryColors[active] || '#6366f1';

  // Deduplicate by name — some skills appear in multiple categories (e.g. JavaScript, PHP, Firebase)
  const allSkills = Array.from(
    new Map(Object.values(skills).flat().map((s) => [s.name, s])).values()
  );
  const activeSkills = (skills as Record<string, { name: string; level: number; icon: string }[]>)[active] ?? [];

  return (
    <section id="skills" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 dot-bg opacity-15" aria-hidden="true" />

      <div className="relative z-10 container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '72px' }}
        >
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Skills</span>
          </div>
          <h2 className="section-heading">
            My <span className="gradient-text">technical arsenal.</span>
          </h2>
          <p className="section-subheading">
            A growing toolkit spanning mobile development, web engineering, AI research, and data analytics.
          </p>
        </motion.div>

        {/* Bento grid layout */}
        <div className="grid lg:grid-cols-[280px_1fr]" style={{ gap: '24px', marginBottom: '40px' }}>

          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-row lg:flex-col overflow-x-auto pb-2 lg:pb-0"
            style={{ gap: '8px' }}
            role="tablist"
            aria-label="Skill categories"
          >
            {categories.map((cat) => {
              const c = categoryColors[cat] || '#6366f1';
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(cat)}
                  className="flex items-center gap-3 text-left shrink-0 transition-all duration-200"
                  style={{
                    padding: '12px 16px',
                    borderRadius: '16px',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    ...(isActive
                      ? { background: `${c}18`, border: `1px solid ${c}35`, color: '#f8fafc' }
                      : {
                          background: 'rgba(15,23,42,0.5)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: 'rgba(248,250,252,0.42)',
                        }),
                  }}
                >
                  {isActive && (
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: c,
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </motion.div>

          {/* Skills panel */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="glass-bright"
            style={{
              borderRadius: '24px',
              padding: 'clamp(24px, 3vw, 44px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
            role="tabpanel"
            aria-label={`${active} skills`}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc' }}>{active}</h3>
              <div
                style={{
                  padding: '4px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontFamily: 'Space Grotesk, monospace',
                  fontWeight: 500,
                  background: `${color}12`,
                  color,
                  border: `1px solid ${color}25`,
                }}
              >
                {activeSkills.length} skills
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {activeSkills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  color={color}
                  delay={i * 0.08}
                  inView={inView}
                />
              ))}
            </div>

            {/* Proficiency legend */}
            <div
              className="flex flex-wrap"
              style={{
                marginTop: '36px',
                paddingTop: '24px',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                gap: '16px',
              }}
            >
              {[
                { label: 'Strong', range: '80–100%', color: '#10b981' },
                { label: 'Proficient', range: '70–79%', color: '#6366f1' },
                { label: 'Growing', range: '60–69%', color: '#f59e0b' },
              ].map((l) => (
                <div
                  key={l.label}
                  className="flex items-center gap-2"
                  style={{ fontSize: '12px', color: 'rgba(248,250,252,0.38)' }}
                >
                  <div
                    style={{ width: '8px', height: '8px', borderRadius: '50%', background: l.color }}
                    aria-hidden="true"
                  />
                  {l.label} ({l.range})
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="glass-bright"
          style={{
            borderRadius: '24px',
            padding: 'clamp(28px, 3vw, 48px)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <p
            style={{
              fontSize: '11px',
              color: 'rgba(248,250,252,0.28)',
              fontFamily: 'Space Grotesk, monospace',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontWeight: 600,
              marginBottom: '28px',
            }}
          >
            Full Tech Stack
          </p>
          <div className="flex flex-wrap" style={{ gap: '10px' }}>
            {allSkills.map((skill) => (
              <motion.span
                key={`${skill.name}-cloud`}
                className="flex items-center gap-1.5 cursor-default"
                style={{
                  padding: '7px 14px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'rgba(248,250,252,0.6)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.03)',
                  transition: 'all 0.2s ease',
                }}
                whileHover={{
                  scale: 1.06,
                  y: -3,
                  background: 'rgba(99,102,241,0.1)',
                  borderColor: 'rgba(99,102,241,0.35)',
                  color: '#f8fafc',
                }}
              >
                <span aria-hidden="true">{skill.icon}</span>
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
