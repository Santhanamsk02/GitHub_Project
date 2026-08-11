import React from 'react';
import { Presentation, Download, FileText, ExternalLink, Layers, CheckCircle, Sparkles, Star } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

export const PPTCard = ({ ppt, onOpenViewer }) => {
  const handleDownload = (e) => {
    e.stopPropagation();
    soundEffects.playClick();
    
    // If a physical file path is provided (e.g. in public/ppt), download directly
    if (ppt.filePath) {
      const link = document.createElement('a');
      link.href = ppt.filePath;
      link.download = ppt.downloadFileName || 'Git_Seminar_Presentation.pptx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Fallback: Generate downloadable text/markdown slide export
    const content = `# ${ppt.title}\n\nCategory: ${ppt.category}\nBadge: ${ppt.badge}\nSlides: ${ppt.slidesCount}\n\nDescription:\n${ppt.description}\n\nKey Topics:\n${ppt.topics.map(t => `- ${t}`).join('\n')}\n\n=========================================\nSLIDE OUTLINE\n=========================================\n\n` +
      ppt.slides.map(s => `[Slide ${s.slideNumber}] ${s.title}\n${s.subtitle}\n\nPoints:\n${s.content.map(p => `• ${p}`).join('\n')}\n\nCode Snippet:\n${s.codeSnippet || 'N/A'}\n\nPresenter Notes:\n${s.presenterNotes}\n-----------------------------------------\n`).join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = (ppt.downloadFileName || 'Slides.md').replace('.pptx', '_Slides_Summary.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Git': return 'bg-git-orange/15 text-git-orange border-git-orange/30';
      case 'GitHub': return 'bg-github-accent/15 text-github-accent border-github-accent/30';
      case 'GitLab': return 'bg-gitlab-orange/15 text-gitlab-orange border-gitlab-orange/30';
      default: return 'bg-github-purple/15 text-github-purpleBright border-github-purple/30';
    }
  };

  return (
    <div className={`group rounded-2xl bg-github-dark/80 backdrop-blur-xl border p-6 flex flex-col justify-between hover:shadow-card-hover transition-all duration-300 relative ${
      ppt.isFeatured 
        ? 'border-git-orange/60 shadow-glow-orange md:col-span-2 lg:col-span-3 bg-gradient-to-br from-github-dark via-github-card/40 to-github-darkest' 
        : 'border-github-border/80 hover:border-github-accent/50'
    }`}>
      {/* Featured Master Presentation Badge */}
      {ppt.isFeatured && (
        <div className="absolute -top-3 left-6 px-3.5 py-1 rounded-full bg-gradient-to-r from-git-orange via-red-500 to-amber-500 text-[11px] font-bold tracking-wider uppercase text-white shadow-glow-orange flex items-center gap-1.5 z-20">
          <Star className="w-3.5 h-3.5 fill-white" />
          <span>Official Seminar Presentation</span>
        </div>
      )}

      <div>
        {/* Top meta row */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(ppt.category)}`}>
            {ppt.category}
          </span>
          <div className="flex items-center gap-2 text-xs font-mono text-github-muted">
            <Layers className="w-3.5 h-3.5 text-github-accent" />
            <span>{ppt.slidesCount} slides</span>
            <span className="text-github-border">•</span>
            <span>{ppt.fileType}</span>
            {ppt.fileSize && (
              <>
                <span className="text-github-border">•</span>
                <span className="text-github-greenBright font-semibold">{ppt.fileSize}</span>
              </>
            )}
          </div>
        </div>

        {/* Thumbnail Preview Area */}
        <div 
          onClick={() => onOpenViewer(ppt)}
          className={`relative rounded-xl bg-gradient-to-br from-github-darkest to-github-card border border-github-border/80 p-5 mb-5 flex flex-col justify-between overflow-hidden cursor-pointer group-hover:border-github-accent/40 transition-colors ${
            ppt.isFeatured ? 'h-44 sm:h-48' : 'h-36'
          }`}
        >
          {/* Slide diagram watermark */}
          <div className="absolute top-2 right-2 opacity-20">
            <Presentation className="w-24 h-24 text-white" />
          </div>

          <div className="relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-github-accent bg-github-darkest/90 px-2.5 py-1 rounded-md border border-github-border inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-git-orange" />
              {ppt.isFeatured ? 'Master Presentation Deck' : 'Slide Deck Preview'}
            </span>
            <h4 className={`font-bold text-white mt-2.5 line-clamp-2 ${ppt.isFeatured ? 'text-lg sm:text-2xl' : 'text-base'}`}>
              {ppt.title}
            </h4>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-github-muted pt-2 border-t border-github-border/40">
            <span className="truncate max-w-[240px] font-medium text-github-text">{ppt.badge}</span>
            <span className="text-github-accent font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Launch Deck <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Description */}
        <p className={`text-github-muted leading-relaxed mb-4 ${ppt.isFeatured ? 'text-sm sm:text-base' : 'text-xs sm:text-sm line-clamp-3'}`}>
          {ppt.description}
        </p>

        {/* Topic Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {ppt.topics.map((topic, i) => (
            <span key={i} className="px-2.5 py-1 rounded-md text-[11px] bg-github-card border border-github-border/60 text-github-text">
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-github-border/60">
        <button
          onClick={() => {
            soundEffects.playClick();
            onOpenViewer(ppt);
          }}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all ${
            ppt.isFeatured
              ? 'bg-git-orange hover:bg-red-600 text-white border-transparent shadow-glow-orange'
              : 'bg-github-accent/15 hover:bg-github-accent/25 text-github-accent border-github-accent/30'
          }`}
        >
          <Presentation className="w-4 h-4" />
          <span>Open Slide Deck</span>
        </button>

        <button
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-github-card hover:bg-github-border text-white font-semibold text-xs sm:text-sm border border-github-border hover:border-github-borderLight transition-colors"
        >
          <Download className="w-4 h-4 text-github-accent" />
          <span>Download {ppt.fileType || 'PPTX'}</span>
        </button>
      </div>
    </div>
  );
};
