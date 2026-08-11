import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2, 
  Minimize2, 
  Download, 
  BookOpen, 
  Terminal, 
  Copy, 
  Check, 
  Sparkles,
  Presentation
} from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';
import { motion, AnimatePresence } from 'framer-motion';

export const PPTViewerModal = ({ ppt, isOpen, onClose }) => {
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [showPresenterNotes, setShowPresenterNotes] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setCurrentSlideIdx(0);
  }, [ppt]);

  // Keyboard navigation (Left / Right / Escape) & body scroll locking
  useEffect(() => {
    if (!isOpen || !ppt) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevSlide();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, ppt, currentSlideIdx]);

  if (!isOpen || !ppt) return null;

  const slides = ppt.slides || [];
  const currentSlide = slides[currentSlideIdx] || slides[0] || {};
  const totalSlides = slides.length;

  const handleNextSlide = () => {
    if (currentSlideIdx < totalSlides - 1) {
      soundEffects.playClick();
      setCurrentSlideIdx(prev => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIdx > 0) {
      soundEffects.playClick();
      setCurrentSlideIdx(prev => prev - 1);
    }
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    soundEffects.playClick();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const toggleFullscreen = () => {
    soundEffects.playClick();
    setIsFullscreen(prev => !prev);
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-xl ${isFullscreen ? 'p-0' : ''}`}>
      
      {/* Main Slide Deck Container */}
      <div className={`relative w-full ${isFullscreen ? 'h-screen max-w-none rounded-none' : 'max-w-5xl h-[88vh] rounded-2xl'} bg-github-darkest border border-github-border flex flex-col justify-between shadow-2xl overflow-hidden`} style={{marginTop:'100px'}}>
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-github-border bg-github-dark/90 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-git-orange/20 text-git-orange">
              <Presentation className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white truncate max-w-[200px] sm:max-w-md">
                {ppt.title}
              </h3>
              <p className="text-[11px] text-github-muted hidden sm:block">
                Slide {currentSlideIdx + 1} of {totalSlides} • {ppt.category} Module
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundEffects.playClick();
                if (ppt.filePath) {
                  const link = document.createElement('a');
                  link.href = ppt.filePath;
                  link.download = ppt.downloadFileName || 'Git_Presentation.pptx';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else {
                  const content = `# ${ppt.title}\n\nCategory: ${ppt.category}\n\n` +
                    ppt.slides.map(s => `[Slide ${s.slideNumber}] ${s.title}\n${s.subtitle}\n\nPoints:\n${s.content.map(p => `• ${p}`).join('\n')}\n\nPresenter Notes:\n${s.presenterNotes}\n-----------------------------------------\n`).join('\n');
                  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = (ppt.downloadFileName || 'Slides.md').replace('.pptx', '_Slides_Summary.md');
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  URL.revokeObjectURL(url);
                }
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-github-card hover:bg-github-border text-white border border-github-border flex items-center gap-1.5 transition-colors"
              title="Download presentation"
            >
              <Download className="w-3.5 h-3.5 text-github-accent" />
              <span className="hidden sm:inline">Download</span>
            </button>

            <button
              onClick={() => setShowPresenterNotes(prev => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                showPresenterNotes
                  ? 'bg-github-accent/20 text-github-accent border-github-accent/40'
                  : 'bg-github-card text-github-muted border-github-border hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Presenter Notes</span>
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg bg-github-card text-github-muted hover:text-white border border-github-border transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Slide"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-github-card text-github-muted hover:text-white border border-github-border hover:bg-git-red/20 hover:text-git-red transition-colors"
              aria-label="Close viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Stage / Canvas */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto flex flex-col justify-between bg-gradient-to-b from-github-dark/40 to-github-darkest">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlideIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 max-w-4xl mx-auto w-full"
            >
              {/* Slide Meta Badge */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-github-card border border-github-border text-github-accent">
                  SLIDE #{currentSlide.slideNumber || currentSlideIdx + 1}
                </span>
                <span className="text-xs text-github-muted font-mono">
                  {ppt.badge}
                </span>
              </div>

              {/* Slide Title */}
              <div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {currentSlide.title}
                </h2>
                {currentSlide.subtitle && (
                  <p className="text-sm sm:text-lg text-git-orange font-medium mt-2">
                    {currentSlide.subtitle}
                  </p>
                )}
              </div>

              {/* Slide Content Points */}
              <div className="space-y-3 pt-2">
                {currentSlide.content?.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-3 p-3.5 rounded-xl bg-github-card/40 border border-github-border/40 hover:bg-github-card/70 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-github-accent mt-2 shrink-0" />
                    <p className="text-sm sm:text-base text-github-text leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              {/* Code Snippet Box (if available) */}
              {currentSlide.codeSnippet && (
                <div className="mt-4 rounded-xl bg-github-darkest border border-github-border overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-github-card/80 border-b border-github-border text-xs font-mono text-github-muted">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-git-orange" />
                      <span>terminal snippet</span>
                    </div>
                    <button
                      onClick={() => handleCopyCode(currentSlide.codeSnippet)}
                      className="flex items-center gap-1 hover:text-white transition-colors"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-github-greenBright" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="p-4 text-xs sm:text-sm font-mono text-github-text overflow-x-auto">
                    <code>{currentSlide.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Collapsible Presenter Notes */}
              {showPresenterNotes && currentSlide.presenterNotes && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-4 rounded-xl bg-github-purple/10 border border-github-purple/30 text-xs sm:text-sm text-github-purpleBright space-y-1"
                >
                  <div className="font-semibold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                    <Sparkles className="w-3.5 h-3.5" /> Presenter Talking Points:
                  </div>
                  <p className="text-github-text/90 italic">
                    "{currentSlide.presenterNotes}"
                  </p>
                </motion.div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Slide Deck Navigation Bar */}
        <div className="px-4 sm:px-8 py-3.5 border-t border-github-border bg-github-dark/95 flex items-center justify-between shrink-0">
          
          {/* Previous Slide Button */}
          <button
            onClick={handlePrevSlide}
            disabled={currentSlideIdx === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
              currentSlideIdx === 0
                ? 'opacity-30 cursor-not-allowed bg-github-card text-github-muted border-github-border'
                : 'bg-github-card hover:bg-github-border text-white border-github-border hover:border-github-accent/40 shadow-sm'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {/* Slide Dots / Thumbnail Tracker */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => {
                  soundEffects.playClick();
                  setCurrentSlideIdx(dotIdx);
                }}
                className={`h-2 rounded-full transition-all ${
                  dotIdx === currentSlideIdx 
                    ? 'w-6 bg-github-accent' 
                    : 'w-2 bg-github-border hover:bg-github-muted'
                }`}
                title={`Jump to Slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          {/* Next Slide Button */}
          <button
            onClick={handleNextSlide}
            disabled={currentSlideIdx === totalSlides - 1}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
              currentSlideIdx === totalSlides - 1
                ? 'opacity-30 cursor-not-allowed bg-github-card text-github-muted border-github-border'
                : 'bg-gradient-to-r from-github-accent to-blue-600 hover:from-blue-600 hover:to-github-accent text-white border-transparent shadow-glow-blue'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>

      </div>
    </div>
  );
};
