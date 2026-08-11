import React, { useState, useMemo } from 'react';
import { PPT_RESOURCES } from '../../data/pptResources';
import { PPTCard } from './PPTCard';
import { PPTViewerModal } from './PPTViewerModal';
import { Search, Presentation, Filter, Sparkles } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

export const PPTSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePPT, setActivePPT] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const categories = ['All', 'Git', 'GitHub', 'GitLab'];

  const filteredPPTs = useMemo(() => {
    return PPT_RESOURCES.filter(ppt => {
      const matchesCategory = selectedCategory === 'All' || ppt.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        ppt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ppt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ppt.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleOpenViewer = (ppt) => {
    setActivePPT(ppt);
    setIsViewerOpen(true);
  };

  const handleCategorySelect = (cat) => {
    soundEffects.playClick();
    setSelectedCategory(cat);
  };

  return (
    <section className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-github-accent/15 text-github-accent border border-github-accent/30 mb-3">
            <Presentation className="w-3.5 h-3.5" /> Slide Decks & Outlines
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Presentation Resources
          </h2>
          <p className="text-sm sm:text-base text-github-muted mt-2">
            Access all seminar presentations and supporting materials. Open decks in the in-app presentation viewer or download summaries.
          </p>
        </div>

        {/* Filter and Search Controls Bar */}
        <div className="rounded-2xl bg-github-dark/70 border border-github-border p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            <Filter className="w-4 h-4 text-github-muted hidden sm:block mr-1 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-github-accent text-github-darkest font-bold shadow-glow-blue'
                    : 'bg-github-card text-github-muted hover:text-white border border-github-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-github-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search topics, commands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-github-darkest border border-github-border text-xs sm:text-sm text-white placeholder-github-muted focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-all"
            />
          </div>

        </div>

        {/* PPT Cards Grid */}
        {filteredPPTs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPPTs.map((ppt) => (
              <PPTCard
                key={ppt.id}
                ppt={ppt}
                onOpenViewer={handleOpenViewer}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-github-dark/40 border border-github-border text-center">
            <Presentation className="w-12 h-12 text-github-muted mx-auto mb-3 opacity-40" />
            <h4 className="text-base font-bold text-white">No Presentations Found</h4>
            <p className="text-xs text-github-muted mt-1">Try clearing your search query or choosing another category.</p>
          </div>
        )}

      </div>

      {/* In-app Slide Deck Viewer Modal */}
      <PPTViewerModal
        ppt={activePPT}
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
      />
    </section>
  );
};
