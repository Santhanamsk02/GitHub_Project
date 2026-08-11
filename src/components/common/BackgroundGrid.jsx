import React from 'react';

export const BackgroundGrid = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #30363d 1px, transparent 1px),
            linear-gradient(to bottom, #30363d 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        }}
      />

      {/* Radiant ambient glow spheres */}
      <div className="absolute -top-40 left-1/4 w-96 h-96 bg-github-accent/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-github-purple/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-git-orange/10 rounded-full blur-3xl" />

      {/* Decorative SVG Git Branch Graph Lines in Background */}
      <svg className="absolute top-10 right-10 w-80 h-96 opacity-20 hidden lg:block" viewBox="0 0 300 400" fill="none">
        {/* Main branch line */}
        <path d="M 50 20 L 50 380" stroke="#58a6ff" strokeWidth="3" strokeDasharray="6 6" />
        {/* Feature branch line */}
        <path d="M 50 80 C 120 80, 180 140, 180 180 L 180 260 C 180 300, 120 340, 50 340" stroke="#a371f7" strokeWidth="3" />
        {/* Hotfix branch line */}
        <path d="M 50 140 C 100 140, 120 180, 120 200 L 120 240 C 120 260, 100 280, 50 280" stroke="#3fb950" strokeWidth="2.5" />
        
        {/* Commit nodes */}
        <circle cx="50" cy="50" r="6" fill="#080c10" stroke="#58a6ff" strokeWidth="3" />
        <circle cx="50" cy="110" r="6" fill="#080c10" stroke="#58a6ff" strokeWidth="3" />
        <circle cx="180" cy="180" r="6" fill="#080c10" stroke="#a371f7" strokeWidth="3" />
        <circle cx="180" cy="230" r="6" fill="#080c10" stroke="#a371f7" strokeWidth="3" />
        <circle cx="120" cy="220" r="5" fill="#080c10" stroke="#3fb950" strokeWidth="3" />
        <circle cx="50" cy="310" r="6" fill="#080c10" stroke="#58a6ff" strokeWidth="3" />
        <circle cx="50" cy="360" r="7" fill="#3fb950" stroke="#3fb950" strokeWidth="2" />
      </svg>
    </div>
  );
};
