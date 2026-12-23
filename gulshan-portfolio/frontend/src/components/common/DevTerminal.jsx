import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from 'framer-motion';
import { FiPlay, FiCheck, FiTerminal, FiCopy } from 'react-icons/fi';
import { FaReact, FaJava, FaPython } from 'react-icons/fa';

const CODE_TABS = [
  {
    id: 'react',
    name: 'Developer.jsx',
    lang: 'JavaScript',
    icon: FaReact,
    color: '#06B6D4',
    code: `const Developer = {
  name: "Gulshan Saini",
  role: "Full-Stack Engineer",
  education: "Chandigarh University",
  cgpa: "7.2 / 10.0 (2027)",
  coreStack: ["React", "Java", "Python", "DSA", "SQL"],
  motto: "I don't just write code. I build experiences.",

  build() {
    return {
      performance: "100%",
      scalable: true,
      readyToDeploy: true
    };
  }
};`,
    output: [
      "✓ Compiled Developer.jsx in 12ms",
      "⚡ Profile: Gulshan Saini (Full-Stack & CS Student)",
      "🎓 Chandigarh University (2023 - 2027)",
      "🚀 Status: Open to Software Engineering Roles",
    ],
  },
  {
    id: 'java',
    name: 'Solver.java',
    lang: 'Java',
    icon: FaJava,
    color: '#f89820',
    code: `public class ProblemSolver {
    public static void main(String[] args) {
        String engineer = "Gulshan Saini";
        String[] competencies = {
            "Data Structures & Algorithms",
            "OOP & System Architecture",
            "Clean Code Practices"
        };
        
        System.out.println("Status: Optimizing Solutions");
    }
}`,
    output: [
      "✓ Java 21 OpenJDK Runtime initialized",
      "✓ Loaded DSA Modules: Arrays, Trees, Graphs, DP",
      "⚡ Execution time: 0.04s — Memory: 14.2MB",
      "✓ All test cases passed with 100% efficiency",
    ],
  },
  {
    id: 'python',
    name: 'Pipeline.py',
    lang: 'Python',
    icon: FaPython,
    color: '#38bdf8',
    code: `class EngineeringPipeline:
    def __init__(self):
        self.dev = "Gulshan Saini"
        self.skills = ["Full-Stack", "DSA", "Databases"]
        self.location = "Sirsa, Haryana, India"

    def execute(self):
        return {
            "status": "Engineering Scalable Software",
            "ready": True
        }`,
    output: [
      "✓ Python 3.12 environment active",
      "✓ Data structures & algorithm scripts loaded",
      "⚡ System status: Ready for Full-Stack & SDE roles",
    ],
  },
];

/**
 * DevTerminal Component
 * 
 * High-end cinematic interactive developer terminal window:
 * - Multi-language tab switcher (React, Java, Python)
 * - Interactive code execution simulator with console output
 * - 3D mouse parallax and tilt spring physics
 * - Ambient cyan/purple glow backdrop and satellite tech pills
 */
export default function DevTerminal({ className = "" }) {
  const [activeTabId, setActiveTabId] = useState('react');
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(true);
  const [copied, setCopied] = useState(false);

  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const activeTab = CODE_TABS.find((t) => t.id === activeTabId) || CODE_TABS[0];

  // Scroll parallax integration
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [-16, 16]);
  const scrollRotateZ = useTransform(scrollYProgress, [0, 1], [-1, 1]);

  // Normalized mouse coordinates from center [-1, 1]
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const springConfig = { damping: 26, stiffness: 140, mass: 0.6 };
  
  const rotateX = useSpring(useTransform(rawMouseY, [-1, 1], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(rawMouseX, [-1, 1], [-6, 6]), springConfig);
  const glowParallaxX = useSpring(useTransform(rawMouseX, [-1, 1], [16, -16]), springConfig);
  const glowParallaxY = useSpring(useTransform(rawMouseY, [-1, 1], [12, -12]), springConfig);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = (e.clientX - centerX) / (window.innerWidth / 2);
      const distanceY = (e.clientY - centerY) / (window.innerHeight / 2);

      rawMouseX.set(Math.max(-1, Math.min(1, distanceX)));
      rawMouseY.set(Math.max(-1, Math.min(1, distanceY)));
    };

    const handleMouseLeaveWindow = () => {
      rawMouseX.set(0);
      rawMouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [rawMouseX, rawMouseY, prefersReducedMotion]);

  const handleRunCode = () => {
    setIsRunning(true);
    setShowOutput(false);
    setTimeout(() => {
      setIsRunning(false);
      setShowOutput(true);
    }, 450);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      ref={containerRef}
      className={`relative flex flex-col items-center justify-center w-full max-w-lg mx-auto select-none ${className}`}
      style={{ perspective: 1200 }}
    >
      {/* 1. Ambient Cinematic Back-Glow */}
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : glowParallaxX,
          y: prefersReducedMotion ? 0 : glowParallaxY,
        }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.3 }
            : {
                scale: [1, 1.06, 1],
                opacity: [0.25, 0.42, 0.25],
              }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-accent-purple/30 via-accent-violet/20 to-accent-cyan/25 rounded-full blur-3xl -z-10 pointer-events-none transform-gpu"
        aria-hidden="true"
      />

      {/* 2. Floating Satellite Badges */}
      <motion.div
        animate={prefersReducedMotion ? {} : { y: [-5, 5, -5] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 left-0 sm:-left-3 z-20 hidden xs:flex items-center gap-2 bg-bg-surface/90 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-glass-card text-xs text-text-primary pointer-events-none"
      >
        <FaReact className="text-accent-cyan text-sm animate-spin-slow" />
        <span className="font-mono font-medium">React & Tailwind</span>
      </motion.div>

      <motion.div
        animate={prefersReducedMotion ? {} : { y: [5, -5, 5] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        className="absolute -bottom-3 right-0 sm:-right-3 z-20 hidden xs:flex items-center gap-2 bg-bg-surface/90 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-glass-card text-xs text-text-primary pointer-events-none"
      >
        <FaJava className="text-[#f89820] text-sm" />
        <span className="font-mono font-medium">Java & Python DSA</span>
      </motion.div>

      {/* 3. Interactive Code Terminal Window */}
      <motion.div
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          y: prefersReducedMotion ? 0 : scrollParallaxY,
          rotateZ: prefersReducedMotion ? 0 : scrollRotateZ,
          transformStyle: "preserve-3d",
        }}
        whileHover={prefersReducedMotion ? {} : { scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full rounded-2xl sm:rounded-3xl bg-bg-surface/85 border border-white/[0.12] shadow-2xl backdrop-blur-xl overflow-hidden transform-gpu"
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-black/40">
          {/* Window Control Dots */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/40 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/40 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/40 inline-block" />
            <span className="text-xs font-mono text-text-muted ml-2 hidden sm:inline">gulshan@portfolio:~</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[11px] font-mono text-text-secondary hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Copy snippet"
            >
              {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="px-3 py-1 rounded-lg bg-accent-purple/20 hover:bg-accent-purple/35 border border-accent-purple/40 text-[11px] font-mono text-white transition-all flex items-center gap-1.5 shadow-glow-subtle cursor-pointer disabled:opacity-50"
              title="Execute Code"
            >
              <FiPlay className={`text-accent-cyan ${isRunning ? 'animate-spin' : ''}`} />
              <span className="font-semibold">{isRunning ? 'Running...' : 'Run'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-3 pt-2 bg-black/25 border-b border-white/[0.06] overflow-x-auto scrollbar-none">
          {CODE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-t-xl text-xs font-mono transition-all relative whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-bg-surface text-white border-t border-x border-white/15'
                    : 'text-text-muted hover:text-text-primary hover:bg-white/[0.03]'
                }`}
              >
                <Icon style={{ color: tab.color }} className="text-sm" />
                <span>{tab.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-accent-cyan"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Code Content Editor Area */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-text-primary bg-bg-surface/50 overflow-x-auto min-h-[220px]">
          <pre className="text-left font-mono">
            <code>
              {activeTab.code.split('\n').map((line, idx) => (
                <div key={idx} className="table-row">
                  <span className="table-cell pr-4 text-text-muted select-none text-[11px] opacity-40 text-right w-6">
                    {idx + 1}
                  </span>
                  <span className="table-cell">
                    {line.includes('const') || line.includes('public') || line.includes('class') || line.includes('def') || line.includes('return') ? (
                      <span className="text-accent-purple font-semibold">{line}</span>
                    ) : line.includes('"') ? (
                      <span className="text-emerald-300">{line}</span>
                    ) : line.includes('//') ? (
                      <span className="text-text-muted italic">{line}</span>
                    ) : (
                      <span>{line}</span>
                    )}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Live Terminal Output Console */}
        <div className="border-t border-white/[0.08] bg-black/60 p-3 sm:p-4 font-mono text-[11px] text-text-secondary">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-text-muted">
              <FiTerminal className="text-xs text-accent-cyan" />
              <span className="text-[10px] tracking-wider uppercase">Console Output</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>

          <div className="space-y-1">
            {showOutput ? (
              activeTab.output.map((outLine, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className={`flex items-start gap-2 ${
                    outLine.startsWith('✓')
                      ? 'text-emerald-400'
                      : outLine.startsWith('⚡')
                      ? 'text-accent-cyan'
                      : outLine.startsWith('🎓')
                      ? 'text-accent-purple'
                      : 'text-text-secondary'
                  }`}
                >
                  <span>{outLine}</span>
                </motion.div>
              ))
            ) : (
              <div className="text-text-muted py-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-cyan animate-ping" />
                <span>Executing script...</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
