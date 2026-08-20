import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiGithub, 
  FiExternalLink, 
  FiFolder,
  FiCalendar
} from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

// Module-level fallback authentic repositories from Gulshan Saini's GitHub
const FALLBACK_REPOS = [
  {
    id: 1,
    name: 'library-management-system',
    description: 'Full-stack Library Management System with React + Spring Boot & relational database.',
    language: 'JavaScript',
    html_url: 'https://github.com/gulshansaini22/library-management-system',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-04-27T18:44:06Z',
  },
  {
    id: 2,
    name: 'placement-tracker-system',
    description: 'Student placement drive and application tracking utility for campus recruitment.',
    language: 'JavaScript',
    html_url: 'https://github.com/gulshansaini22/placement-tracker-system',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-06-04T05:05:44Z',
  },
  {
    id: 3,
    name: 'gulshan-portfolio',
    description: 'Modern developer portfolio crafted with React, Tailwind CSS, and interactive 3D physics.',
    language: 'JavaScript',
    html_url: 'https://github.com/gulshansaini22/gulshan-portfolio',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-03-10T12:42:30Z',
  },
  {
    id: 4,
    name: 'Landing-page',
    description: 'Responsive frontend landing page with modern layout principles and CSS styling.',
    language: 'HTML',
    html_url: 'https://github.com/gulshansaini22/Landing-page',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-06-10T15:31:58Z',
  },
];

export default function GithubSection() {
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch(`https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6`)
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API response not ok');
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          if (Array.isArray(data) && data.length > 0) {
            const filtered = data.filter((r) => r.name !== 'demo-repo' && r.name !== personalInfo.githubUsername);
            setRepos(filtered.length > 0 ? filtered.slice(0, 4) : FALLBACK_REPOS);
          } else {
            setRepos(FALLBACK_REPOS);
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setRepos(FALLBACK_REPOS);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const getLangColor = (lang) => {
    switch (lang) {
      case 'JavaScript': return '#f7df1e';
      case 'Java': return '#f89820';
      case 'Python': return '#3776ab';
      case 'HTML': return '#e34f26';
      case 'CSS': return '#1572b6';
      case 'C++': return '#00599c';
      default: return '#8b5cf6';
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section id="github" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeading
          eyebrow="OPEN SOURCE & CODE"
          title="GitHub Repositories & Activity"
          subtitle="Explore public repositories, practical implementations, and codebase architecture on my GitHub profile."
        />

        {/* GitHub Highlight Banner */}
        <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-bg-surface/50 border border-white/[0.08] backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 shadow-glass-card">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-3xl text-white shadow-inner">
              <FiGithub />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display text-white">
                  @{personalInfo.githubUsername}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent-purple/15 text-purple-300 border border-accent-purple/30">
                  Public Profile
                </span>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Full-Stack & Computer Science projects written in Java, JavaScript, Python & React.
              </p>
            </div>
          </div>

          <Button
            as="a"
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            icon={<FiExternalLink className="text-sm" />}
            iconPosition="right"
          >
            Visit GitHub Profile
          </Button>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {(loading ? FALLBACK_REPOS : repos).map((repo, idx) => (
            <motion.a
              key={repo.name || idx}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group block bg-bg-surface/40 hover:bg-bg-surface/75 border border-white/[0.08] hover:border-accent-purple/40 backdrop-blur-md rounded-2xl p-6 transition-all duration-300 shadow-glass-card relative overflow-hidden"
            >
              {/* Subtle hover corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/10 rounded-full blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FiFolder className="text-accent-purple text-lg flex-shrink-0" />
                  <h4 className="text-base font-bold font-mono text-white group-hover:text-accent-cyan transition-colors truncate">
                    {repo.name}
                  </h4>
                </div>
                <FiExternalLink className="text-text-muted group-hover:text-white transition-colors text-sm flex-shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-5 line-clamp-2 min-h-[2.5rem]">
                {repo.description || 'Public software engineering repository and source code on GitHub.'}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-mono text-text-muted">
                <div className="flex items-center gap-2">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-text-secondary">
                      <span 
                        className="w-2.5 h-2.5 rounded-full" 
                        style={{ backgroundColor: getLangColor(repo.language) }} 
                      />
                      <span>{repo.language}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {repo.updated_at && (
                    <span className="flex items-center gap-1 text-text-muted">
                      <FiCalendar className="text-xs" />
                      <span>{formatDate(repo.updated_at)}</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
