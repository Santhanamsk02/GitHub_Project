import React from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { QuizProvider } from './context/QuizContext';
import { BackgroundGrid } from './components/common/BackgroundGrid';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Hero } from './components/home/Hero';
import { FeatureCards } from './components/home/FeatureCards';
import { QuickOverview } from './components/home/QuickOverview';
import { PPTSection } from './components/ppt/PPTSection';
import { VideoSection } from './components/video/VideoSection';
import { QuizArena } from './components/quiz/QuizArena';
import { motion, AnimatePresence } from 'framer-motion';

const MainContent = () => {
  const { activeTab, isProjectorMode } = useTheme();

  return (
    <main className={`flex-1 ${isProjectorMode ? 'projector-mode' : ''}`}>
      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <Hero />
            <FeatureCards />
            <QuickOverview />
          </motion.div>
        )}

        {activeTab === 'ppt' && (
          <motion.div
            key="ppt"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <PPTSection />
          </motion.div>
        )}

        {activeTab === 'videos' && (
          <motion.div
            key="videos"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <VideoSection />
          </motion.div>
        )}

        {activeTab === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <QuizArena />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <QuizProvider>
        <div className="min-h-screen flex flex-col bg-github-darkest text-github-text relative selection:bg-git-orange/30 selection:text-white">
          <BackgroundGrid />
          <Navbar />
          <MainContent />
          <Footer />
        </div>
      </QuizProvider>
    </ThemeProvider>
  );
}

export default App;
