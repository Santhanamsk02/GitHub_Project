import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { Timer } from './Timer';
import { Bookmark, BarChart2 } from 'lucide-react';

export const QuizHeader = () => {
  const { currentQuestionIndex, totalQuestions, currentQuestion } = useQuiz();

  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Easy': return 'bg-github-green/20 text-github-greenBright border-github-green/40';
      case 'Medium': return 'bg-github-accent/20 text-github-accent border-github-accent/40';
      default: return 'bg-github-purple/20 text-github-purpleBright border-github-purple/40';
    }
  };

  return (
    <div className="w-full mb-6 space-y-3">
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Question Counter */}
        <div className="flex items-center gap-3">
          <span className="text-sm sm:text-base font-extrabold text-white font-mono">
            Question <span className="text-git-orange">{currentQuestionIndex + 1}</span> / {totalQuestions}
          </span>

          {/* Category Pill */}
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-github-card border border-github-border text-github-text flex items-center gap-1.5">
            <Bookmark className="w-3 h-3 text-github-accent" />
            {currentQuestion.category}
          </span>

          {/* Difficulty Pill */}
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getDifficultyBadge(currentQuestion.difficulty)}`}>
            {currentQuestion.difficulty}
          </span>
        </div>

        {/* Live Timer */}
        <Timer />
      </div>

      {/* Animated Full-width Progress Bar */}
      <div className="w-full h-2 rounded-full bg-github-card border border-github-border/70 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-git-orange via-github-accent to-github-purpleBright transition-all duration-300 rounded-full"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
};
