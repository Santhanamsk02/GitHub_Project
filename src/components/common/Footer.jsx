import React from 'react';
import { GitBranch, GitPullRequest, Terminal, Heart, ArrowUp } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const Footer = () => {
  const { navigateTo } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-github-border/70 bg-github-darkest text-github-muted pt-12 pb-8 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-github-border/50">
          
          {/* Col 1: Brand & Subtitle */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-git-orange/20 border border-git-orange/40 flex items-center justify-center">
                <GitBranch className="w-4 h-4 text-git-orange" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                Git • GitHub • GitLab Seminar
              </span>
            </div>
            <p className="text-sm text-github-muted max-w-md leading-relaxed">
              Built for an interactive learning experience during college technical presentations. Access slide decks, watch curated tutorials, and battle in team quizzes.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {['Git v2.45', 'GitHub Workflows', 'GitLab CI/CD', 'Interactive Arena'].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-github-card border border-github-border text-github-text">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Event Resources
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => navigateTo('home')} 
                  className="hover:text-github-accent transition-colors flex items-center gap-1.5"
                >
                  <Terminal className="w-3.5 h-3.5" /> Home Portal
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('ppt')} 
                  className="hover:text-github-accent transition-colors flex items-center gap-1.5"
                >
                  <GitPullRequest className="w-3.5 h-3.5" /> PPT Slide Decks
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('videos')} 
                  className="hover:text-github-accent transition-colors flex items-center gap-1.5"
                >
                  <Terminal className="w-3.5 h-3.5" /> Video Tutorials
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('quiz')} 
                  className="text-git-orange hover:text-white transition-colors flex items-center gap-1.5 font-semibold"
                >
                  <GitBranch className="w-3.5 h-3.5" /> 30-Q Team Quiz Arena
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Presentation Controls */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Seminar Helper
            </h4>
            <p className="text-xs text-github-muted leading-relaxed">
              Use keyboard shortcuts (1-4 / A-D, Space) during the live quiz for hands-free stage presenting.
            </p>
            <button
              onClick={scrollToTop}
              className="mt-2 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-github-card hover:bg-github-border text-xs text-white border border-github-border transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-github-accent" /> Back to Top
            </button>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-github-muted gap-4">
          <p>© {new Date().getFullYear()} Git • GitHub • GitLab Interactive Seminar Hub.</p>
          <p className="flex items-center gap-1">
            Engineered for developers & students with <Heart className="w-3.5 h-3.5 text-git-red fill-git-red inline" />
          </p>
        </div>
      </div>
    </footer>
  );
};
