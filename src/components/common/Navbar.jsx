import React, { useState } from 'react';
import { 
  GitBranch, 
  FileText, 
  Video, 
  Trophy, 
  Home, 
  Menu, 
  X, 
  Tv, 
  Volume2, 
  VolumeX, 
  Sparkles,
  GitPullRequest
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { 
    activeTab, 
    navigateTo, 
    isProjectorMode, 
    toggleProjectorMode, 
    isSoundMuted, 
    toggleSound 
  } = useTheme();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'ppt', label: 'PPT Resources', icon: FileText },
    { id: 'videos', label: 'Video Resources', icon: Video },
    { id: 'quiz', label: 'Team Quiz', icon: Trophy, badge: 'Live' },
  ];

  const handleNavClick = (id) => {
    navigateTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-github-border/70 bg-github-darkest/85 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-git-orange via-github-purple to-github-accent flex items-center justify-center p-0.5 shadow-glow-orange group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-github-darkest rounded-[10px] flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-git-orange group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-github-accent transition-colors">
                  GitHub <span className="text-git-orange">Seminar</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-github-green/20 text-github-greenBright border border-github-green/30">
                  Interactive
                </span>
              </div>
              <p className="text-[11px] text-github-muted hidden md:block">
                Git • GitHub • GitLab Event Portal
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-github-dark/70 border border-github-border/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'text-white bg-github-border/90 shadow-sm' 
                      : 'text-github-muted hover:text-white hover:bg-github-border/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-github-accent' : ''}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-git-orange opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-git-orange"></span>
                    </span>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 border border-github-accent/40 rounded-lg pointer-events-none"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools & Badges */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Git Tag Pill */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-github-card border border-github-border text-xs font-mono text-github-muted">
              <GitPullRequest className="w-3.5 h-3.5 text-github-purpleBright" />
              <span>Git • GitHub • GitLab</span>
            </div>

            {/* Presentation Mode Toggle */}
            <button
              onClick={toggleProjectorMode}
              title={isProjectorMode ? "Exit Presentation Mode" : "Enter Projector / Presentation Mode"}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                isProjectorMode
                  ? 'bg-github-purple/30 text-github-purpleBright border-github-purple shadow-glow-purple'
                  : 'bg-github-card text-github-muted hover:text-white border-github-border hover:border-github-borderLight'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isProjectorMode ? 'Projector ON' : 'Presentation'}</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              title={isSoundMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
              className={`p-2 rounded-lg text-xs border transition-colors ${
                isSoundMuted
                  ? 'bg-github-card text-github-muted border-github-border'
                  : 'bg-github-green/20 text-github-greenBright border-github-green/40 shadow-sm'
              }`}
            >
              {isSoundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="md:hidden p-2 rounded-lg bg-github-card text-github-muted hover:text-white border border-github-border"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-github-border bg-github-darkest/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-2 overflow-hidden"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    isActive
                      ? 'bg-github-accent/15 text-github-accent border border-github-accent/30'
                      : 'text-github-text hover:bg-github-card'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-git-orange text-white font-semibold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
