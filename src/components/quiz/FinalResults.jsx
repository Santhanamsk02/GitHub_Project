import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { useTheme } from '../../context/ThemeContext';
import { ScoreChart } from './ScoreChart';
import { TeamPerformance } from './TeamPerformance';
import { QuestionAnalysis } from './QuestionAnalysis';
import { 
  Trophy, 
  RotateCcw, 
  Printer, 
  Home, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  BarChart, 
  Calendar,
  Share2
} from 'lucide-react';
import { motion } from 'framer-motion';

export const FinalResults = () => {
  const {
    teamAName,
    teamBName,
    teamAScore,
    teamBScore,
    totalQuestions,
    answersHistory,
    restartQuiz,
    getWinner,
  } = useQuiz();

  const { navigateTo } = useTheme();

  const winnerData = getWinner();
  const isDraw = winnerData.winner === 'draw';

  // Overall calculations
  const totalCorrect = teamAScore + teamBScore;
  const overallAccuracy = totalQuestions > 0 ? ((totalCorrect / totalQuestions) * 100).toFixed(1) : 0;

  // Best Category Calculation
  const categoryAccuracyMap = {};
  answersHistory.forEach(a => {
    if (!categoryAccuracyMap[a.category]) {
      categoryAccuracyMap[a.category] = { correct: 0, total: 0 };
    }
    categoryAccuracyMap[a.category].total += 1;
    if (a.isCorrect) {
      categoryAccuracyMap[a.category].correct += 1;
    }
  });

  let bestCategory = 'Git Fundamentals';
  let highestRatio = -1;
  Object.keys(categoryAccuracyMap).forEach(cat => {
    const ratio = categoryAccuracyMap[cat].correct / (categoryAccuracyMap[cat].total || 1);
    if (ratio > highestRatio) {
      highestRatio = ratio;
      bestCategory = cat;
    }
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 sm:py-12 px-4 space-y-10">
      
      {/* WINNER HERO BANNER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="rounded-3xl bg-gradient-to-b from-github-card via-github-dark to-github-darkest border-2 border-git-orange p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl"
      >
        {/* Glow orb */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 bg-git-orange/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-git-orange/20 border border-git-orange/40 text-xs font-bold uppercase tracking-widest text-git-orange">
            <Sparkles className="w-4 h-4" /> Seminar Champion Decided
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Quiz Complete!
          </h2>

          {/* Trophy Icon */}
          <div className="py-2">
            <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 via-git-orange to-red-500 p-1 shadow-glow-orange flex items-center justify-center">
              <div className="w-full h-full bg-github-darkest rounded-[22px] flex items-center justify-center">
                <Trophy className="w-14 h-14 sm:w-16 sm:h-16 text-amber-400 animate-bounce" />
              </div>
            </div>
          </div>

          {/* Winner Title */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-github-muted block font-semibold">
              {isDraw ? 'Result Outcome' : '🏆 OFFICIAL WINNER'}
            </span>
            <h3 className="text-3xl sm:text-5xl font-black text-white mt-1">
              {winnerData.name}
            </h3>
          </div>

          {/* Final Match Scores Badge */}
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-github-card border border-github-border text-base sm:text-lg font-bold font-mono text-white mt-4 shadow-inner">
            <span className="text-github-accent">{teamAName}: <strong className="text-white">{teamAScore} pts</strong></span>
            <span className="text-github-border">vs</span>
            <span className="text-github-purpleBright">{teamBName}: <strong className="text-white">{teamBScore} pts</strong></span>
          </div>

          {!isDraw && (
            <p className="text-sm text-github-muted mt-2">
              {winnerData.name} won by a margin of <span className="text-github-greenBright font-bold">+{winnerData.diff} points</span> across 30 battle rounds!
            </p>
          )}

          {/* Top Level Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6 no-print">
            <button
              onClick={() => restartQuiz(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-git-orange hover:bg-red-600 text-white font-bold text-sm shadow-glow-orange transition-all hover:scale-105"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-github-card hover:bg-github-border text-white font-semibold text-sm border border-github-border transition-colors"
            >
              <Printer className="w-4 h-4 text-github-accent" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-github-card hover:bg-github-border text-github-muted hover:text-white font-medium text-sm border border-github-border transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* FINAL SUMMARY STATS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-github-dark/80 border border-github-border backdrop-blur-md">
          <span className="text-xs text-github-muted block mb-1">Total Battle Rounds</span>
          <span className="text-2xl font-black text-white font-mono">{totalQuestions} Questions</span>
        </div>
        <div className="p-5 rounded-2xl bg-github-dark/80 border border-github-border backdrop-blur-md">
          <span className="text-xs text-github-muted block mb-1">Overall Accuracy</span>
          <span className="text-2xl font-black text-github-greenBright font-mono">{overallAccuracy}%</span>
        </div>
        <div className="p-5 rounded-2xl bg-github-dark/80 border border-github-border backdrop-blur-md">
          <span className="text-xs text-github-muted block mb-1">Total Correct Answers</span>
          <span className="text-2xl font-black text-white font-mono">{totalCorrect} / {totalQuestions}</span>
        </div>
        <div className="p-5 rounded-2xl bg-github-dark/80 border border-github-border backdrop-blur-md">
          <span className="text-xs text-github-muted block mb-1">Top Performing Topic</span>
          <span className="text-base font-bold text-github-accent truncate block">{bestCategory}</span>
        </div>
      </div>

      {/* SECTION 1: RECHARTS SCORE BAR CHART */}
      <ScoreChart />

      {/* SECTION 2: TEAM PERFORMANCE & CATEGORY MASTERY */}
      <TeamPerformance />

      {/* SECTION 3: QUESTION-BY-QUESTION ANALYSIS AUDIT TABLE */}
      <QuestionAnalysis />

      {/* Bottom Sticky Action Footer */}
      <div className="text-center pt-6 no-print">
        <button
          onClick={() => restartQuiz(false)}
          className="inline-flex items-center gap-2 text-xs text-github-muted hover:text-git-orange transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset and register new teams</span>
        </button>
      </div>

    </div>
  );
};
