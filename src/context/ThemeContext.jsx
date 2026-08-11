import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEffects } from '../utils/soundEffects';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isProjectorMode, setIsProjectorMode] = useState(() => {
    return localStorage.getItem('git_seminar_projector_mode') === 'true';
  });
  
  const [isSoundMuted, setIsSoundMuted] = useState(() => {
    return localStorage.getItem('git_seminar_sound_muted') === 'true';
  });

  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    localStorage.setItem('git_seminar_projector_mode', isProjectorMode);
    if (isProjectorMode) {
      document.documentElement.classList.add('projector-mode');
    } else {
      document.documentElement.classList.remove('projector-mode');
    }
  }, [isProjectorMode]);

  useEffect(() => {
    localStorage.setItem('git_seminar_sound_muted', isSoundMuted);
    soundEffects.setMuted(isSoundMuted);
  }, [isSoundMuted]);

  const toggleProjectorMode = () => {
    soundEffects.playClick();
    setIsProjectorMode(prev => !prev);
  };

  const toggleSound = () => {
    setIsSoundMuted(prev => {
      const next = !prev;
      soundEffects.setMuted(next);
      if (!next) {
        soundEffects.playClick();
      }
      return next;
    });
  };

  const navigateTo = (tab) => {
    soundEffects.playClick();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeContext.Provider
      value={{
        isProjectorMode,
        toggleProjectorMode,
        isSoundMuted,
        toggleSound,
        activeTab,
        navigateTo,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
