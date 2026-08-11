import React, { useEffect } from 'react';
import { useQuiz } from '../../context/QuizContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Terminal, 
  HelpCircle,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AnswerReveal = () => {
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    lastResult,
    nextQuestion,
  } = useQuiz();

  const { isProjectorMode } = useTheme();

  const optionLetters = ['A', 'B', 'C', 'D'];

  // Keyboard shortcut listener for spacebar / enter to proceed to next question
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        nextQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextQuestion]);

  if (!lastResult) return null;

  const { isCorrect, isTimeout, teamName, selectedOption, correctOption, points } = lastResult;
  const isFinalQuestion = currentQuestionIndex + 1 >= totalQuestions;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`w-full rounded-2xl p-6 sm:p-8 backdrop-blur-xl border-2 shadow-2xl space-y-6 ${
        isCorrect
          ? 'bg-github-dark/95 border-github-green shadow-glow-green'
          : 'bg-github-dark/95 border-git-red shadow-glow-red'
      }`}
    >
      
      {/* Top Banner Result Status */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-github-border/60">
        <div className="flex items-center gap-4 text-center sm:text-left">
          {isCorrect ? (
            <div className="w-14 h-14 rounded-2xl bg-github-green/20 border border-github-green/50 flex items-center justify-center text-github-greenBright shrink-0">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          ) : isTimeout ? (
            <div className="w-14 h-14 rounded-2xl bg-git-orange/20 border border-git-orange/50 flex items-center justify-center text-git-orange shrink-0">
              <Clock className="w-8 h-8" />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-git-red/20 border border-git-red/50 flex items-center justify-center text-git-red shrink-0">
              <XCircle className="w-8 h-8" />
            </div>
          )}

          <div>
            <div className="flex items-center gap-2">
              <span className={`text-2xl sm:text-3xl font-black uppercase tracking-tight ${
                isCorrect ? 'text-github-greenBright' : 'text-git-red'
              }`}>
                {isCorrect ? 'CORRECT!' : isTimeout ? 'TIME OUT!' : 'INCORRECT'}
              </span>
            </div>
            <p className="text-sm font-semibold text-white mt-0.5">
              {teamName} earned: <span className={isCorrect ? 'text-github-greenBright font-bold' : 'text-github-muted'}>+{points} POINT</span>
            </p>
          </div>
        </div>

        {/* Big Next Button */}
        <button
          onClick={nextQuestion}
          className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-github-accent to-blue-600 hover:from-blue-600 hover:to-github-accent text-white font-black text-base flex items-center justify-center gap-3 shadow-glow-blue hover:scale-105 transition-all cursor-pointer shrink-0"
        >
          <span>{isFinalQuestion ? 'View Final Results 🏆' : 'Next Question'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Answer Comparison Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* What Team Selected */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          isCorrect
            ? 'bg-github-green/10 border-github-green/30'
            : 'bg-git-red/10 border-git-red/30'
        }`}>
          <span className="text-[11px] font-mono uppercase tracking-wider text-github-muted block mb-1">
            {teamName} Answered
          </span>
          <div className="flex items-center gap-3">
            <span className={`w-8 h-8 rounded-lg font-bold font-mono text-sm flex items-center justify-center ${
              isCorrect ? 'bg-github-green text-white' : 'bg-git-red text-white'
            }`}>
              {selectedOption !== null && selectedOption !== undefined ? optionLetters[selectedOption] : '—'}
            </span>
            <p className="text-sm font-semibold text-white truncate">
              {selectedOption !== null && selectedOption !== undefined ? currentQuestion.options[selectedOption] : 'No Answer Submitted (Time ran out)'}
            </p>
          </div>
        </div>

        {/* Correct Answer */}
        <div className="p-4 rounded-xl bg-github-darkest border border-github-green/40 flex flex-col justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-github-greenBright block mb-1">
            Verified Correct Answer
          </span>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-github-green text-white font-bold font-mono text-sm flex items-center justify-center">
              {optionLetters[correctOption]}
            </span>
            <p className="text-sm font-bold text-white truncate">
              {currentQuestion.options[correctOption]}
            </p>
          </div>
        </div>
      </div>

      {/* Comprehensive Technical Explanation */}
      <div className="p-5 sm:p-6 rounded-xl bg-github-darkest border border-github-border space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-github-accent font-bold">
          <Terminal className="w-4 h-4 text-github-accent" />
          <span>Technical Explanation & Presenter Notes</span>
        </div>
        <p className="text-sm sm:text-base text-github-text leading-relaxed font-sans pt-1">
          {currentQuestion.explanation}
        </p>
      </div>

      {/* Spacebar helper */}
      <div className="text-center text-xs text-github-muted">
        Press <span className="font-mono text-white bg-github-card px-2 py-0.5 rounded border border-github-border">SPACEBAR</span> or click <strong className="text-white">Next Question</strong> to proceed when ready.
      </div>

    </motion.div>
  );
};
