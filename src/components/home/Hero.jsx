import React from 'react';
import { GitBranch, Sparkles, Terminal, ChevronRight, Play, Trophy, FileText, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { navigateTo } = useTheme();

  return (
    <section className="relative pt-8 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Seminar Live Pill */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-github-dark border border-github-border text-xs sm:text-sm font-medium text-github-text mb-6 shadow-sm hover:border-github-accent/40 transition-colors"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-github-greenBright opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-github-greenBright"></span>
          </span>
          <span className="text-github-muted">Live College Presentation</span>
          <span className="text-github-border">|</span>
          <span className="text-git-orange font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Edition
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-5xl mx-auto leading-none mb-4"
        >
          <span className="bg-gradient-to-r from-git-orange via-orange-400 to-amber-400 bg-clip-text text-transparent">
            Git
          </span>{' '}
          <span className="text-github-borderLight">•</span>{' '}
          <span className="bg-gradient-to-r from-github-accent via-sky-400 to-cyan-300 bg-clip-text text-transparent">
            GitHub
          </span>{' '}
          <span className="text-github-borderLight">•</span>{' '}
          <span className="bg-gradient-to-r from-gitlab-orange via-pink-500 to-github-purpleBright bg-clip-text text-transparent">
            GitLab
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl sm:text-2xl lg:text-3xl font-semibold text-github-text mb-6 tracking-tight"
        >
          Learn. Explore. Collaborate. Compete.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm sm:text-lg text-github-muted max-w-3xl mx-auto leading-relaxed mb-10"
        >
          Everything you need for today's Git & GitHub seminar — presentations, tutorials, and an interactive team challenge.
        </motion.p>

        {/* Quick CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 max-w-xl mx-auto"
        >
          <button
            onClick={() => navigateTo('quiz')}
            className="flex-1 min-w-[200px] flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-git-orange to-red-600 text-white font-bold text-base shadow-glow-orange hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            <Trophy className="w-5 h-5" />
            <span>Launch Team Quiz</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => navigateTo('ppt')}
            className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-github-dark hover:bg-github-card text-white font-medium text-base border border-github-border hover:border-github-accent/50 transition-all duration-200"
          >
            <FileText className="w-5 h-5 text-github-accent" />
            <span>View Slides</span>
          </button>

          <button
            onClick={() => navigateTo('videos')}
            className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-github-dark hover:bg-github-card text-white font-medium text-base border border-github-border hover:border-github-purple/50 transition-all duration-200"
          >
            <Play className="w-5 h-5 text-github-purpleBright" />
            <span>Watch Tutorials</span>
          </button>
        </motion.div>

        {/* Terminal Teaser Bar */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 max-w-2xl mx-auto rounded-xl bg-github-darkest/90 border border-github-border p-3 sm:p-4 text-left shadow-2xl flex items-center justify-between font-mono text-xs sm:text-sm text-github-muted overflow-hidden"
        >
          <div className="flex items-center gap-2 truncate">
            <span className="text-github-greenBright">$</span>
            <span className="text-white">git checkout -b</span>
            <span className="text-github-accent">seminar-mastery</span>
            <span className="animate-pulse text-git-orange">_</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11px] text-github-muted/80 shrink-0">
            <span className="px-2 py-0.5 rounded bg-github-border/40">30 Questions</span>
            <span className="px-2 py-0.5 rounded bg-github-border/40">Live Scoreboard</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
