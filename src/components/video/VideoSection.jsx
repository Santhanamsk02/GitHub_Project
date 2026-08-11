import React, { useState, useMemo } from 'react';
import { VIDEO_RESOURCES } from '../../data/videoResources';
import { VideoCard } from './VideoCard';
import { VideoModal } from './VideoModal';
import { Search, Video, Filter, Sparkles, Film } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

export const VideoSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filters = ['All', 'Git', 'GitHub', 'GitLab', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredVideos = useMemo(() => {
    return VIDEO_RESOURCES.filter(video => {
      let matchesFilter = true;
      if (selectedFilter !== 'All') {
        if (['Git', 'GitHub', 'GitLab'].includes(selectedFilter)) {
          matchesFilter = video.category === selectedFilter;
        } else if (['Beginner', 'Intermediate', 'Advanced'].includes(selectedFilter)) {
          matchesFilter = video.difficulty === selectedFilter;
        }
      }

      const matchesSearch = searchQuery === '' || 
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (video.keyCommands && video.keyCommands.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchesFilter && matchesSearch;
    });
  }, [searchQuery, selectedFilter]);

  const handlePlay = (video) => {
    setActiveVideo(video);
    setIsModalOpen(true);
  };

  const handleFilterClick = (filter) => {
    soundEffects.playClick();
    setSelectedFilter(filter);
  };

  return (
    <section className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-github-purple/15 text-github-purpleBright border border-github-purple/30 mb-3">
            <Film className="w-3.5 h-3.5" /> 19 Curated Walkthroughs
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Video Resources
          </h2>
          <p className="text-sm sm:text-base text-github-muted mt-2">
            Learn Git and GitHub through practical tutorials. Click any video card to stream the full walkthrough in high definition.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="rounded-2xl bg-github-dark/70 border border-github-border p-4 mb-8 flex flex-col lg:flex-row items-center justify-between gap-4 backdrop-blur-md">
          
          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
            <Filter className="w-4 h-4 text-github-muted hidden sm:block mr-1 shrink-0" />
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterClick(filter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  selectedFilter === filter
                    ? 'bg-github-purpleBright text-white font-bold shadow-glow-purple'
                    : 'bg-github-card text-github-muted hover:text-white border border-github-border'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-github-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tutorials, commands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-github-darkest border border-github-border text-xs sm:text-sm text-white placeholder-github-muted focus:outline-none focus:border-github-purpleBright focus:ring-1 focus:ring-github-purpleBright transition-all"
            />
          </div>

        </div>

        {/* Video Cards Grid */}
        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onPlay={handlePlay}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-github-dark/40 border border-github-border text-center">
            <Video className="w-12 h-12 text-github-muted mx-auto mb-3 opacity-40" />
            <h4 className="text-base font-bold text-white">No Videos Found</h4>
            <p className="text-xs text-github-muted mt-1">Try adjusting your search keywords or category filters.</p>
          </div>
        )}

      </div>

      {/* Video Modal Player */}
      <VideoModal
        video={activeVideo}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
