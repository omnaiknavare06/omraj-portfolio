'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { githubStats } from '@/lib/data';
import { Star, GitFork, GitPullRequest, Users, Activity, Code2 } from 'lucide-react';
import { GithubIcon } from '@/components/ui/SocialIcons';

const statCards = [
  { icon: Code2, label: 'Repositories', value: githubStats.repos, color: '#6366f1' },
  { icon: Star, label: 'Stars Earned', value: githubStats.stars.toLocaleString(), color: '#f59e0b' },
  { icon: GitPullRequest, label: 'Pull Requests', value: githubStats.prs, color: '#10b981' },
  { icon: Activity, label: 'Commits (yr)', value: githubStats.commits.toLocaleString(), color: '#06b6d4' },
  { icon: Users, label: 'Followers', value: githubStats.followers.toLocaleString(), color: '#8b5cf6' },
  { icon: GitFork, label: 'Contributions', value: githubStats.contributions.toLocaleString(), color: '#f97316' },
];

function ContributionGrid({ inView }: { inView: boolean }) {
  const weeks = 52;
  const days = 7;
  const grid: number[][] = Array.from({ length: weeks }, () =>
    Array.from({ length: days }, () => {
      const r = Math.random();
      if (r < 0.3) return 0;
      if (r < 0.5) return 1;
      if (r < 0.7) return 2;
      if (r < 0.85) return 3;
      return 4;
    })
  );
  const colors = [
    'rgba(255,255,255,0.05)',
    'rgba(99,102,241,0.22)',
    'rgba(99,102,241,0.42)',
    'rgba(99,102,241,0.65)',
    '#6366f1',
  ];

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max" style={{ gap: '4px' }}>
        {grid.map((week, wi) => (
          <div key={wi} className="flex flex-col" style={{ gap: '4px' }}>
            {week.map((level, di) => (
              <motion.div
                key={di}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '3px',
                  background: colors[level],
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: (wi * 7 + di) * 0.0015, duration: 0.2 }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHub() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 });

  return (
    <section id="github" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 dot-bg opacity-15" />

      <div className="relative z-10 container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ marginBottom: '64px' }}
        >
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">GitHub</span>
          </div>
          <div className="flex items-end justify-between flex-wrap" style={{ gap: '24px' }}>
            <div>
              <h2 className="section-heading">
                Code is my <span className="gradient-text">second language.</span>
              </h2>
              <p className="section-subheading">
                Consistent contributions, meaningful open-source impact.
              </p>
            </div>
            <motion.a
              href="https://github.com"
              target="_blank"
              className="flex items-center gap-2 glass-bright"
              style={{
                padding: '12px 22px',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.12)',
                fontSize: '14px',
                fontWeight: 600,
                color: 'rgba(248,250,252,0.65)',
                transition: 'all 0.2s ease',
              }}
              whileHover={{ scale: 1.04, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.22)' }}
            >
              <GithubIcon size={16} />
              View Profile
            </motion.a>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" style={{ gap: '16px', marginBottom: '24px' }}>
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07 }}
              className="glass-bright group text-center"
              style={{
                borderRadius: '20px',
                padding: '28px 16px',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.3s ease',
              }}
              whileHover={{ y: -5, borderColor: `${stat.color}40`, boxShadow: `0 20px 40px ${stat.color}10` }}
            >
              <div className="flex justify-center" style={{ marginBottom: '12px' }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: '#f8fafc', marginBottom: '4px' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(248,250,252,0.38)', fontWeight: 500 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contribution graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="glass-bright"
          style={{
            borderRadius: '24px',
            padding: 'clamp(28px, 3vw, 48px)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: '32px' }}>
            <h3 style={{ fontWeight: 700, color: '#f8fafc', fontSize: '16px' }}>Contribution Activity</h3>
            <span style={{ fontSize: '12px', color: 'rgba(248,250,252,0.3)', fontFamily: 'Space Grotesk, monospace' }}>
              {githubStats.contributions.toLocaleString()} contributions in the last year
            </span>
          </div>

          <ContributionGrid inView={inView} />

          <div className="flex items-center justify-end" style={{ gap: '6px', marginTop: '20px' }}>
            <span style={{ fontSize: '11px', color: 'rgba(248,250,252,0.3)' }}>Less</span>
            {['rgba(255,255,255,0.05)', 'rgba(99,102,241,0.22)', 'rgba(99,102,241,0.42)', 'rgba(99,102,241,0.65)', '#6366f1'].map((c, i) => (
              <div key={i} style={{ width: '12px', height: '12px', borderRadius: '3px', background: c }} />
            ))}
            <span style={{ fontSize: '11px', color: 'rgba(248,250,252,0.3)' }}>More</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
