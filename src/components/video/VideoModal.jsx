import React, { useEffect } from 'react';
import { X, Play, Clock, Terminal, Sparkles, CheckCircle2, ArrowLeft } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

export const VideoModal = ({ video, isOpen, onClose }) => {
  // Lock body scroll when modal is open and handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !video) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/90 backdrop-blur-xl overflow-hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Modal Card with fixed max-height and flex-col for smooth scrolling */}
      <div className="relative w-full max-w-4xl max-h-[90vh] sm:max-h-[92vh] bg-github-dark border border-github-border rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10" style={{marginTop:'100px'}}>
        
        {/* Sticky Header Bar - completely visible on top */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-github-border bg-github-card/95 backdrop-blur-md shrink-0 z-20 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <div className="p-1.5 rounded-lg bg-github-purple/20 text-github-purpleBright shrink-0">
              <Play className="w-4 h-4 fill-github-purpleBright" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white truncate">
                {video.title}
              </h3>
              <p className="text-[11px] text-github-muted truncate">
                {video.category} • {video.difficulty} Level • Duration: {video.duration}
              </p>
            </div>
          </div>

          {/* High-visibility Close Button */}
          <button
            onClick={() => {
              soundEffects.playClick();
              onClose();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-github-card hover:bg-git-red hover:text-white text-github-text font-bold text-xs border border-github-border hover:border-git-red shrink-0 transition-all shadow-sm"
            title="Close video (Esc)"
            aria-label="Close video player"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain bg-github-darkest divide-y divide-github-border/40">
          
          {/* 16:9 Video Player Viewport */}
          <div className="relative aspect-video w-full bg-black shrink-0">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Video Details & Technical Summary */}
          <div className="p-5 sm:p-6 space-y-6">
            
            {/* Description */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-github-muted mb-1.5">
                Lesson Overview
              </h4>
              <p className="text-sm text-github-text leading-relaxed">
                {video.description}
              </p>
            </div>

            {/* Key Takeaways Grid */}
            {video.keyTakeaways && video.keyTakeaways.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-github-accent mb-2.5 flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5" /> Key Takeaways
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {video.keyTakeaways.map((takeaway, tIdx) => (
                    <div key={tIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-github-card/40 border border-github-border/40 text-xs text-github-text leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-github-greenBright shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Commands Covered */}
            {video.keyCommands && video.keyCommands.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-github-muted mb-2.5 flex items-center gap-1.5 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-git-orange" /> Commands in this Lesson
                </h4>
                <div className="flex flex-wrap gap-2">
                  {video.keyCommands.map((cmd, cIdx) => (
                    <span key={cIdx} className="px-3 py-1.5 rounded-lg font-mono text-xs bg-github-card border border-github-border text-github-accent font-medium">
                      {cmd}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Close Button at bottom of content */}
            <div className="pt-4 border-t border-github-border/50 flex items-center justify-between">
              <span className="text-xs text-github-muted font-mono">
                Press <span className="px-1.5 py-0.5 rounded bg-github-card text-white border border-github-border">ESC</span> to exit video
              </span>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-github-card hover:bg-github-border text-white text-xs font-semibold border border-github-border transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Video Library</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
