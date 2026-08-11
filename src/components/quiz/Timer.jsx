import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { Clock, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Timer = () => {
  const { timerDuration, timeRemaining, isTimerActive } = useQuiz();

  if (timerDuration === 0) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-github-card border border-github-border text-xs font-mono text-github-muted">
        <Clock className="w-3.5 h-3.5 text-github-muted" />
        <span>No Time Limit</span>
      </div>
    );
  }

  const isUrgent = timeRemaining <= 5;
  const percentage = (timeRemaining / timerDuration) * 100;

  // Format seconds as MM:SS (e.g. 00:28)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-3">
      {/* Time Display Badge */}
      <motion.div
        animate={isUrgent ? { scale: [1, 1.08, 1] } : {}}
        transition={isUrgent ? { repeat: Infinity, duration: 0.8 } : {}}
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-mono font-bold transition-colors ${
          isUrgent
            ? 'bg-git-red/20 text-git-red border-git-red shadow-glow-red'
            : 'bg-github-card text-white border-github-border'
        }`}
      >
        {isUrgent ? (
          <AlertTriangle className="w-4 h-4 text-git-red animate-bounce" />
        ) : (
          <Clock className="w-4 h-4 text-github-accent" />
        )}
        <span>{formatTime(timeRemaining)}</span>
      </motion.div>

      {/* Mini Visual Countdown Bar */}
      <div className="hidden sm:block w-20 h-2 bg-github-card rounded-full overflow-hidden border border-github-border">
        <motion.div
          className={`h-full transition-all duration-500 rounded-full ${
            isUrgent ? 'bg-git-red' : percentage < 40 ? 'bg-git-orange' : 'bg-github-accent'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
