import React from 'react';
import { Play, Clock, Sparkles, Terminal, Code2 } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

export const VideoCard = ({ video, onPlay }) => {
  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Beginner': return 'bg-github-green/20 text-github-greenBright border-github-green/40';
      case 'Intermediate': return 'bg-github-accent/20 text-github-accent border-github-accent/40';
      case 'Advanced': return 'bg-github-purple/20 text-github-purpleBright border-github-purple/40';
      default: return 'bg-github-card text-github-muted border-github-border';
    }
  };

  return (
    <div 
      onClick={() => {
        soundEffects.playClick();
        onPlay(video);
      }}
      className={`group rounded-2xl bg-github-dark/80 backdrop-blur-xl border p-5 flex flex-col justify-between hover:shadow-card-hover cursor-pointer transition-all duration-300 ${
        video.isFeatured
          ? 'border-github-purple/60 shadow-glow-purple bg-gradient-to-b from-github-dark via-github-dark/95 to-github-darkest'
          : 'border-github-border/80 hover:border-github-purple/50'
      }`}
    >
      <div>
        {/* Video Thumbnail Wrapper */}
        <div className="relative h-44 rounded-xl bg-gradient-to-br from-github-darkest via-slate-900 to-github-card border border-github-border overflow-hidden mb-4 group-hover:border-github-purple/40 transition-colors flex items-center justify-center">
          {video.isFeatured && (
            <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-git-orange to-github-purpleBright text-[10px] font-bold text-white uppercase tracking-wider shadow-md z-20 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Seminar Video
            </div>
          )}
          
          {/* YouTube Thumbnail Background if available */}
          <img 
            src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`} 
            alt={video.title}
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-300"
            onError={(e) => { e.target.style.display = 'none'; }}
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-github-darkest via-transparent to-black/30" />

          {/* Floating Play Button */}
          <div className="relative z-10 w-12 h-12 rounded-full bg-github-purpleBright text-white flex items-center justify-center shadow-glow-purple group-hover:scale-110 group-hover:bg-git-orange transition-all duration-300">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </div>

          {/* Duration Badge */}
          <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[11px] font-mono font-semibold text-white flex items-center gap-1 z-10">
            <Clock className="w-3 h-3 text-github-accent" />
            <span>{video.duration}</span>
          </div>

          {/* Category Pill */}
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-github-darkest/90 border border-github-border text-[10px] font-bold text-white uppercase tracking-wider z-10">
            {video.category}
          </div>
        </div>

        {/* Title */}
        <h4 className="text-base font-bold text-white group-hover:text-github-purpleBright transition-colors line-clamp-2 mb-2">
          {video.title}
        </h4>

        {/* Description */}
        <p className="text-xs text-github-muted leading-relaxed line-clamp-2 mb-4">
          {video.description}
        </p>

        {/* Commands Preview */}
        {video.keyCommands && video.keyCommands.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {video.keyCommands.slice(0, 2).map((cmd, cIdx) => (
              <span key={cIdx} className="px-2 py-0.5 rounded font-mono text-[10px] bg-github-darkest border border-github-border text-github-accent">
                {cmd}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between pt-3 border-t border-github-border/50 text-xs">
        <span className={`px-2.5 py-0.5 rounded-full font-medium text-[11px] border ${getDifficultyBadge(video.difficulty)}`}>
          {video.difficulty}
        </span>
        <span className="text-github-accent font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          Watch Now →
        </span>
      </div>
    </div>
  );
};
