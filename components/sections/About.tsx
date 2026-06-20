'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '@/lib/data';
import { MapPin, Mail, Zap, Code2, Brain, Smartphone } from 'lucide-react';

const strengths = [
  {
    icon: Code2,
    title: 'Full-Stack Builder',
    desc: 'From Android apps to web platforms — I build complete, working products end to end.',
  },
  {
    icon: Brain,
    title: 'AI Enthusiast',
    desc: 'Studying AI & Data Science at VIT Pune, applying ML and LLMs to solve real problems.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Developer',
    desc: 'Built Android apps with Java and Firebase, integrating backend APIs and clean UI.',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    desc: 'Completed 3 internships across Android, Web, and Data — always shipping and learning.',
  },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      {/* BG */}
      <div className="absolute inset-0 dot-bg opacity-25" aria-hidden="true" />
      <div className="aurora" aria-hidden="true">
        <div className="aurora-2" style={{ bottom: '-10%', right: '-10%', opacity: 0.45 }} />
      </div>

      <div className="relative z-10 container">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          <div className="section-label-line" />
          <span className="section-label-text">About</span>
        </motion.div>

        <div className="grid lg:grid-cols-2" style={{ gap: '80px', alignItems: 'start' }}>

          {/* Left: text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-heading"
            >
              I build things that{' '}
              <span className="gradient-text">solve problems,</span>
              {' '}ship fast,{' '}
              <span className="gradient-text">and keep improving.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                color: 'rgba(248,250,252,0.55)',
                lineHeight: 1.85,
                fontSize: '16px',
              }}
            >
              <p>
                I&apos;m Omraj — a B.Tech student in Artificial Intelligence &amp; Data Science at
                Vishwakarma Institute of Technology, Pune. I completed my Diploma in IT from Government
                Polytechnic Kolhapur with 91% (First Class with Distinction).
              </p>
              <p>
                I&apos;ve completed three internships — building Android apps at iGAP Technologies,
                developing responsive web interfaces, and managing data extraction pipelines at ForeExcel.
                Each role sharpened my ability to ship real software that matters.
              </p>
              <p>
                Outside academics, I lead projects, participate in hackathons, and explore the intersection
                of AI and software engineering. I believe in learning by building.
              </p>
            </motion.div>

            {/* Quick info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div className="flex items-center gap-3" style={{ fontSize: '14px', color: 'rgba(248,250,252,0.45)' }}>
                <MapPin size={15} className="text-indigo-400 shrink-0" aria-hidden="true" />
                {personalInfo.location}
              </div>
              <div className="flex items-center gap-3" style={{ fontSize: '14px', color: 'rgba(248,250,252,0.45)' }}>
                <Mail size={15} className="text-indigo-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  style={{ color: 'rgba(248,250,252,0.45)', transition: 'color 0.2s ease' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#f8fafc')}
                  onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(248,250,252,0.45)')}
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3" style={{ fontSize: '14px' }}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot shrink-0" aria-hidden="true" />
                <span style={{ color: '#34d399', fontWeight: 500 }}>
                  Open to internships, projects and collaborations
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: strength cards — 2×2 bento */}
          <div className="grid grid-cols-2" style={{ gap: '16px' }}>
            {strengths.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="bento-card group"
              >
                <div
                  className="flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: 'rgba(99,102,241,0.14)',
                    marginBottom: '20px',
                  }}
                >
                  <s.icon size={20} className="text-indigo-400" aria-hidden="true" />
                </div>
                <h3 style={{ fontWeight: 700, color: '#f8fafc', fontSize: '15px', marginBottom: '10px' }}>
                  {s.title}
                </h3>
                <p style={{ color: 'rgba(248,250,252,0.45)', fontSize: '13px', lineHeight: 1.75 }}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Philosophy strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="glass-bright relative overflow-hidden"
          style={{
            marginTop: '80px',
            borderRadius: '28px',
            padding: 'clamp(40px, 5vw, 64px)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="aurora-1" style={{ top: '-50%', right: '-10%', opacity: 0.25 }} aria-hidden="true" />
          <p
            className="relative z-10"
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
              fontWeight: 600,
              color: 'rgba(248,250,252,0.78)',
              lineHeight: 1.7,
              maxWidth: '720px',
            }}
          >
            &ldquo;Good engineering is about{' '}
            <span className="gradient-text font-bold">understanding the problem clearly</span>,
            building something that actually works, and{' '}
            <span className="gradient-text font-bold">never stopping learning</span>.&rdquo;
          </p>
          <p style={{ marginTop: '20px', fontSize: '13px', color: 'rgba(248,250,252,0.28)', position: 'relative', zIndex: 10 }}>
            — My engineering philosophy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
