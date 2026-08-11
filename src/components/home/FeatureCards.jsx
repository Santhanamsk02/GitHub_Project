import React from 'react';
import { Presentation, Play, Trophy, ArrowRight, Sparkles, Layers, BookOpen, Flame } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

export const FeatureCards = () => {
  const { navigateTo } = useTheme();

  const cards = [
    {
      id: 'ppt',
      title: 'PPT RESOURCES',
      badge: '7 Slide Decks',
      icon: Presentation,
      iconColor: 'text-github-accent',
      borderColor: 'group-hover:border-github-accent/60',
      glowColor: 'group-hover:shadow-glow-blue',
      gradientBg: 'from-github-accent/10 via-transparent to-transparent',
      text: 'Explore presentation materials and seminar slides.',
      buttonText: 'View PPTs →',
      features: ['In-app slide deck viewer', 'Architecture diagrams', 'Presenter notes & downloads'],
    },
    {
      id: 'videos',
      title: 'VIDEO RESOURCES',
      badge: '19 Curated Tutorials',
      icon: Play,
      iconColor: 'text-github-purpleBright',
      borderColor: 'group-hover:border-github-purple/60',
      glowColor: 'group-hover:shadow-glow-purple',
      gradientBg: 'from-github-purple/10 via-transparent to-transparent',
      text: 'Watch curated Git, GitHub and GitLab tutorials.',
      buttonText: 'Watch Videos →',
      features: ['Hands-on terminal demos', 'Beginner to Advanced', 'Command summaries & notes'],
    },
    {
      id: 'quiz',
      title: 'TEAM QUIZ',
      badge: '30 Battle Questions',
      isPopular: true,
      icon: Trophy,
      iconColor: 'text-git-orange',
      borderColor: 'group-hover:border-git-orange/70',
      glowColor: 'group-hover:shadow-glow-orange',
      gradientBg: 'from-git-orange/15 via-transparent to-transparent',
      text: 'Challenge your team with 30 Git & GitHub questions.',
      buttonText: 'Start Quiz →',
      features: ['Team A vs Team B arena', 'Live timer & scoreboard', 'Recharts analytics & printable reports'],
    },
  ];

  return (
    <section className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Seminar Exploration Hub
          </h2>
          <p className="text-sm sm:text-base text-github-muted mt-2">
            Select a module to explore slide presentations, stream video walkthroughs, or launch the team quiz competition.
          </p>
        </div>

        {/* 3 Interactive Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => navigateTo(card.id)}
                className={`group relative rounded-2xl bg-github-dark/80 backdrop-blur-xl border border-github-border/80 p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 ${card.borderColor} ${card.glowColor}`}
              >
                {/* Background Ambient Radial Gradient */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${card.gradientBg} opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none`} />

                {/* Popular / Battle Badge */}
                {card.isPopular && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-git-orange to-red-600 text-[11px] font-bold tracking-wider uppercase text-white shadow-glow-orange flex items-center gap-1.5 z-20">
                    <Flame className="w-3.5 h-3.5 fill-white" />
                    <span>Main Event</span>
                  </div>
                )}

                <div className="relative z-10">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-6">
                    {/* Animated Icon Container */}
                    <div className="w-14 h-14 rounded-2xl bg-github-card/90 border border-github-border flex items-center justify-center p-3 group-hover:border-github-borderLight group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-inner">
                      <Icon className={`w-7 h-7 ${card.iconColor}`} />
                    </div>
                    
                    {/* Badge */}
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-github-card border border-github-border text-github-text">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-github-accent transition-colors tracking-tight mb-2">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-github-muted leading-relaxed mb-6">
                    {card.text}
                  </p>

                  {/* Feature bullet highlights */}
                  <ul className="space-y-2 mb-8 text-xs text-github-muted border-t border-github-border/40 pt-4">
                    {card.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-github-accent/70" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="relative z-10 pt-2">
                  <div className="w-full py-3 px-4 rounded-xl bg-github-card hover:bg-github-border/80 border border-github-border text-white text-sm font-semibold flex items-center justify-between group-hover:bg-gradient-to-r group-hover:from-github-accent/20 group-hover:to-transparent group-hover:border-github-accent/40 transition-all duration-200">
                    <span>{card.buttonText}</span>
                    <ArrowRight className="w-4 h-4 text-github-muted group-hover:text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
