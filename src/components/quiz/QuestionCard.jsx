import React, { useEffect } from 'react';
import { useQuiz } from '../../context/QuizContext';
import { useTheme } from '../../context/ThemeContext';
import { soundEffects } from '../../utils/soundEffects';
import { motion } from 'framer-motion';
import { Check, HelpCircle } from 'lucide-react';

export const QuestionCard = () => {
  const {
    currentQuestion,
    currentTeam,
    currentTeamName,
    selectedOption,
    isAnswerSubmitted,
    submitAnswer,
  } = useQuiz();

  const { isProjectorMode } = useTheme();

  const optionLetters = ['A', 'B', 'C', 'D'];

  // Keyboard shortcut listeners (1-4 or A-D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isAnswerSubmitted) return;

      const key = e.key.toUpperCase();
      if (key === 'A' || key === '1') {
        e.preventDefault();
        submitAnswer(0);
      } else if (key === 'B' || key === '2') {
        e.preventDefault();
        submitAnswer(1);
      } else if (key === 'C' || key === '3') {
        e.preventDefault();
        submitAnswer(2);
      } else if (key === 'D' || key === '4') {
        e.preventDefault();
        submitAnswer(3);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswerSubmitted, submitAnswer]);

  const handleOptionClick = (index) => {
    if (isAnswerSubmitted) return;
    soundEffects.playClick();
    submitAnswer(index);
  };

  return (
    <div className={`w-full rounded-2xl bg-github-dark/90 border border-github-border p-6 sm:p-10 backdrop-blur-xl shadow-2xl ${isProjectorMode ? 'projector-scale-card' : ''}`}>
      
      {/* Question Prompt */}
      <div className="mb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-github-muted mb-2 block">
          Target Question for <span className={currentTeam === 'A' ? 'text-github-accent font-bold' : 'text-github-purpleBright font-bold'}>{currentTeamName}</span>
        </span>
        <h3 className={`font-black text-white leading-snug tracking-tight ${isProjectorMode ? 'text-2xl sm:text-4xl projector-scale-text' : 'text-xl sm:text-3xl'}`}>
          {currentQuestion.question}
        </h3>
      </div>

      {/* 4 Large Option Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((optionText, idx) => {
          const letter = optionLetters[idx];
          const isSelected = selectedOption === idx;

          return (
            <motion.button
              key={idx}
              whileHover={!isAnswerSubmitted ? { scale: 1.015, y: -2 } : {}}
              whileTap={!isAnswerSubmitted ? { scale: 0.98 } : {}}
              onClick={() => handleOptionClick(idx)}
              disabled={isAnswerSubmitted}
              className={`group relative text-left p-5 sm:p-6 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                isSelected
                  ? 'bg-github-card border-github-accent shadow-glow-blue text-white'
                  : isAnswerSubmitted
                  ? 'bg-github-card/40 border-github-border/50 text-github-muted cursor-not-allowed opacity-60'
                  : 'bg-github-card/80 hover:bg-github-card border-github-border hover:border-github-borderLight text-github-text hover:text-white cursor-pointer'
              }`}
            >
              {/* Option Letter Badge */}
              <div className={`w-10 h-10 rounded-xl font-bold font-mono text-base sm:text-lg flex items-center justify-center shrink-0 border transition-colors ${
                isSelected
                  ? 'bg-github-accent text-github-darkest border-github-accent'
                  : 'bg-github-darkest text-github-muted group-hover:text-white border-github-border'
              }`}>
                {letter}
              </div>

              {/* Option Text */}
              <div className="flex-1 pt-1.5">
                <p className={`font-medium leading-relaxed ${isProjectorMode ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'}`}>
                  {optionText}
                </p>
              </div>

              {/* Keyboard Shortcut Hint */}
              <div className="hidden sm:block text-[10px] font-mono text-github-muted/50 uppercase">
                [{idx + 1}]
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Presenter Footer Helper */}
      <div className="mt-6 pt-4 border-t border-github-border/40 flex items-center justify-between text-xs text-github-muted">
        <span className="flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-github-accent" />
          Click an option or press <span className="text-white font-mono bg-github-darkest px-1.5 py-0.5 rounded border border-github-border">A</span>, <span className="text-white font-mono bg-github-darkest px-1.5 py-0.5 rounded border border-github-border">B</span>, <span className="text-white font-mono bg-github-darkest px-1.5 py-0.5 rounded border border-github-border">C</span>, <span className="text-white font-mono bg-github-darkest px-1.5 py-0.5 rounded border border-github-border">D</span>
        </span>
        <span>Once clicked, the answer locks immediately.</span>
      </div>

    </div>
  );
};
