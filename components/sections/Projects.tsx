'use client';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects, personalInfo } from '@/lib/data';
import { ArrowUpRight, Star, Lock } from 'lucide-react';
import { GithubIcon } from '@/components/ui/SocialIcons';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const EMOJI_MAP: Record<number, string> = {
  1: '🌾', 2: '🤖', 3: '🌿', 4: '🏫', 5: '📋',
};

function FeaturedProject({ project, inView }: { project: typeof projects[0]; inView: boolean }) {
  const router = useRouter();

  const handleGithub = (e: React.MouseEvent) => {
    if (!project.github || project.github === '') {
      e.preventDefault();
      router.push('/coming-soon');
    }
  };

  const handleLive = (e: React.MouseEvent) => {
    if (!project.live || project.live === '') {
      e.preventDefault();
      router.push('/coming-soon');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="glass-bright group"
      style={{
        borderRadius: '28px',
        border: '1px solid rgba(255,255,255,0.1)',
        overflow: 'hidden',
        marginBottom: '48px',
        transition: 'all 0.4s ease',
      }}
      whileHover={{ borderColor: 'rgba(99,102,241,0.3)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}
    >
      <div className="grid lg:grid-cols-2" style={{ minHeight: '420px' }}>

        {/* Visual side */}
        <div
          className={`relative bg-gradient-to-br ${project.gradient} overflow-hidden`}
          style={{ minHeight: '280px' }}
        >
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.25)' }} aria-hidden="true" />

          {/* Floating emoji */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <div
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '24px',
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '44px',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
              aria-hidden="true"
            >
              {EMOJI_MAP[project.id] || '🚀'}
            </div>
          </motion.div>

          {/* Badges */}
          <div className="absolute top-6 left-6 flex items-center gap-2">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '20px',
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(12px)',
                fontSize: '12px',
                fontWeight: 600,
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.22)',
              }}
            >
              <Star size={11} fill="white" aria-hidden="true" />
              Featured
            </div>
          </div>

          <div
            className="absolute top-6 right-6"
            style={{
              padding: '5px 12px',
              borderRadius: '12px',
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              fontSize: '12px',
              color: 'rgba(255,255,255,0.7)',
            }}
          >
            {project.category}
          </div>
        </div>

        {/* Content side */}
        <div
          style={{
            padding: 'clamp(32px, 4vw, 56px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <h3
            className="group-hover:text-indigo-300 transition-colors"
            style={{
              fontSize: 'clamp(1.2rem, 2vw, 1.7rem)',
              fontWeight: 800,
              color: '#f8fafc',
              marginBottom: '14px',
              lineHeight: 1.2,
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontSize: '15px',
              color: 'rgba(248,250,252,0.55)',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}
          >
            {project.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap" style={{ gap: '8px', marginBottom: '20px' }}>
            {project.features.map((f) => (
              <span key={f} className="metric-chip">{f}</span>
            ))}
          </div>

          {/* Tech */}
          <div className="flex flex-wrap" style={{ gap: '6px', marginBottom: '32px' }}>
            {project.tech.map((t) => (
              <span key={t} className="tag-chip">{t}</span>
            ))}
          </div>

          {/* Links */}
          <div
            className="flex items-center"
            style={{ gap: '16px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            {/* GitHub — always show, redirect to /coming-soon if empty */}
            <a
              href={project.github || '/coming-soon'}
              target={project.github ? '_blank' : undefined}
              rel={project.github ? 'noopener noreferrer' : undefined}
              onClick={handleGithub}
              className="flex items-center gap-2 transition-all"
              style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(248,250,252,0.5)' }}
              aria-label={project.github ? `View ${project.title} source code on GitHub` : `${project.title} repository coming soon`}
            >
              {project.github ? <GithubIcon size={15} aria-hidden="true" /> : <Lock size={15} aria-hidden="true" />}
              {project.github ? 'Source Code' : 'Private Repo'}
            </a>

            {/* Live Demo — always show, redirect to /coming-soon if empty */}
            <a
              href={project.live || '/coming-soon'}
              target={project.live ? '_blank' : undefined}
              rel={project.live ? 'noopener noreferrer' : undefined}
              onClick={handleLive}
              className="flex items-center gap-2 btn-primary"
              style={{ padding: '10px 20px', fontSize: '13px', opacity: project.live ? 1 : 0.6 }}
              aria-label={project.live ? `View ${project.title} live demo` : `${project.title} demo coming soon`}
            >
              {project.live ? 'Live Demo' : 'Coming Soon'}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: typeof projects[0];
  index: number;
  inView: boolean;
}) {
  const router = useRouter();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  const handleGithub = (e: React.MouseEvent) => {
    if (!project.github || project.github === '') {
      e.preventDefault();
      router.push('/coming-soon');
    }
  };

  const handleLive = (e: React.MouseEvent) => {
    if (!project.live || project.live === '') {
      e.preventDefault();
      router.push('/coming-soon');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        className="glass-bright group cursor-pointer"
        whileHover={{
          boxShadow: '0 32px 64px rgba(0,0,0,0.45)',
          borderColor: 'rgba(255,255,255,0.18)',
        }}
      >
        {/* Gradient header */}
        <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.2)' }} aria-hidden="true" />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.4 }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '18px',
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
              aria-hidden="true"
            >
              {EMOJI_MAP[project.id] || '🚀'}
            </div>
          </motion.div>

          <div
            className="absolute top-4 right-4"
            style={{
              padding: '4px 10px',
              borderRadius: '10px',
              background: 'rgba(0,0,0,0.38)',
              backdropFilter: 'blur(8px)',
              fontSize: '11px',
              color: 'rgba(255,255,255,0.65)',
            }}
          >
            {project.category}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '24px 24px 20px', transform: 'translateZ(20px)' }}>
          <h3
            className="group-hover:text-indigo-300 transition-colors"
            style={{ fontWeight: 700, color: '#f8fafc', fontSize: '16px', marginBottom: '9px', lineHeight: 1.3 }}
          >
            {project.title}
          </h3>

          <p
            style={{
              color: 'rgba(248,250,252,0.48)',
              fontSize: '13px',
              lineHeight: 1.75,
              marginBottom: '16px',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {project.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap" style={{ gap: '6px', marginBottom: '14px' }}>
            {project.features.slice(0, 3).map((f) => (
              <span key={f} className="metric-chip" style={{ fontSize: '11px' }}>{f}</span>
            ))}
            {project.features.length > 3 && (
              <span className="metric-chip" style={{ fontSize: '11px' }}>+{project.features.length - 3} more</span>
            )}
          </div>

          {/* Tech */}
          <div className="flex flex-wrap" style={{ gap: '5px', marginBottom: '20px' }}>
            {project.tech.map((t) => (
              <span key={t} className="tag-chip">{t}</span>
            ))}
          </div>

          {/* Links — always visible, redirect to /coming-soon if empty */}
          <div
            className="flex items-center"
            style={{ gap: '12px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            <a
              href={project.github || '/coming-soon'}
              target={project.github ? '_blank' : undefined}
              rel={project.github ? 'noopener noreferrer' : undefined}
              onClick={handleGithub}
              className="flex items-center gap-1.5 transition-colors"
              style={{ fontSize: '12px', color: 'rgba(248,250,252,0.45)' }}
              aria-label={project.github ? `View ${project.title} on GitHub` : `${project.title} source code coming soon`}
            >
              {project.github ? <GithubIcon size={12} aria-hidden="true" /> : <Lock size={12} aria-hidden="true" />}
              {project.github ? 'Code' : 'Private'}
            </a>

            <a
              href={project.live || '/coming-soon'}
              target={project.live ? '_blank' : undefined}
              rel={project.live ? 'noopener noreferrer' : undefined}
              onClick={handleLive}
              className="flex items-center gap-1 ml-auto transition-colors"
              style={{ fontSize: '12px', color: project.live ? 'rgba(248,250,252,0.45)' : 'rgba(248,250,252,0.25)' }}
              aria-label={project.live ? `View ${project.title} live demo` : `${project.title} live demo coming soon`}
            >
              {project.live ? 'Live' : 'Soon'} <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 });
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Mobile / Full-Stack', 'AI / Python', 'Web / Analytics', 'Web / Full-Stack', 'Mobile / Android'];
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const featured = filter === 'All' ? filtered.find((p) => p.featured) : undefined;
  const gridProjects = filter === 'All' ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="aurora" aria-hidden="true">
        <div className="aurora-1" style={{ top: '15%', left: '-8%', opacity: 0.55 }} />
        <div className="aurora-3" style={{ bottom: '5%', right: '0%', opacity: 0.35 }} />
      </div>

      <div className="relative z-10 container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '56px' }}
        >
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Projects</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between" style={{ gap: '24px' }}>
            <div>
              <h2 className="section-heading">
                Work that <span className="gradient-text">speaks for itself.</span>
              </h2>
              <p className="section-subheading">
                A selection of projects I&apos;ve built — from mobile apps to AI-powered platforms and web systems.
              </p>
            </div>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors shrink-0"
              style={{ fontSize: '14px', color: 'rgba(248,250,252,0.45)', fontWeight: 500 }}
              aria-label="View all projects on GitHub"
            >
              View All on GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap"
          style={{ gap: '8px', marginBottom: '56px' }}
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              style={{
                padding: '8px 16px',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                ...(filter === cat
                  ? {
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      color: '#fff',
                      border: '1px solid transparent',
                    }
                  : {
                      background: 'rgba(15,23,42,0.6)',
                      color: 'rgba(248,250,252,0.42)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }),
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Featured project */}
        {featured && <FeaturedProject project={featured} inView={inView} />}

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3" style={{ gap: '24px' }}>
          {gridProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}


