import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiVolume2, FiVolumeX, FiZap } from 'react-icons/fi';
import { soundManager } from '../../utils/soundEffects';

export default function CinematicBootScreen({ onFinished }) {
  const [progress, setProgress] = useState(0);
  const [phaseText, setPhaseText] = useState('Setting the stage');
  const [isDone, setIsDone] = useState(false);
  const [soundActive, setSoundActive] = useState(soundManager.isEnabled());

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setProgress(100);
        setPhaseText('3D Holo-Engine Ready');
        soundManager.play('boot');

        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            if (onFinished) onFinished();
          }, 800);
        }, 500);
      } else {
        setProgress(current);
        if (current > 75) {
          setPhaseText('Calibrating 3D Viewport');
        } else if (current > 45) {
          setPhaseText('Loading Neural Matrix');
        } else if (current > 20) {
          setPhaseText('Compiling Shaders');
        }
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onFinished]);

  const toggleSound = () => {
    const state = soundManager.toggle();
    setSoundActive(state);
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.04,
            filter: 'blur(10px)',
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[9999] bg-[#0C0C0C] text-[#D7E2EA] flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden"
        >
          {/* Background Ambient Grid & Radial Aura */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.06)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

          {/* HUD Corner Reticles */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#00F0FF]/60 pointer-events-none" />
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#00F0FF]/60 pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#00F0FF]/60 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#00F0FF]/60 pointer-events-none" />

          {/* TOP BAR: Metadata & Sound Toggle */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#BBCCD7]/70">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-ping" />
              <span>GULSHAN SAINI</span>
              <span className="hidden sm:inline text-white/30">/</span>
              <span className="hidden sm:inline text-white/50">PORTFOLIO · 2026</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-xs font-mono text-[#00F0FF]">REEL 01 // 3D EXPERIENCE</span>
              <button
                type="button"
                onClick={toggleSound}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[11px] font-mono tracking-wider transition-all"
              >
                {soundActive ? (
                  <>
                    <FiVolume2 className="text-[#00FF88]" />
                    <span>AUDIO ON</span>
                  </>
                ) : (
                  <>
                    <FiVolumeX className="text-[#BBCCD7]/60" />
                    <span>AUDIO OFF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CENTER: Cinematic Film Introduction */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs sm:text-sm font-mono tracking-[0.35em] text-[#00F0FF] uppercase mb-4 flex items-center gap-2"
            >
              <span>•••</span> A FILM BY <span>•••</span>
            </motion.p>

            {/* Kinetic Typographic Name */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white drop-shadow-[0_0_35px_rgba(0,240,255,0.3)] mb-4"
            >
              {'GULSHAN'.split('').map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
                  className="inline-block hover:text-[#00F0FF] transition-colors"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            {/* Dynamic Status Text */}
            <motion.p
              key={phaseText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs sm:text-sm font-mono text-[#BBCCD7] tracking-wider uppercase flex items-center gap-2"
            >
              <FiZap className="text-[#00FF88] animate-pulse" />
              <span>{phaseText}</span>
            </motion.p>
          </div>

          {/* BOTTOM BAR: Percentage Counter & Glowing Progress Bar */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-end justify-between font-mono">
              <div className="text-xs text-[#BBCCD7]/60 uppercase tracking-widest">
                <span>INITIALIZING</span>
                <span className="block text-white text-xs sm:text-sm font-bold">WELCOME TO MY WORLD</span>
              </div>
              <div className="text-4xl sm:text-6xl font-black text-white font-mono tracking-tight flex items-baseline">
                <span>{String(progress).padStart(2, '0')}</span>
                <span className="text-sm sm:text-lg text-[#00F0FF] ml-1">%</span>
              </div>
            </div>

            {/* Glowing Laser Progress Track */}
            <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#00F0FF] via-[#00FF88] to-[#D980FA] rounded-full shadow-[0_0_15px_#00F0FF] transition-all duration-150"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
