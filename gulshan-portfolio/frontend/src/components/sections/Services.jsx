import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiLayout, 
  FiTerminal, 
  FiCpu, 
  FiCheckCircle,
  FiCode
} from 'react-icons/fi';
import { whatIBuildData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

export default function Services() {
  const getServiceIcon = (id) => {
    switch (id) {
      case 'web-apps':
        return <FiLayout className="text-accent-cyan" />;
      case 'python-automation':
        return <FiTerminal className="text-accent-purple" />;
      case 'ml-research':
        return <FiCpu className="text-emerald-400" />;
      case 'dsa-core':
        return <FiCode className="text-accent-blue" />;
      default:
        return <FiCode className="text-accent-purple" />;
    }
  };

  return (
    <section id="services" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeading
          eyebrow="ENGINEERING DOMAINS"
          title="What I Build & Solve"
          subtitle="A breakdown of my core software engineering focus areas, development workflows, and technical problem-solving capabilities."
        />

        {/* 4-Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {whatIBuildData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-bg-surface/40 hover:bg-bg-surface/75 border border-white/[0.08] hover:border-accent-purple/35 backdrop-blur-md rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-glass-card transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle Ambient Hover Light */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-accent-purple/10 rounded-full blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Header Icon + ID Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                    {getServiceIcon(item.id)}
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-text-muted">
                    Domain 0{index + 1}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-accent-cyan group-hover:bg-clip-text transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                  {item.subtitle}
                </p>

                {/* Focus Key Points */}
                <div className="space-y-2.5 mb-6">
                  {item.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-muted">
                      <FiCheckCircle className="text-accent-emerald text-sm flex-shrink-0 mt-0.5" />
                      <span className="leading-snug text-text-secondary">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {item.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-text-secondary group-hover:text-text-primary transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
